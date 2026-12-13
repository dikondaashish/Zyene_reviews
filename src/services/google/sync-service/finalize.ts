/** Google review sync - finalize */

import { logger } from "@/lib/logger";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { inngest } from "@/services/inngest/client";
import { AI_ANALYSIS_BATCH_SIZE } from "@/services/google/constants";
import { invalidateDashboardStatsCache } from "@/lib/dashboard/invalidate-dashboard-stats-cache";
import { googleRatingRollup } from "./rating-rollup";

/**
 * Step 3: Finalize sync (Update stats, clear lock).
 */
export async function finalizeGoogleSync(
    platformId: string, 
    businessId: string, 
    _finalTotal?: number, 
    _finalAvg?: number
) {
    const admin = createAdminClient();

    /** Roll up from DB only - Google API `totalReviewCount` can be 0 for wrong listing while rows exist here, and `0 ?? dbCount` would incorrectly keep 0. */
    // A failed read must not overwrite the stored totals with zero.
    let rollup: { total: number; average: number } | null = null;
    try {
        rollup = await googleRatingRollup(admin, businessId);
    } catch (rollupErr) {
        logger.error({ err: rollupErr }, "[Sync] Finalize rollup select failed:");
    }
    const totals = rollup ? { total_reviews: rollup.total, average_rating: rollup.average } : {};

    await admin.from("review_platforms").update({
        ...totals,
        sync_status: "idle",
        last_synced_at: new Date().toISOString(),
        locked_until: null,
    }).eq("id", platformId);

    if (rollup) {
        try {
            await admin.from("businesses").update(totals).eq("id", businessId);
        } catch (e) {
            logger.error({ err: e }, "[Sync] Finalize failed for business summary update:");
        }
    }
    // New reviews and reply states change the dashboard's attention list and counts.
    await invalidateDashboardStatsCache(businessId);
}

/**
 * Backfill queue for existing reviews that still miss AI analysis.
 * This is useful when AI was temporarily misconfigured and older rows were never analyzed.
 */
export async function enqueueMissingGoogleReviewAnalysis(
    businessId: string,
    limit = 2000
): Promise<{ queued: number }> {
    const admin = createAdminClient();

    const { data, error } = await admin
        .from("reviews")
        .select("id")
        .eq("business_id", businessId)
        .eq("platform", "google")
        .eq("is_visible", true)
        .is("sentiment", null)
        .not("text", "is", null)
        .neq("text", "")
        .limit(limit);

    if (error) {
        logger.error({ err: error }, "[Sync] Failed to fetch missing AI analysis rows:");
        return { queued: 0 };
    }

    const ids = (data || []).map((row: { id: string }) => row.id);
    if (ids.length === 0) {
        return { queued: 0 };
    }

    const chunks: string[][] = [];
    for (let i = 0; i < ids.length; i += AI_ANALYSIS_BATCH_SIZE) {
        chunks.push(ids.slice(i, i + AI_ANALYSIS_BATCH_SIZE));
    }
    await Promise.all(
        chunks.map((chunk) =>
            inngest.send({
                name: "review/analyze.batch",
                data: { reviewIds: chunk },
            })
        )
    );

    return { queued: ids.length };
}
