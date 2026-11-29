import { logger } from "@/lib/logger";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { insertCloverPaymentEventIfNew } from "@/services/clover/payment-event-store";
import { shouldProcessCloverPaymentEvent } from "@/services/clover/payment-event-guard";
import { loadCloverPaymentConnection, runCloverPaymentSend } from "@/services/clover/payment-send-run";
import { markCloverPaymentFailed, scheduleCloverPaymentRetry } from "@/services/clover/retry-payment";
import type { ParsedPaymentEvent } from "@/services/clover/webhook-parse";

/** Phase 2: resolve contact, then send (now or after the business delay) when auto_send_enabled. */
export async function processCloverPaymentEvent(event: ParsedPaymentEvent): Promise<void> {
    const admin = createAdminClient();

    // Only the first CREATE for a payment may trigger a review request.
    // Later UPDATE (refund / tip adjust / void) must not send again.
    if (!shouldProcessCloverPaymentEvent(event.eventType)) {
        logger.info(
            {
                paymentId: event.paymentId,
                merchantId: event.merchantId,
                eventType: event.eventType,
            },
            "[clover] non-CREATE payment event ignored",
        );
        return;
    }

    const connection = await loadCloverPaymentConnection(admin, event.merchantId);
    if (!connection) {
        logger.warn(
            { merchantId: event.merchantId, paymentId: event.paymentId },
            "[clover] payment event for unknown or disconnected merchant - ignore",
        );
        return;
    }

    const inserted = await insertCloverPaymentEventIfNew(admin, {
        businessId: connection.business_id,
        merchantId: event.merchantId,
        paymentId: event.paymentId,
        eventType: event.eventType,
    });
    if (!inserted) {
        logger.info(
            { paymentId: event.paymentId, merchantId: event.merchantId },
            "[clover] duplicate payment event skipped",
        );
        return;
    }

    try {
        await runCloverPaymentSend(admin, event, connection);
    } catch (err: unknown) {
        await markCloverPaymentFailed(admin, event, err);
        logger.error(
            { err, paymentId: event.paymentId, merchantId: event.merchantId },
            "[clover] payment processing failed; retry scheduled",
        );
        await scheduleCloverPaymentRetry(event);
    }
}
