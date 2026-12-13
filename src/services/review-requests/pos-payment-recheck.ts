import { logger } from "@/lib/logger";
import type { createAdminClient } from "@/lib/db/supabase/admin";
import { cloverPaymentSkipReason, squarePaymentSkipReason } from "@/lib/review-requests/pos-payment-state";
import { fetchCloverPayment } from "@/services/clover/api-client";
import { decryptCloverAccessToken, type CloverTokenConnection } from "@/services/clover/decrypt-access-token";
import { fetchSquarePayment } from "@/services/square/api-client";
import { decryptSquareAccessToken } from "@/services/square/decrypt-access-token";

type Admin = ReturnType<typeof createAdminClient>;

/** Token columns the delayed send re-reads so it can look at the payment again. */
export const POS_TOKEN_COLUMNS = "id, access_token_encrypted, refresh_token_encrypted, access_token_expires_at";

/**
 * Right before a delayed send, looks at the payment again: a sale refunded or voided during
 * the delay must not get a review request. Returns the reason to skip, or null to send.
 * If the provider can't be reached the send goes ahead (the guards still apply).
 */
export async function delayedPosPaymentSkipReason(
    admin: Admin,
    source: "square" | "clover",
    connection: CloverTokenConnection,
    ref: { merchantId: string; paymentId: string },
): Promise<string | null> {
    try {
        if (source === "square") {
            const accessToken = await decryptSquareAccessToken(admin, connection);
            const skip = squarePaymentSkipReason(await fetchSquarePayment({ paymentId: ref.paymentId, accessToken }));
            return skip?.final ? skip.reason : null;
        }
        const accessToken = await decryptCloverAccessToken(admin, connection);
        return cloverPaymentSkipReason(await fetchCloverPayment({ ...ref, accessToken }));
    } catch (err) {
        logger.warn({ err, source, paymentId: ref.paymentId }, "[pos-delayed-send] payment re-check failed; sending");
        return null;
    }
}
