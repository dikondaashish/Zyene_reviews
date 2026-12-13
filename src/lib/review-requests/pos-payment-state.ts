/**
 * Whether a POS payment is one we should ask a review for. Returns null when it is, or the reason
 * it isn't: failed, voided or refunded sales never get "How was your visit?".
 */
type Money = { amount?: unknown } | null | undefined;

function hasAmount(money: Money): boolean {
    return typeof money?.amount === "number" && money.amount > 0;
}

/** Square: only COMPLETED payments. "pending" means not settled yet (a later update may complete it). */
export function squarePaymentSkipReason(payment: unknown): { reason: string; final: boolean } | null {
    const p = (payment ?? {}) as { status?: unknown; refunded_money?: Money; refund_ids?: unknown };
    if (hasAmount(p.refunded_money) || (Array.isArray(p.refund_ids) && p.refund_ids.length > 0)) {
        return { reason: "Payment was refunded.", final: true };
    }
    if (p.status === undefined || p.status === "COMPLETED") return null;
    if (p.status === "APPROVED" || p.status === "PENDING") return { reason: "Payment not completed yet.", final: false };
    return { reason: `Payment ${String(p.status ?? "status unknown").toLowerCase()}.`, final: true };
}

/** Clover: only successful payments that have not been refunded. */
export function cloverPaymentSkipReason(payment: unknown): string | null {
    const p = (payment ?? {}) as { result?: unknown; refunds?: { elements?: unknown[] } | unknown[] };
    const refunds = Array.isArray(p.refunds) ? p.refunds : p.refunds?.elements;
    if (Array.isArray(refunds) && refunds.length > 0) return "Payment was refunded.";
    if (p.result === undefined || p.result === "SUCCESS") return null;
    return `Payment ${String(p.result).toLowerCase()}.`;
}
