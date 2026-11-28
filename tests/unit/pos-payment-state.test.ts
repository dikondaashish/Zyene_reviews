import { describe, expect, it } from "vitest";
import { cloverPaymentSkipReason, squarePaymentSkipReason } from "@/lib/review-requests/pos-payment-state";

describe("which POS payments get a review request", () => {
    it("Square: completed only; refunds and failures are final skips; pending can still complete", () => {
        expect(squarePaymentSkipReason({ status: "COMPLETED" })).toBeNull();
        expect(squarePaymentSkipReason({ status: "FAILED" })).toMatchObject({ final: true });
        expect(squarePaymentSkipReason({ status: "CANCELED" })).toMatchObject({ final: true });
        expect(squarePaymentSkipReason({ status: "APPROVED" })).toMatchObject({ final: false });
        expect(squarePaymentSkipReason({ status: "COMPLETED", refunded_money: { amount: 500 } })).toMatchObject({ final: true });
        expect(squarePaymentSkipReason({ status: "COMPLETED", refund_ids: ["r1"] })).toMatchObject({ final: true });
    });

    it("Clover: successful and not refunded only", () => {
        expect(cloverPaymentSkipReason({ result: "SUCCESS" })).toBeNull();
        expect(cloverPaymentSkipReason({ result: "FAIL" })).toBe("Payment fail.");
        expect(cloverPaymentSkipReason({ result: "VOIDED" })).toBe("Payment voided.");
        expect(cloverPaymentSkipReason({ result: "SUCCESS", refunds: { elements: [{ id: "r" }] } })).toBe("Payment was refunded.");
    });
});
