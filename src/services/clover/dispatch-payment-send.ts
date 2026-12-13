import { logger } from "@/lib/logger";
import type { createAdminClient } from "@/lib/db/supabase/admin";
import {
    decidePosSend,
    formatCents,
    loadPosSendSettings,
} from "@/lib/review-requests/pos-send-timing";
import { inngest } from "@/services/inngest/client";
import { claimCloverPaymentSend } from "@/services/clover/claim-send";
import { patchCloverPaymentEvent } from "@/services/clover/payment-event-store";
import type { CloverResolvedContact } from "@/services/clover/resolve-contact";
import {
    cloverStatusFromSendOutcome,
    sendCloverReviewRequest,
} from "@/services/clover/send-from-payment";

type Admin = ReturnType<typeof createAdminClient>;
type PaymentRef = { merchantId: string; paymentId: string };

export type CloverSendConnection = {
    business_id: string;
    auto_send_enabled: boolean;
    environment: string;
};

/**
 * After the contact is resolved: apply the business min-transaction and delay
 * settings, claim the row, then send now or hand off to the delayed Inngest job
 * (same rules as Square, see dispatchSquarePaymentSend).
 */
export async function dispatchCloverPaymentSend(args: {
    admin: Admin;
    event: PaymentRef;
    connection: CloverSendConnection;
    contact: CloverResolvedContact;
    amountCents: number | null;
}): Promise<void> {
    const { admin, event, connection } = args;
    const settings = await loadPosSendSettings(admin, connection.business_id);
    const decision = decidePosSend({ settings, amountCents: args.amountCents });

    if (connection.auto_send_enabled && decision.kind === "skip_min_amount") {
        await patchCloverPaymentEvent(admin, event, {
            status: "skipped_guard",
            error_message: `Below minimum transaction amount (${formatCents(decision.minAmountCents)}).`,
        });
        logger.info(
            { paymentId: event.paymentId, amountCents: args.amountCents, minAmountCents: decision.minAmountCents },
            "[clover] skipped - below minimum transaction amount",
        );
        return;
    }

    if (!(await claimCloverPaymentSend(admin, event.merchantId, event.paymentId))) {
        logger.info({ paymentId: event.paymentId }, "[clover] send claim lost - skip duplicate");
        return;
    }

    if (connection.auto_send_enabled && decision.kind === "later") {
        await inngest.send({
            id: `clover-review-request:${event.merchantId}:${event.paymentId}`,
            name: "review-request/pos.delayed-send",
            data: {
                source: "clover",
                businessId: connection.business_id,
                merchantId: event.merchantId,
                paymentId: event.paymentId,
                sendAt: decision.sendAt.toISOString(),
            },
        });
        logger.info(
            { paymentId: event.paymentId, sendAt: decision.sendAt.toISOString(), delayMinutes: decision.delayMinutes },
            "[clover] review request scheduled after delay",
        );
        return;
    }

    await sendAndRecordCloverPayment({
        admin,
        event,
        businessId: connection.business_id,
        autoSendEnabled: connection.auto_send_enabled,
        environment: connection.environment,
        contact: args.contact,
    });
}

/** Sends via sendOutboundReviewRequest (cap + opt-out guards) and records the outcome. */
export async function sendAndRecordCloverPayment(args: {
    admin: Admin;
    event: PaymentRef;
    businessId: string;
    autoSendEnabled: boolean;
    environment: string;
    contact: CloverResolvedContact;
}): Promise<string> {
    const { admin, event } = args;
    const sendOutcome = await sendCloverReviewRequest({
        businessId: args.businessId,
        autoSendEnabled: args.autoSendEnabled,
        environment: args.environment,
        contact: args.contact,
    });

    const status = cloverStatusFromSendOutcome(sendOutcome);
    const patch: Record<string, unknown> = { status };
    if (sendOutcome.kind === "sent") patch.review_request_id = sendOutcome.requestId;
    if (sendOutcome.kind === "skipped_guard" || sendOutcome.kind === "send_failed") {
        patch.error_message = sendOutcome.message.slice(0, 500);
    }
    await patchCloverPaymentEvent(admin, event, patch);

    logger.info(
        {
            businessId: args.businessId,
            merchantId: event.merchantId,
            paymentId: event.paymentId,
            status,
            requestId: sendOutcome.kind === "sent" ? sendOutcome.requestId : null,
        },
        "[clover] Phase2 payment processed",
    );
    return status;
}
