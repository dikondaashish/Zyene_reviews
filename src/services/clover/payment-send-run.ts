import { logger } from "@/lib/logger";
import { cloverPaymentSkipReason } from "@/lib/review-requests/pos-payment-state";
import type { createAdminClient } from "@/lib/db/supabase/admin";
import { fetchCloverPayment } from "@/services/clover/api-client";
import { getCloverEnvironment } from "@/services/clover/config";
import { decryptCloverAccessToken, type CloverTokenConnection } from "@/services/clover/decrypt-access-token";
import { dispatchCloverPaymentSend, type CloverSendConnection } from "@/services/clover/dispatch-payment-send";
import { extractCloverPaymentAmountCents } from "@/services/clover/payment-amount";
import { patchCloverPaymentEvent, resolveCloverContactViaCustomerIds } from "@/services/clover/payment-event-store";
import { resolveContactFromCloverPayment } from "@/services/clover/resolve-contact";

type Admin = ReturnType<typeof createAdminClient>;
type PaymentRef = { merchantId: string; paymentId: string };
export type CloverPaymentConnection = CloverTokenConnection & CloverSendConnection & { merchant_id: string };

/** The merchant's live connection in this Clover environment, or null. */
export async function loadCloverPaymentConnection(admin: Admin, merchantId: string): Promise<CloverPaymentConnection | null> {
    const { data, error } = await admin
        .from("clover_connections")
        .select(
            "id, business_id, merchant_id, environment, auto_send_enabled, access_token_encrypted, refresh_token_encrypted, access_token_expires_at",
        )
        .eq("merchant_id", merchantId)
        .eq("environment", getCloverEnvironment())
        .is("disconnected_at", null)
        .maybeSingle();
    if (error || !data) return null;
    return data as CloverPaymentConnection;
}

/**
 * Fetch the payment, resolve the customer and send (or schedule) the review request.
 * Throws on any failure so the caller can mark the row and retry it.
 */
export async function runCloverPaymentSend(admin: Admin, event: PaymentRef, connection: CloverPaymentConnection): Promise<void> {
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
}
