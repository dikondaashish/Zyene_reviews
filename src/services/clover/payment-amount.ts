/**
 * Clover payment amounts are integers in cents. `amount` excludes the tip, which
 * Clover reports separately as `tipAmount`; add it so the minimum compares the
 * same total Square's `total_money` does.
 */
export function extractCloverPaymentAmountCents(payment: unknown): number | null {
    const root = asRecord(payment);
    const amount = root?.amount;
    if (typeof amount !== "number" || !Number.isFinite(amount)) return null;
    const tip = typeof root?.tipAmount === "number" && Number.isFinite(root.tipAmount) ? root.tipAmount : 0;
    return Math.round(amount + tip);
}

function asRecord(value: unknown): Record<string, unknown> | null {
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    return value as Record<string, unknown>;
}
