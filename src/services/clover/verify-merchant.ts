import { fetchWithTimeout } from "@/lib/http/fetch-with-timeout";
import { getCloverApiBaseUrl } from "@/services/clover/config";

/**
 * True when the freshly issued token can read this merchant. The merchant id can arrive in the
 * callback URL, which the browser controls; only Clover's answer proves the token is for it.
 */
export async function cloverTokenCanReadMerchant(merchantId: string, accessToken: string): Promise<boolean> {
    const res = await fetchWithTimeout(`${getCloverApiBaseUrl()}/v3/merchants/${encodeURIComponent(merchantId)}`, {
        headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" },
    });
    if (!res.ok) return false;
    const body = (await res.json().catch(() => null)) as { id?: unknown } | null;
    return body?.id === merchantId;
}
