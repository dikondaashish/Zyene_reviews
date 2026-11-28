import type { RawReviewRow } from "./types";

export function createEmptyDashboardStatsState() {
    return {
        responseRate: 0,
        pendingCount: 0,
        /** Unanswered 1–2★ reviews; the attention list only loads the first few. */
        unhappyUnansweredCount: 0,
        recentReviews: [] as RawReviewRow[],
        attentionReviews: [] as RawReviewRow[],
        trendData: [] as { day: string; count: number }[],
        ratingData: [] as { rating: number; count: number }[],
        totalReviewsTrend: null as number | null,
        averageRatingTrend: null as number | null,
        positivePercent: 0,
        negativePercent: 0,
        hasSentimentData: false,
        engagementRate: 0,
        hasEngagementData: false,
        requestsThisMonth: 0,
        newReviews30d: 0,
        customerCount: 0,
        notificationsConfigured: false,
    };
}

export type DashboardStatsState = ReturnType<typeof createEmptyDashboardStatsState>;
