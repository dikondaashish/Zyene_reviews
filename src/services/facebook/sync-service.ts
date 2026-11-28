import { logger } from "@/lib/logger";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { getReviews, getPageDetails } from "./adapter";
import { upsertOlderFacebookReviews } from "./upsert-older-reviews";
import { analyzeReview } from "@/domains/ai/services/ai-analysis-service";
import { sendSyncedReviewAlert } from "@/lib/notifications/synced-review-alert";
import { invalidateDashboardStatsCache } from "@/lib/dashboard/invalidate-dashboard-stats-cache";

export interface FacebookSyncResult {
    success: boolean;
    total: number;
    analyzed: number;
    alerts: number;
}

/**
 * Sync Facebook page reviews for a given review_platform record.
 *
 * Uses the page access token stored in the platform to fetch reviews
 * via the Graph API /{pageId}/ratings endpoint.
 */
export async function syncFacebookReviewsForPlatform(
    platformId: string
): Promise<FacebookSyncResult> {
    const admin = createAdminClient();

    // 1. Get RAW platform record (encrypted tokens)
    const { data: platform, error: platformError } = await admin
        .from("review_platforms")
        .select("*")
        .eq("id", platformId)
        .single();

    if (platformError || !platform) {
        logger.error({ err: platformError }, `[Facebook Sync] Fetch failed for ${platformId}:`);
        throw new Error(`Facebook platform not found: ${platformId}`);
    }

    // 2. Decrypt tokens via RPC (More robust than inline select)
    let accessToken: string | null = null;
    let refreshToken: string | null = null;

    if (platform.access_token) {
        const { data: decAccess, error: decAccessError } = await admin.rpc("decrypt_token", { 
            ciphertext: platform.access_token 
        });
        if (decAccessError) {
            logger.error({ err: decAccessError }, `[Facebook Sync] Access token decryption failed for ${platformId}:`);
            throw new Error("Failed to decrypt access token");
        }
        accessToken = decAccess;
    }

    if (platform.refresh_token) {
        const { data: decRefresh, error: decRefreshError } = await admin.rpc("decrypt_token", { 
            ciphertext: platform.refresh_token 
        });
        if (decRefreshError) {
            logger.error({ err: decRefreshError }, `[Facebook Sync] Refresh token decryption failed for ${platformId}:`);
            throw new Error("Failed to decrypt refresh token");
        }
        refreshToken = decRefresh;
    }

    // Update platform object with decrypted tokens for rest of function
    platform.access_token = accessToken;
    platform.refresh_token = refreshToken;

    const pageId = platform.external_id;
    const pageAccessToken = platform.access_token;

    if (!pageId || !pageAccessToken) {
        throw new Error(
            `Missing page ID or access token for platform ${platformId}`
        );
    }

    try {
        // 2. Fetch reviews from Facebook
        const { recent: fbReviews, older: olderFbReviews, truncated } = await getReviews(pageId, pageAccessToken);
        if (truncated) {
            logger.warn({ platformId }, "[Facebook Sync] Stopped at the page limit; oldest ratings not imported");
        }
        let analyzedCount = 0;
        let alertsCount = 0;

        // 3. Upsert each review
        const syncOutcomes = await Promise.all(
            fbReviews.map(async (review) => {
                const reviewData = {
                    business_id: platform.business_id,
                    platform: "facebook" as const,
                    platform_id: platform.id,
                    external_id: review.externalId,
                    author_name: review.authorName,
                    rating: review.rating,
                    text: review.content,
                    review_date: review.publishedAt,
                    // response_status defaults to 'pending' on insert; never overwrite a posted reply's status.
                };

                const { data: upserted, error: upsertError } = await admin
                    .from("reviews")
                    .upsert(reviewData, {
                        onConflict: "business_id, platform, external_id",
                    })
                    .select()
                    .single();

                if (upsertError) {
                    logger.error(
                        { err: upsertError },
                        `[Facebook Sync] Upsert error for review ${review.externalId}:`
                    );
                    return { analyzed: false, alerted: false };
                }

                if (!upserted) return { analyzed: false, alerted: false };
                const analysisResult = !upserted.sentiment && upserted.text ? await analyzeReview(upserted) : null;
                // Claimed once per review and only while recent, so repeat syncs never re-alert.
                const alerted = await sendSyncedReviewAlert(admin, {
                    reviewId: upserted.id,
                    businessId: upserted.business_id,
                    rating: upserted.rating,
                    urgency: analysisResult?.urgency ?? upserted.urgency_score,
                });
                return { analyzed: Boolean(analysisResult), alerted };
            })
        );
        analyzedCount = syncOutcomes.filter((o) => o.analyzed).length;
        alertsCount = syncOutcomes.filter((o) => o.alerted).length;

        // 4. Older pages: store only. No analysis or alert, so importing a page's
        // history never emails the owner about months-old reviews.
        await upsertOlderFacebookReviews(admin, platform, olderFbReviews);

        // 5. Update platform stats with live page data
        let liveRatingCount = fbReviews.length + olderFbReviews.length;
        let liveRating = 0;

        try {
            const pageDetails = await getPageDetails(pageId, pageAccessToken);
            liveRatingCount = pageDetails.ratingCount;
            liveRating = pageDetails.overallStarRating;
        } catch {
            // Fallback to local calculation
            const { count, data: allReviews } = await admin
                .from("reviews")
                .select("rating", { count: "exact" })
                .eq("business_id", platform.business_id)
                .eq("platform", "facebook");

            liveRatingCount = count || 0;
            liveRating =
                allReviews && allReviews.length > 0
                    ? allReviews.reduce((sum, r) => sum + (r.rating || 0), 0) /
                    allReviews.length
                    : 0;
        }

        await admin
            .from("review_platforms")
            .update({
                last_synced_at: new Date().toISOString(),
                total_reviews: liveRatingCount,
                average_rating: parseFloat(liveRating.toFixed(1)),
                sync_status: "active",
            })
            .eq("id", platformId);
        await invalidateDashboardStatsCache(platform.business_id);

        return {
            success: true,
            total: fbReviews.length + olderFbReviews.length,
            analyzed: analyzedCount,
            alerts: alertsCount,
        };
    } catch (error: unknown) {
        logger.error({ err: error
         }, `[Facebook Sync] Error for platform ${platformId}:`);

        // Check if it's a token expiry issue
        const errorMessage = error instanceof Error ? error.message : "";
        const isTokenError =
            errorMessage.includes("190") ||
            errorMessage.includes("access token");

        await admin
            .from("review_platforms")
            .update({
                sync_status: isTokenError
                    ? "error_token_expired"
                    : "error_api_call",
                updated_at: new Date().toISOString(),
            })
            .eq("id", platformId);

        throw error;
    }
}
