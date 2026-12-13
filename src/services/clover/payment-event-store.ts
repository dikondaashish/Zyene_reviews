import type { createAdminClient } from "@/lib/db/supabase/admin";
import { fetchCloverCustomer } from "@/services/clover/api-client";
import {
    extractCloverCustomerIds,
    resolveContactFromCloverPayment,
    type CloverResolvedContact,
} from "@/services/clover/resolve-contact";

type Admin = ReturnType<typeof createAdminClient>;
type PaymentRef = { merchantId: string; paymentId: string };

export type CloverExistingEvent = {
    id: string;
    status: string;
    customer_email: string | null;
    customer_phone: string | null;
    customer_name: string | null;
    review_request_id: string | null;
};

export async function findCloverPaymentEvent(
    admin: Admin,
    merchantId: string,
    paymentId: string,
): Promise<CloverExistingEvent | null> {
    const { data } = await admin
        .from("clover_payment_events")
        .select("id, status, customer_email, customer_phone, customer_name, review_request_id")
        .eq("merchant_id", merchantId)
        .eq("payment_id", paymentId)
        .maybeSingle();
    return data ?? null;
}

export async function patchCloverPaymentEvent(
    admin: Admin,
    event: PaymentRef,
    patch: Record<string, unknown>,
): Promise<void> {
    await admin
        .from("clover_payment_events")
        .update(patch)
        .eq("merchant_id", event.merchantId)
        .eq("payment_id", event.paymentId);
}

/** Insert the first event row for a payment; false when this payment was already recorded. */
export async function insertCloverPaymentEventIfNew(
    admin: Admin,
    args: { businessId: string; merchantId: string; paymentId: string; eventType: string },
): Promise<boolean> {
    // If we already recorded this payment (any event type), do not process again.
    if (await findCloverPaymentEvent(admin, args.merchantId, args.paymentId)) return false;

    const { error } = await admin.from("clover_payment_events").insert({
        business_id: args.businessId,
        merchant_id: args.merchantId,
        payment_id: args.paymentId,
        event_type: args.eventType,
        status: "received",
    });
    if (error) {
        if (error.code === "23505") return false;
        throw error;
    }
    return true;
}

export async function resolveCloverContactViaCustomerIds(args: {
    merchantId: string;
    payment: unknown;
    accessToken: string;
}): Promise<CloverResolvedContact> {
    const empty: CloverResolvedContact = { email: null, phone: null, name: null };
    for (const customerId of extractCloverCustomerIds(args.payment)) {
        const customer = await fetchCloverCustomer({
            merchantId: args.merchantId,
            customerId,
            accessToken: args.accessToken,
        });
        if (!customer) continue;
        const contact = resolveContactFromCloverPayment({ customer });
        if (contact.email || contact.phone) return contact;
    }
    return empty;
}
