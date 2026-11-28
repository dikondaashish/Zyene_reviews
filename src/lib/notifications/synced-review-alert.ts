/** Alerts for synced reviews (Google, Yelp, Facebook): once per review, and only while it is news. */
import type { SupabaseClient } from "@supabase/supabase-js";
import { logger } from "@/lib/logger";
import { isAlertWorthyReview, sendReviewAlert } from "@/lib/notifications/review-alert";

/** Reviews written longer ago than this are history (first import, backfill), not news. */
export const SYNCED_REVIEW_ALERT_MAX_AGE_DAYS = 7;

export function syncedReviewAlertCutoff(now: Date = new Date()): string {
    return new Date(now.getTime() - SYNCED_REVIEW_ALERT_MAX_AGE_DAYS * 24 * 60 * 60 * 1000).toISOString();
}

/**
 * Claims the alert for one review and sends it. The claim (`alert_sent` false -> true, recent
 * reviews only) makes concurrent analysis batches, sync retries and repeated syncs send at most
 * one alert per review, and keeps an import of old reviews from alerting at all.
 */
export async function sendSyncedReviewAlert(
    admin: SupabaseClient,
    args: { reviewId: string; businessId: string; rating: number | null | undefined; urgency?: number | null },
): Promise<boolean> {
    if (!isAlertWorthyReview(args.rating, args.urgency)) return false;

    const { data, error } = await admin
        .from("reviews")
        .update({ alert_sent: true, alert_sent_at: new Date().toISOString() })
        .eq("id", args.reviewId)
        .eq("business_id", args.businessId)
        .eq("alert_sent", false)
        .gte("review_date", syncedReviewAlertCutoff())
        .select("id, business_id, rating, text, author_name, urgency_score")
        .maybeSingle();

    if (error) {
        logger.error({ err: error, reviewId: args.reviewId }, "[Review alert] claim failed");
        return false;
    }
    if (!data) return false;

    const result = await sendReviewAlert({
        ...data,
        urgency_score: args.urgency ?? data.urgency_score,
    });
    if (result.emailsAttempted > 0 && result.emailsFailed === result.emailsAttempted) {
        // Nobody got the email (provider outage, missing key): hand the alert back so the next
        // sync tries again while the review is still recent. Not released on a partial failure,
        // so people who already got it (and any SMS) are not alerted twice.
        const { error: releaseError } = await admin
            .from("reviews")
            .update({ alert_sent: false, alert_sent_at: null })
            .eq("id", args.reviewId)
            .eq("business_id", args.businessId);
        if (releaseError) logger.error({ err: releaseError, reviewId: args.reviewId }, "[Review alert] release failed");
        return false;
    }
    return true;
}
