import type { createAdminClient } from "@/lib/db/supabase/admin";

type Admin = ReturnType<typeof createAdminClient>;

const CLAIMABLE = ["received", "skipped_no_contact", "resolved"] as const;

/**
 * Atomically claim a Clover payment row for outbound send (status -> `sending`).
 * The row stays `sending` while a delayed send is pending.
 */
export async function claimCloverPaymentSend(
    admin: Admin,
    merchantId: string,
    paymentId: string,
): Promise<boolean> {
    const { data } = await admin
        .from("clover_payment_events")
        .update({ status: "sending" })
        .eq("merchant_id", merchantId)
        .eq("payment_id", paymentId)
        .is("review_request_id", null)
        .in("status", [...CLAIMABLE])
        .select("id")
        .maybeSingle();
    return Boolean(data);
}
