import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({
    getUser: vi.fn(), member: vi.fn(), retrieve: vi.fn(), update: vi.fn(), cancel: vi.fn(), createSession: vi.fn(),
    schedCreate: vi.fn(), schedRetrieve: vi.fn(), schedUpdate: vi.fn(), schedRelease: vi.fn(), priceRetrieve: vi.fn(),
    captureException: vi.fn(), error: vi.fn(), warn: vi.fn(), info: vi.fn(),
}));
vi.mock("@/lib/db/supabase/server", () => ({ createClient: async () => ({ auth: { getUser: m.getUser } }) }));
vi.mock("@/lib/billing/active-billing-member", () => ({ loadActiveBillingMember: m.member }));
vi.mock("@/services/stripe/client", () => ({ stripe: {
    subscriptions: { retrieve: m.retrieve, update: m.update, cancel: m.cancel },
    checkout: { sessions: { create: m.createSession } },
    subscriptionSchedules: { create: m.schedCreate, retrieve: m.schedRetrieve, update: m.schedUpdate, release: m.schedRelease },
    prices: { retrieve: m.priceRetrieve },
    customers: { create: vi.fn() },
} }));
vi.mock("@/services/stripe/plans", () => ({
    PLANS: [{ id: "starter_monthly", stripePriceId: "price_starter" }, { id: "pro_monthly", stripePriceId: "price_pro" }],
    getPlanByPriceId: (price: string) => (price === "price_pro" ? { id: "pro_monthly" } : { id: "starter_monthly" }),
    isPaidPlanTierUpgrade: (from: string, to: string) => from === "starter_monthly" && to === "pro_monthly",
    isPaidPlanTierDowngrade: (from: string, to: string) => from === "pro_monthly" && to === "starter_monthly",
}));
vi.mock("@/lib/stripe/checkout-trial-eligibility", () => ({ isEligibleForIntroTrial: async () => false }));
vi.mock("@/lib/growth/referral", () => ({ introTrialDaysForOrganization: () => 14 }));
vi.mock("@/lib/privacy/meta-attribution-consent", () => ({ metaConsentMetadataFromRequest: () => ({}) }));
vi.mock("@sentry/nextjs", () => ({ captureException: m.captureException, captureMessage: vi.fn() }));
vi.mock("@/lib/logger", () => ({
    logger: { error: m.error, warn: m.warn, info: m.info },
    createRequestLogger: () => ({ logger: { error: m.error, warn: m.warn, info: m.info }, requestId: "req-1" }),
}));

import { handleBillingCheckout } from "@/services/stripe/checkout-api";

const request = (priceId = "price_pro") => new Request("https://app.example.test/api/billing/checkout", {
    method: "POST", body: JSON.stringify({ priceId, source: "billing" }),
});
const stripeError = (type: string, code?: string, statusCode = 500) =>
    Object.assign(new Error(`${type} ${code ?? ""}`), { type, code, statusCode });
const sub = (status: string, price = "price_starter", schedule: string | null = null) => ({
    id: "sub_old", status, schedule,
    items: { data: [{ id: "si_1", price: { id: price }, quantity: 1, current_period_end: 1_900_000_000 }] },
});

beforeEach(() => {
    vi.resetAllMocks();
    m.getUser.mockResolvedValue({ data: { user: { id: "user-1", email: "owner@example.test" } } });
    m.member.mockResolvedValue({ kind: "ok", admin: {}, member: { organization_id: "org-1", role: "owner",
        organizations: { name: "Org", stripe_customer_id: "cus_1", stripe_subscription_id: "sub_old", referred_by_user_id: null } } });
    m.createSession.mockResolvedValue({ url: "https://checkout.stripe.com/c/new" });
    m.retrieve.mockResolvedValue(sub("active"));
    m.update.mockResolvedValue({});
    m.cancel.mockResolvedValue({});
});

