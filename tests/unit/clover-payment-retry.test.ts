import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ run: vi.fn(), send: vi.fn(), connection: null as Record<string, unknown> | null }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));
vi.mock("@/services/inngest/client", () => ({ inngest: { send: mocks.send } }));
vi.mock("@/services/clover/payment-send-run", () => ({
    loadCloverPaymentConnection: async () => mocks.connection,
    runCloverPaymentSend: mocks.run,
}));

import { retryCloverPayment, scheduleCloverPaymentRetry } from "@/services/clover/retry-payment";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

const ref = { merchantId: "m1", paymentId: "p1" };
let db: FakeDb;

function seed(row: Record<string, unknown>) {
    db = createFakeDb({ clover_payment_events: [{ merchant_id: "m1", payment_id: "p1", review_request_id: null, ...row }] });
}

describe("Clover payment retry", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mocks.connection = { id: "c1", business_id: "b1", merchant_id: "m1" };
    });

    it("re-runs a payment that failed and is still unsent", async () => {
        seed({ status: "error", error_message: "timeout" });
        mocks.run.mockResolvedValue(undefined);
        expect(await retryCloverPayment(db.client as never, ref)).toBe("sent_or_settled");
        expect(mocks.run).toHaveBeenCalledTimes(1);
        expect(db.tables.clover_payment_events[0]).toMatchObject({ status: "received", error_message: null });
    });

    it("leaves the row at error and throws when it fails again, so the job backs off", async () => {
        seed({ status: "error" });
        mocks.run.mockRejectedValue(new Error("Clover 503"));
        await expect(retryCloverPayment(db.client as never, ref)).rejects.toThrow("Clover 503");
        expect(db.tables.clover_payment_events[0]).toMatchObject({ status: "error", error_message: "Clover 503" });
    });

    it("never re-runs a payment that was sent, skipped or already has a request", async () => {
        for (const row of [{ status: "sent" }, { status: "skipped_guard" }, { status: "error", review_request_id: "r1" }]) {
            seed(row);
            expect(await retryCloverPayment(db.client as never, ref)).toBe("not_retryable");
        }
        expect(mocks.run).not.toHaveBeenCalled();
    });

    it("stops when the merchant disconnected", async () => {
        seed({ status: "error" });
        mocks.connection = null;
        expect(await retryCloverPayment(db.client as never, ref)).toBe("disconnected");
    });

    it("schedules one retry per payment", async () => {
        mocks.send.mockResolvedValue(undefined);
        await scheduleCloverPaymentRetry(ref);
        expect(mocks.send).toHaveBeenCalledWith(expect.objectContaining({
            id: "clover-payment-retry:m1:p1", name: "clover/payment.retry", data: ref,
        }));
    });
});
