import { createAdminClient } from "@/lib/db/supabase/admin";
import {
    FREE_LIMITS,
    hasActiveOrTrialingStatus,
    planAllowsAutoCommenter,
    planProductTier,
} from "@/services/stripe/plans";

interface LimitCheckResult {
    allowed: boolean;
    current: number;
    max: number; // -1 = unlimited
    remaining: number;
}
const DENIED: LimitCheckResult = { allowed: false, current: 0, max: 0, remaining: 0 };

type LimitType =
    | "review_requests" // generic total (all channels)
    | "email_requests"
    | "sms_requests"
    | "link_requests"
    | "smart_replies"
    | "businesses";

/** Professional tier: per-location caps in marketing - multiply base DB limits by active locations (capped by max_businesses). */
function perLocationMultiplier(plan: string | null | undefined, businessCount: number, maxBusinesses: number): number {
    const tier = planProductTier(plan ?? undefined);
    if (tier !== "professional") {
        return 1;
    }
    const capped = Math.min(Math.max(businessCount, 0), Math.max(maxBusinesses, 1));
    return Math.max(1, capped);
}

/**
 * Check if an organization has remaining capacity for a given limit type.
 * For Professional, email/SMS/link/review totals use (base limit × active locations), capped by max_businesses.
 */
export async function checkLimit(
    organizationId: string,
    limitType: LimitType
): Promise<LimitCheckResult> {
    const supabase = createAdminClient();

    const { data: org, error: orgError } = await supabase
        .from("organizations")
        .select(
            "plan, plan_status, max_businesses, max_review_requests_per_month, max_ai_replies_per_month, max_email_requests_per_month, max_sms_requests_per_month, max_link_requests_per_month"
        )
        .eq("id", organizationId)
        .single();

    if (orgError || !org) {
        return { allowed: false, current: 0, max: 0, remaining: 0 };
    }

    // Deleted (archived) locations no longer use a plan slot or raise per-location allowances.
    const { count: businessCountRaw, error: countError } = await supabase
        .from("businesses")
        .select("*", { count: "exact", head: true })
        .eq("organization_id", organizationId)
        .neq("status", "archived");
    if (countError || businessCountRaw === null) return DENIED;

    const businessCount = businessCountRaw ?? 0;
    // New orgs default to plan='none' + plan_status='active'; only a recognised paid plan unlocks DB caps.
    const subscriptionIsActive =
        planAllowsAutoCommenter(org.plan) && hasActiveOrTrialingStatus(org.plan_status ?? null);
    const maxBiz = subscriptionIsActive ? (org.max_businesses ?? 1) : FREE_LIMITS.maxLocations;
    const mult = perLocationMultiplier(org.plan, businessCount, maxBiz);

    // Determine the max for this limit type
    let max: number;
    switch (limitType) {
        case "businesses":
            max = maxBiz;
            break;
        case "email_requests":
            max = subscriptionIsActive
                ? (org.max_email_requests_per_month ?? org.max_review_requests_per_month ?? 100)
                : FREE_LIMITS.emailRequestsPerMonth;
            if (max !== -1) max *= mult;
            break;
        case "sms_requests":
            max = subscriptionIsActive
                ? (org.max_sms_requests_per_month ?? org.max_review_requests_per_month ?? 100)
                : FREE_LIMITS.smsRequestsPerMonth;
            if (max !== -1) max *= mult;
            break;
        case "link_requests":
            max = subscriptionIsActive
                ? (org.max_link_requests_per_month ?? org.max_review_requests_per_month ?? 100)
                : FREE_LIMITS.linkRequestsPerMonth;
            if (max !== -1) max *= mult;
            break;
        case "review_requests": {
            const base = subscriptionIsActive
                ? (org.max_review_requests_per_month ?? 100)
                : (FREE_LIMITS.emailRequestsPerMonth + FREE_LIMITS.smsRequestsPerMonth + FREE_LIMITS.linkRequestsPerMonth);
            max = base;
            if (max !== -1) max *= mult;
            break;
        }
        case "smart_replies":
            // Customer AI review drafts: per location on Professional, like the request allowances.
            max = subscriptionIsActive
                ? (org.max_ai_replies_per_month ?? 0)
                : FREE_LIMITS.smartRepliesPerMonth;
            if (max !== -1) max *= mult;
            break;
        default:
            max = 0;
    }

    // -1 means unlimited
    if (max === -1) {
        return { allowed: true, current: 0, max: -1, remaining: 999999 };
    }

    // Count current usage
    let current = 0;

    if (limitType === "businesses") {
        current = businessCount;
    } else {
        const startOfMonth = new Date();
        startOfMonth.setUTCDate(1);
        startOfMonth.setUTCHours(0, 0, 0, 0);

        const { data: businesses, error: businessError } = await supabase
            .from("businesses")
            .select("id")
            .eq("organization_id", organizationId);
        if (businessError || !businesses) return DENIED;

        const businessIds = businesses?.map((b: { id: string }) => b.id) || [];

        if (businessIds.length === 0) {
            const calculatedMax = max > 0 ? max : 0;
            return { allowed: max > 0, current: 0, max, remaining: calculatedMax };
        }

        if (limitType === "smart_replies") {
            const { count, error } = await supabase
                .from("review_requests")
                .select("*", { count: "exact", head: true })
                .in("business_id", businessIds)
                .not("ai_review_text", "is", null)
                .gte("created_at", startOfMonth.toISOString());
            if (error || count === null) return DENIED;
            current = count || 0;
        } else {
            let query = supabase
                .from("review_requests")
                .select("*", { count: "exact", head: true })
                .in("business_id", businessIds)
                .gte("created_at", startOfMonth.toISOString());

            // Count only outbound/customer-targeted requests for billing usage.
            // Excludes anonymous telemetry rows created by direct-link / QR tracking.
            query = query.or(
                "customer_phone.not.is.null,customer_email.not.is.null,customer_name.not.is.null,campaign_id.not.is.null"
            );
            query = query.neq("status", "skipped");
            // A request that failed before anything went out (bad number, provider outage,
            // a dispatch error) used no allowance; one that failed after sending still counts.
            query = query.or("status.neq.failed,sent_at.not.is.null");

            if (limitType === "email_requests") {
                query = query.in("channel", ["email", "both"]);
            } else if (limitType === "sms_requests") {
                query = query.in("channel", ["sms", "both"]);
            } else if (limitType === "link_requests") {
                query = query.eq("channel", "link");
            }

            const { count, error } = await query;
            if (error || count === null) return DENIED;
            current = count || 0;
        }
    }

    return {
        allowed: current < max,
        current,
        max,
        remaining: Math.max(0, max - current),
    };
}
