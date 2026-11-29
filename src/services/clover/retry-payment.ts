/**
 * Temporary failures (Clover API timeout, token refresh hiccup, send error) used to leave a
 * payment at `error` forever: Clover sends one CREATE per payment and duplicates are skipped,
 * so nothing ever asked that customer. A failed payment now schedules a background retry.
 */
import { logger } from "@/lib/logger";
import type { createAdminClient } from "@/lib/db/supabase/admin";
import { inngest } from "@/services/inngest/client";
import { patchCloverPaymentEvent } from "@/services/clover/payment-event-store";
import { loadCloverPaymentConnection, runCloverPaymentSend } from "@/services/clover/payment-send-run";

type Admin = ReturnType<typeof createAdminClient>;
type PaymentRef = { merchantId: string; paymentId: string };

export const CLOVER_PAYMENT_RETRY_EVENT = "clover/payment.retry" as const;

export async function markCloverPaymentFailed(admin: Admin, event: PaymentRef, err: unknown): Promise<void> {
    const message = err instanceof Error ? err.message : "unknown error";
    await patchCloverPaymentEvent(admin, event, { status: "error", error_message: message.slice(0, 500) });
}

/** One retry run per payment (the id deduplicates repeated failures of the same payment). */
export async function scheduleCloverPaymentRetry(event: PaymentRef): Promise<void> {
    try {
        await inngest.send({
            id: `clover-payment-retry:${event.merchantId}:${event.paymentId}`,
            name: CLOVER_PAYMENT_RETRY_EVENT,
            data: { merchantId: event.merchantId, paymentId: event.paymentId },
        });
    } catch (err: unknown) {
        logger.error({ err, paymentId: event.paymentId }, "[clover] could not schedule payment retry");
    }
}

export type CloverRetryOutcome = "sent_or_settled" | "not_retryable" | "disconnected";

/**
 * Re-runs a payment still at `error` with no review request. Throws when it fails again so
 * the job retries with backoff; the row is left at `error` in between.
 */
export async function retryCloverPayment(admin: Admin, event: PaymentRef): Promise<CloverRetryOutcome> {
    const connection = await loadCloverPaymentConnection(admin, event.merchantId);
    if (!connection) return "disconnected";

    const { data: reclaimed } = await admin
        .from("clover_payment_events")
        .update({ status: "received", error_message: null })
        .eq("merchant_id", event.merchantId)
        .eq("payment_id", event.paymentId)
        .eq("status", "error")
        .is("review_request_id", null)
        .select("id")
        .maybeSingle();
    if (!reclaimed) return "not_retryable";

    try {
        await runCloverPaymentSend(admin, event, connection);
    } catch (err: unknown) {
        await markCloverPaymentFailed(admin, event, err);
        throw err;
    }
    return "sent_or_settled";
}
