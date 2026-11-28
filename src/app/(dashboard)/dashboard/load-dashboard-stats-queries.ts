import { fetchAllReviewRowsPaginated } from "@/lib/reviews/fetch-reviews-paginated";
import { loadReviewRequestMetrics } from "@/lib/metrics/load-review-request-metrics";
import { NEEDS_REPLY_STATUS, UNHAPPY_MAX_RATING } from "@/lib/reviews/unanswered-reviews";
import type { DashboardAuthContext } from "./load-dashboard-auth";
import { businessPeriods } from "@/lib/dates/business-periods";

export async function runDashboardStatsQueries(auth: DashboardAuthContext) {
    const { supabase, user, business } = auth;
    // Month and year start at local midnight for the business, not the server's UTC.
    const { startOfThisMonth, startOfLastYear } = businessPeriods(new Date(), business.timezone);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    return Promise.all([
        supabase
            .from("reviews")
            .select("*")
            .eq("business_id", business.id)
            .eq("is_visible", true)
            .order("review_date", { ascending: false })
            .limit(15),
        supabase
            .from("reviews")
            .select("*")
            .eq("business_id", business.id)
            .eq("is_visible", true)
            .eq("response_status", NEEDS_REPLY_STATUS)
            .is("responded_at", null)
            .gte("rating", 1)
            .lte("rating", UNHAPPY_MAX_RATING)
            .order("urgency_score", { ascending: false, nullsFirst: false })
            .order("review_date", { ascending: false })
            .limit(5),
        fetchAllReviewRowsPaginated(1000, (from, to) =>
            supabase
                .from("reviews")
                .select("review_date, rating")
                .eq("business_id", business.id)
                .eq("is_visible", true)
                .gte("review_date", startOfLastYear.toISOString())
                .order("review_date", { ascending: true })
                .order("id", { ascending: true })
                .range(from, to),
        ),
        fetchAllReviewRowsPaginated(1000, (from, to) =>
            supabase
                .from("reviews")
                .select("review_date")
                .eq("business_id", business.id)
                .eq("is_visible", true)
                .gte("review_date", thirtyDaysAgo.toISOString())
                .order("review_date", { ascending: true })
                .order("id", { ascending: true })
                .range(from, to),
        ),
        fetchAllReviewRowsPaginated(1000, (from, to) =>
            supabase
                .from("reviews")
                .select("rating")
                .eq("business_id", business.id)
                .eq("is_visible", true)
                .order("id", { ascending: true })
                .range(from, to),
        ),
        loadReviewRequestMetrics(supabase, business.id),
        loadReviewRequestMetrics(supabase, business.id, startOfThisMonth),
        supabase
            .from("reviews")
            .select("*", { count: "exact", head: true })
            .eq("business_id", business.id)
            .eq("is_visible", true)
            .gte("review_date", thirtyDaysAgo.toISOString()),
        supabase
            .from("customers")
            .select("*", { count: "exact", head: true })
            .eq("business_id", business.id),
        supabase
            .from("notification_preferences")
            .select("*")
            .eq("business_id", business.id)
            .eq("user_id", user.id)
            .limit(1),
    ] as const);
}

export type DashboardStatsQueryResults = Awaited<
    ReturnType<typeof runDashboardStatsQueries>
>;