describe("POST /api/billing/checkout with an existing subscription", () => {
    it("schedules a paid downgrade for the end of the paid period instead of switching now", async () => {
        m.retrieve.mockResolvedValue(sub("active", "price_pro"));
        m.priceRetrieve.mockResolvedValue({ recurring: { interval: "month", interval_count: 1 } });
        m.schedCreate.mockResolvedValue({ id: "sched_1" });
        m.schedRetrieve.mockResolvedValue({ id: "sched_1", current_phase: { start_date: 1_897_000_000 }, phases: [] });
        const res = await handleBillingCheckout(request("price_starter"));
        expect(res.status).toBe(200);
        expect((await res.json()).data).toMatchObject({ scheduled: true, effectiveAt: 1_900_000_000 });
        expect(m.update).not.toHaveBeenCalled();
        expect(m.schedUpdate).toHaveBeenCalledWith("sched_1", expect.objectContaining({
            end_behavior: "release",
            phases: [
                expect.objectContaining({ items: [{ price: "price_pro", quantity: 1 }], end_date: 1_900_000_000 }),
                expect.objectContaining({ items: [{ price: "price_starter", quantity: 1 }] }),
            ],
        }));
        expect(m.createSession).not.toHaveBeenCalled();
    });

    it("charges a paid upgrade's difference now, as the confirm dialog says", async () => {
        await handleBillingCheckout(request("price_pro"));
        expect(m.update).toHaveBeenCalledWith("sub_old", expect.objectContaining({
            proration_behavior: "always_invoice", payment_behavior: "error_if_incomplete",
        }));
    });

    it("switches a trial downgrade at once (nothing has been paid yet)", async () => {
        m.retrieve.mockResolvedValue(sub("trialing", "price_pro"));
        const res = await handleBillingCheckout(request("price_starter"));
        expect(res.status).toBe(200);
        expect(m.schedUpdate).not.toHaveBeenCalled();
        expect(m.update).toHaveBeenCalledWith("sub_old", expect.objectContaining({ items: [{ id: "si_1", price: "price_starter" }] }));
    });

    it("drops a pending downgrade before an upgrade, and choosing the current plan just cancels it", async () => {
        m.retrieve.mockResolvedValue(sub("active", "price_starter", "sched_1"));
        await handleBillingCheckout(request("price_pro"));
        expect(m.schedRelease).toHaveBeenCalledWith("sched_1");
        expect(m.update).toHaveBeenCalled();

        vi.clearAllMocks();
        m.retrieve.mockResolvedValue(sub("active", "price_pro", "sched_1"));
        const res = await handleBillingCheckout(request("price_pro"));
        expect((await res.json()).data).toMatchObject({ switched: true });
        expect(m.schedRelease).toHaveBeenCalledWith("sched_1");
        expect(m.update).not.toHaveBeenCalled();
    });

    it("switches the live subscription in place without a new checkout", async () => {
        const res = await handleBillingCheckout(request());
        expect(res.status).toBe(200);
        expect((await res.json()).data).toMatchObject({ switched: true });
        expect(m.update).toHaveBeenCalledWith("sub_old", expect.objectContaining({ items: [{ id: "si_1", price: "price_pro" }] }));
        expect(m.createSession).not.toHaveBeenCalled();
    });

    it.each([
        ["a Stripe 5xx on retrieve", "retrieve", stripeError("StripeAPIError")],
        ["a rate limit on retrieve", "retrieve", stripeError("StripeRateLimitError", "rate_limit", 429)],
        ["a Stripe 5xx on update", "update", stripeError("StripeAPIError")],
        ["a missing price on update", "update", stripeError("StripeInvalidRequestError", "resource_missing", 404)],
    ])("returns 503 and creates no second checkout after %s", async (_label, call, error) => {
        (call === "retrieve" ? m.retrieve : m.update).mockRejectedValue(error);
        const res = await handleBillingCheckout(request());
        expect(res.status).toBe(503);
        expect(await res.json()).toMatchObject({ success: false, code: "plan_switch_failed", details: "req-1" });
        expect(m.createSession).not.toHaveBeenCalled();
        expect(m.error).toHaveBeenCalled();
        expect(m.captureException).toHaveBeenCalledWith(error, expect.anything());
    });

    it("returns 402 when ending a trial for an upgrade is declined by the card", async () => {
        m.retrieve.mockResolvedValue(sub("trialing"));
        m.update.mockRejectedValue(stripeError("StripeCardError", "card_declined", 402));
        const res = await handleBillingCheckout(request());
        expect(m.update.mock.calls[0][1]).toMatchObject({ trial_end: "now" });
        expect(res.status).toBe(402);
        expect(await res.json()).toMatchObject({ code: "plan_switch_payment_failed" });
        expect(m.createSession).not.toHaveBeenCalled();
    });

    it.each(["incomplete", "paused"])("refuses a second checkout while the subscription is %s", async (status) => {
        m.retrieve.mockResolvedValue(sub(status));
        const res = await handleBillingCheckout(request());
        expect(res.status).toBe(409);
        expect(m.update).not.toHaveBeenCalled();
        expect(m.createSession).not.toHaveBeenCalled();
    });

    it("starts a new checkout when Stripe says the stored subscription no longer exists", async () => {
        m.retrieve.mockRejectedValue(stripeError("StripeInvalidRequestError", "resource_missing", 404));
        const res = await handleBillingCheckout(request());
        expect(res.status).toBe(200);
        expect((await res.json()).data).toMatchObject({ url: "https://checkout.stripe.com/c/new" });
        expect(m.createSession).toHaveBeenCalledTimes(1);
    });

    it.each(["canceled", "incomplete_expired"])("starts a new checkout when the old subscription is %s", async (status) => {
        m.retrieve.mockResolvedValue(sub(status));
        const res = await handleBillingCheckout(request());
        expect(res.status).toBe(200);
        expect(m.update).not.toHaveBeenCalled();
        expect(m.cancel).not.toHaveBeenCalled();
        expect(m.createSession).toHaveBeenCalledTimes(1);
    });

    it("treats an unpaid subscription as gone without cancelling it before checkout", async () => {
        // Cancelling here would mail a cancellation/win-back to a buyer and lose the old
        // subscription if Checkout is abandoned; the checkout webhook cancels it after binding.
        m.retrieve.mockResolvedValue(sub("unpaid"));
        const res = await handleBillingCheckout(request());
        expect(res.status).toBe(200);
        expect(m.update).not.toHaveBeenCalled();
        expect(m.cancel).not.toHaveBeenCalled();
        expect(m.createSession).toHaveBeenCalledTimes(1);
    });
});
