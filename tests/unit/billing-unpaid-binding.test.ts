import type { SupabaseClient } from "@supabase/supabase-js";
import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ retrieve: vi.fn() }));
vi.mock("@/services/stripe/client", () => ({ stripe: { subscriptions: { retrieve: m.retrieve } } }));
vi.mock("@/services/stripe/plans", () => ({
    getPlanByPriceId: () => ({ id: "starter_monthly", limits: { maxLocations: 1, teamMembers: 5,
        smartRepliesPerMonth: 10, emailRequestsPerMonth: 20, smsRequestsPerMonth: 30, linkRequestsPerMonth: 40 } }),
    FREE_LIMITS: { maxLocations: 1, teamMembers: 1, smartRepliesPerMonth: 0,
        emailRequestsPerMonth: 0, smsRequestsPerMonth: 0, linkRequestsPerMonth: 0 },
}));
vi.mock("@sentry/nextjs", () => ({ captureMessage: vi.fn(), captureException: vi.fn() }));

import { reconcileOrganizationBillingFromStripe } from "@/services/stripe/organization-billing-sync";

const org = { id: "org_a", stripe_customer_id: "cus_a", stripe_subscription_id: "sub_a" };
function sub(status: string) {
    return { id: "sub_a", customer: "cus_a", status, trial_end: null,
        items: { data: [{ price: { id: "price_known" } }] } };
}

describe("billing page reconcile keeps an unpaid subscription bound", () => {
    let rpc: ReturnType<typeof vi.fn>;
    let admin: SupabaseClient;
    beforeEach(() => {
        vi.resetAllMocks();
        rpc = vi.fn().mockResolvedValue({ data: "org_a", error: null });
        admin = { rpc } as unknown as SupabaseClient;
    });

    it("projects unpaid as not entitled without clearing the subscription id", async () => {
        m.retrieve.mockResolvedValue(sub("unpaid"));
        await reconcileOrganizationBillingFromStripe(admin, org);
        const args = rpc.mock.calls[0][1];
        expect(args.p_clear).toBe(false);
        expect(args.p_subscription_id).toBe("sub_a");
        expect(args.p_projection).toMatchObject({ plan: "free", plan_status: "canceled", stripe_subscription_id: "sub_a" });
    });

    it.each(["canceled", "incomplete_expired"])("still clears the binding for %s", async (status) => {
        m.retrieve.mockResolvedValue(sub(status));
        await reconcileOrganizationBillingFromStripe(admin, org);
        expect(rpc.mock.calls[0][1].p_clear).toBe(true);
    });
});
