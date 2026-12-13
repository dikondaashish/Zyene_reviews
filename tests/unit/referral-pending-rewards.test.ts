import { beforeEach, describe, expect, it, vi } from "vitest";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

const m = vi.hoisted(() => ({ rpc: vi.fn(), invoices: vi.fn(), db: null as unknown as FakeDb }));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/db/supabase/admin", () => ({
    createAdminClient: () => new Proxy(m.db.client as object, { get: (t, k) => (k === "rpc" ? m.rpc : Reflect.get(t, k)) }),
}));
vi.mock("@/services/stripe/client", () => ({ stripe: { invoices: { list: m.invoices }, customers: { createBalanceTransaction: vi.fn() } } }));
vi.mock("@/services/resend/send-email", () => ({ sendEmail: vi.fn() }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn() } }));

import { processPendingRewardsForReferrerOrg, referralRewardLabel } from "@/lib/growth/referral-rewards";

describe("pending referral rewards once the referrer subscribes", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        m.rpc.mockResolvedValue({ data: null, error: null });
        m.db = createFakeDb({
            organization_members: [{ organization_id: "org-ref", user_id: "u1", role: "owner", status: "active" }],
            referral_conversions: [
                { referrer_user_id: "u1", referee_organization_id: "org-paid", status: "pending", reward_started_at: null },
                { referrer_user_id: "u1", referee_organization_id: "org-trial", status: "pending", reward_started_at: null },
                { referrer_user_id: "u1", referee_organization_id: "org-done", status: "rewarded", reward_started_at: "x" },
            ],
            organizations: [
                { id: "org-paid", stripe_customer_id: "cus_paid" },
                { id: "org-trial", stripe_customer_id: "cus_trial" },
                { id: "org-done", stripe_customer_id: "cus_done" },
            ],
        });
        m.invoices.mockImplementation(async ({ customer }: { customer: string }) => ({
            data: customer === "cus_paid" ? [{ amount_paid: 2999 }] : [{ amount_paid: 0 }],
        }));
    });

    it("claims only referees that really paid and are still unrewarded", async () => {
        await processPendingRewardsForReferrerOrg("org-ref");
        const claimed = m.rpc.mock.calls.filter(([name]) => name === "claim_referral_conversion_reward").map(([, a]) => a.p_referee_id);
        expect(claimed).toEqual(["org-paid"]);
    });

    it("describes the reward as its real amount", () => {
        expect(referralRewardLabel(2999)).toBe("$29.99");
    });
});
