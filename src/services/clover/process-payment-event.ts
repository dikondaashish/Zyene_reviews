import { logger } from "@/lib/logger";
import { cloverPaymentSkipReason } from "@/lib/review-requests/pos-payment-state";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { fetchCloverPayment } from "@/services/clover/api-client";
import { getCloverEnvironment } from "@/services/clover/config";
import { decryptCloverAccessToken } from "@/services/clover/decrypt-access-token";
import { dispatchCloverPaymentSend } from "@/services/clover/dispatch-payment-send";
import { extractCloverPaymentAmountCents } from "@/services/clover/payment-amount";
import {
    insertCloverPaymentEventIfNew,
    patchCloverPaymentEvent,
    resolveCloverContactViaCustomerIds,
} from "@/services/clover/payment-event-store";
import { resolveContactFromCloverPayment } from "@/services/clover/resolve-contact";
import { shouldProcessCloverPaymentEvent } from "@/services/clover/payment-event-guard";
import type { ParsedPaymentEvent } from "@/services/clover/webhook-parse";

/** Phase 2: resolve contact, then send (now or after the business delay) when auto_send_enabled. */
export async function processCloverPaymentEvent(event: ParsedPaymentEvent): Promise<void> {
    const admin = createAdminClient();
    const env = getCloverEnvironment();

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

    const { data: connection, error: connError } = await admin
        .from("clover_connections")
        .select(
            "id, business_id, merchant_id, environment, auto_send_enabled, access_token_encrypted, refresh_token_encrypted, access_token_expires_at",
        )
        .eq("merchant_id", event.merchantId)
        .eq("environment", env)
        .is("disconnected_at", null)
        .maybeSingle();

    if (connError || !connection) {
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
        const accessToken = await decryptCloverAccessToken(admin, connection);
        const payment = await fetchCloverPayment({
            merchantId: event.merchantId,
            paymentId: event.paymentId,
            accessToken,
        });

        const notSendable = cloverPaymentSkipReason(payment);
        if (notSendable) {
            await patchCloverPaymentEvent(admin, event, { status: "skipped_guard", error_message: notSendable });
            logger.info({ paymentId: event.paymentId, reason: notSendable }, "[clover] payment not sendable");
            return;
        }

        let contact = resolveContactFromCloverPayment(payment);
        if (!contact.email && !contact.phone) {
            contact = await resolveCloverContactViaCustomerIds({
                merchantId: event.merchantId,
                payment,
                accessToken,
            });
        }

        if (!contact.email && !contact.phone) {
            await patchCloverPaymentEvent(admin, event, {
                status: "skipped_no_contact",
                customer_email: null,
                customer_phone: null,
                customer_name: contact.name,
            });
            logger.info({ paymentId: event.paymentId }, "[clover] Phase2 skipped - no contact");
            return;
        }

        await patchCloverPaymentEvent(admin, event, {
            customer_email: contact.email,
            customer_phone: contact.phone,
            customer_name: contact.name,
        });

        await dispatchCloverPaymentSend({
            admin,
            event,
            connection,
            contact,
            amountCents: extractCloverPaymentAmountCents(payment),
        });
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "unknown error";
        await patchCloverPaymentEvent(admin, event, {
            status: "error",
            error_message: message.slice(0, 500),
        });
        logger.error(
            { err, paymentId: event.paymentId, merchantId: event.merchantId },
            "[clover] payment processing failed",
        );
    }
}
