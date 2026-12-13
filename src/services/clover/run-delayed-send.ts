import { logger } from "@/lib/logger";
import { delayedPosPaymentSkipReason, POS_TOKEN_COLUMNS } from "@/services/review-requests/pos-payment-recheck";
import type { createAdminClient } from "@/lib/db/supabase/admin";
import { getCloverEnvironment } from "@/services/clover/config";
import { sendAndRecordCloverPayment } from "@/services/clover/dispatch-payment-send";
import {
    findCloverPaymentEvent,
    patchCloverPaymentEvent,
} from "@/services/clover/payment-event-store";

type Admin = ReturnType<typeof createAdminClient>;

/**
 * Delayed Clover send, once `review_request_delay_minutes` has elapsed. The row
 * must still be `sending`, and the connection, auto-send toggle and every send
 * guard are re-read now.
 */
export async function runCloverDelayedSend(
    data: { businessId: string; merchantId: string; paymentId: string },
    admin: Admin,
): Promise<string> {
    const ref = { merchantId: data.merchantId, paymentId: data.paymentId };
    const row = await findCloverPaymentEvent(admin, data.merchantId, data.paymentId);
    if (!row || row.status !== "sending" || row.review_request_id) {
        logger.info({ ...ref, status: row?.status ?? null }, "[pos-delayed-send] clover row no longer pending");
        return "not_pending";
    }

    const { data: connection } = await admin
        .from("clover_connections")
        .select(`business_id, auto_send_enabled, environment, ${POS_TOKEN_COLUMNS}`)
        .eq("merchant_id", data.merchantId)
        .eq("business_id", data.businessId)
        .eq("environment", getCloverEnvironment())
        .is("disconnected_at", null)
        .maybeSingle();

    if (!connection) {
        await patchCloverPaymentEvent(admin, ref, {
            status: "skipped_disabled",
            error_message: "Clover was disconnected before the delayed send.",
        });
        return "skipped_disabled";
    }

    const refunded = await delayedPosPaymentSkipReason(admin, "clover", connection, ref);
    if (refunded) {
        await patchCloverPaymentEvent(admin, ref, { status: "skipped_guard", error_message: refunded });
        return "skipped_guard";
    }

    return sendAndRecordCloverPayment({
        admin,
        event: ref,
        businessId: connection.business_id,
        autoSendEnabled: connection.auto_send_enabled,
        environment: connection.environment,
        contact: { email: row.customer_email, phone: row.customer_phone, name: row.customer_name },
    });
}
