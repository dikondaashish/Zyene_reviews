import type { BusinessContextReviewPlatform } from "@/types/business-context";

export type GoogleConnectionStatus = "connected" | "not_connected" | "needs_reconnect";

/**
 * Only these states prove the saved connection cannot be used: the authorization is gone, or
 * Google no longer finds the connected location (reconnecting lets the owner reselect it).
 */
export function googleAuthNeedsReconnect(syncStatus?: string | null): boolean {
    const status = String(syncStatus ?? "").toLowerCase();
    return status === "error_no_refresh_token" || status === "error_token_revoked" ||
        status === "error_location_not_found";
}

export function getGoogleConnectionStatus(
    reviewPlatforms?: BusinessContextReviewPlatform[] | null
): GoogleConnectionStatus {
    const google = reviewPlatforms?.find((p) => p.platform === "google");
    if (!google) return "not_connected";

    const locationId = google.google_location_id;
    const hasLocation = typeof locationId === "string" && locationId.trim().length > 0;

    const status = String(google.sync_status ?? "").toLowerCase();
    if (googleAuthNeedsReconnect(status)) {
        return "needs_reconnect";
    }
    if (!hasLocation) return "not_connected";
    return "connected";
}

export function isGoogleBusinessConnected(
    reviewPlatforms?: BusinessContextReviewPlatform[] | null
): boolean {
    return getGoogleConnectionStatus(reviewPlatforms) === "connected";
}
