import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({
    db: null as unknown, alert: vi.fn(), email: vi.fn(), recipientLimit: vi.fn(), afterTasks: [] as Array<() => unknown>,
}));
vi.mock("next/server", async (orig) => ({
    ...(await orig<typeof import("next/server")>()),
    after: (fn: () => unknown) => { m.afterTasks.push(fn); },
}));
vi.mock("@/lib/auth/rate-limit", () => ({
    clientIpFrom: () => "ip", publicFormRateLimit: { limit: async () => ({ success: true }) },
    contactReceiptRateLimit: { limit: m.recipientLimit },
}));
vi.mock("@/lib/db/supabase/admin", () => ({ createAdminClient: () => m.db }));
vi.mock("@/lib/notifications/review-alert", () => ({ sendReviewAlert: m.alert }));
vi.mock("@/domains/ai/services/ai-analysis-service", () => ({ categorizePrivateFeedback: vi.fn() }));
vi.mock("@/services/resend/send-review-request-email", () => ({ sendReviewRequestEmail: m.email }));

import { handlePrivateFeedbackPost } from "@/services/reviews/private-feedback-api";
import { signReviewTracking } from "@/lib/review-requests/tracking-token";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

const REQ = "11111111-1111-4111-8111-111111111111";
const BIZ = "22222222-2222-4222-8222-222222222222";
let db: FakeDb;

const post = () => handlePrivateFeedbackPost(new Request("https://collectratings.com/api/reviews/private", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ business_id: BIZ, review_request_id: REQ, token: signReviewTracking(REQ, BIZ),
        rating: 1, content: "Cold food", customer_email: "victim@example.test" }),
}));

async function runAfterTasks() { for (const t of m.afterTasks.splice(0)) await t(); }

describe("private feedback replay", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        m.afterTasks = [];
        process.env.SUPABASE_SERVICE_ROLE_KEY = "test-only-review-tracking-secret";
        m.recipientLimit.mockResolvedValue({ success: true });
        db = createFakeDb({
            review_requests: [{ id: REQ, business_id: BIZ, customer_name: "Pat", businesses: { name: "Cafe", email: null, sender_name: null } }],
            businesses: [{ id: BIZ, status: "active", private_feedback_email_mode: "optional", private_feedback_phone_mode: "hidden",
                organizations: { plan: "none", plan_status: "active" } }],
            private_feedback: [],
        });
        m.db = db.client;
    });

    it("alerts and emails once, and a replay of the same link sends nothing more", async () => {
        expect((await post()).status).toBe(200);
        await runAfterTasks();
        expect(m.alert).toHaveBeenCalledTimes(1);
        expect(m.email).toHaveBeenCalledTimes(1);

        const again = await post();
        expect(await again.json()).toMatchObject({ duplicate: true });
        await runAfterTasks();
        expect(db.tables.private_feedback).toHaveLength(1);
        expect(m.alert).toHaveBeenCalledTimes(1);
        expect(m.email).toHaveBeenCalledTimes(1);
    });

    it("skips the recovery email when that address already got one today", async () => {
        m.recipientLimit.mockResolvedValue({ success: false });
        await post();
        await runAfterTasks();
        expect(m.alert).toHaveBeenCalledTimes(1);
        expect(m.email).not.toHaveBeenCalled();
    });
});
