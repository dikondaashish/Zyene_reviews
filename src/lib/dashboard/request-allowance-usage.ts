import { checkLimit } from "@/lib/stripe/check-limits";

/**
 * The monthly request allowance closest to running out, as enforced when sending (org-wide,
 * per channel, per location on Professional). Used for the dashboard's "used X of Y" warning.
 */
export async function loadRequestAllowanceUsage(organizationId: string | null | undefined): Promise<{ used: number; max: number }> {
    if (!organizationId) return { used: 0, max: 0 };
    const limits = await Promise.all([checkLimit(organizationId, "sms_requests"), checkLimit(organizationId, "email_requests")]);
    const capped = limits.filter((l) => l.max > 0);
    if (capped.length === 0) return { used: 0, max: 0 };
    const tightest = capped.reduce((a, b) => (b.current / b.max > a.current / a.max ? b : a));
    return { used: tightest.current, max: tightest.max };
}
