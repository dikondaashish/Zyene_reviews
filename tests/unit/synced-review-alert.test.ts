import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
    sendReviewAlert: vi.fn(),
    claimed: null as Record<string, unknown> | null,
    filters: [] as Array<[string, string, unknown]>,
    patch: null as unknown,
}));

vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn() } }));
vi.mock("@/lib/notifications/review-alert", async (importOriginal) => {
    const actual = await importOriginal<typeof import("@/lib/notifications/review-alert")>();
    return { ...actual, sendReviewAlert: mocks.sendReviewAlert };
});

import { sendSyncedReviewAlert, syncedReviewAlertCutoff } from "@/lib/notifications/synced-review-alert";

function adminStub() {
    const chain = {
        eq: (col: string, val: unknown) => { mocks.filters.push(["eq", col, val]); return chain; },
        gte: (col: string, val: unknown) => { mocks.filters.push(["gte", col, val]); return chain; },
        select: () => chain,
        maybeSingle: async () => ({ data: mocks.claimed, error: null }),
    };
    return {
        from: () => ({ update: (patch: unknown) => { mocks.patch = patch; return chain; } }),
    } as never;
}

describe("sendSyncedReviewAlert", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mocks.filters = [];
        mocks.patch = null;
        mocks.claimed = { id: "r1", business_id: "b1", rating: 1, text: "", author_name: "Ann", urgency_score: null };
    });

    it("does not touch the database for a review that needs no alert", async () => {
        const sent = await sendSyncedReviewAlert(adminStub(), { reviewId: "r1", businessId: "b1", rating: 5, urgency: 3 });
        expect(sent).toBe(false);
        expect(mocks.patch).toBeNull();
        expect(mocks.sendReviewAlert).not.toHaveBeenCalled();
    });

    it("claims only unsent, recent reviews of the business before sending", async () => {
        const sent = await sendSyncedReviewAlert(adminStub(), { reviewId: "r1", businessId: "b1", rating: 1 });
        expect(sent).toBe(true);
        expect(mocks.patch).toMatchObject({ alert_sent: true });
        expect(mocks.filters).toEqual(expect.arrayContaining([
            ["eq", "id", "r1"],
            ["eq", "business_id", "b1"],
            ["eq", "alert_sent", false],
            ["gte", "review_date", expect.any(String)],
        ]));
        expect(mocks.sendReviewAlert).toHaveBeenCalledWith(expect.objectContaining({ id: "r1", author_name: "Ann" }));
    });

    it("sends nothing when the claim matches no row (already alerted, or an old review)", async () => {
        mocks.claimed = null;
        const sent = await sendSyncedReviewAlert(adminStub(), { reviewId: "r1", businessId: "b1", rating: 1 });
        expect(sent).toBe(false);
        expect(mocks.sendReviewAlert).not.toHaveBeenCalled();
    });

    it("passes the AI urgency through so urgency-based SMS can fire", async () => {
        mocks.claimed = { id: "r1", business_id: "b1", rating: 4, text: "sick", author_name: "Bo", urgency_score: null };
        await sendSyncedReviewAlert(adminStub(), { reviewId: "r1", businessId: "b1", rating: 4, urgency: 9 });
        expect(mocks.sendReviewAlert).toHaveBeenCalledWith(expect.objectContaining({ urgency_score: 9 }));
    });

    it("treats reviews older than seven days as history", () => {
        const now = new Date("2026-11-24T12:00:00.000Z");
        expect(syncedReviewAlertCutoff(now)).toBe("2026-11-17T12:00:00.000Z");
    });
});
