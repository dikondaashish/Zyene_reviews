import { isExpectedGoogleSyncSetupError } from "./expected-setup-errors";
import { isPermanentGoogleAuthError } from "./permanent-auth-errors";

/** Saved when Google no longer finds the connected location: the owner must reselect it. */
export const GOOGLE_LOCATION_MISSING_STATUS = "error_location_not_found";

/**
 * What a failed Google sync writes back to its review_platforms row (null: touch nothing).
 * - Another run holds the lock, or the cooldown refused us: that run's lock and status stay.
 * - Token problems: the token step already saved its error_* status; only release our lock.
 * - The location is gone: a status the UI shows as "reconnect and reselect".
 * - Anything else is transient: error_api_call keeps the platform in the 12-hour sync.
 */
export function googleSyncFailureUpdate(message: string): { locked_until: null; sync_status?: string } | null {
    if (message.includes("Sync already in progress") || message.includes("Please wait before syncing again")) return null;
    if (isPermanentGoogleAuthError(message)) return { locked_until: null };
    if (isExpectedGoogleSyncSetupError(message)) return { locked_until: null, sync_status: GOOGLE_LOCATION_MISSING_STATUS };
    return { locked_until: null, sync_status: "error_api_call" };
}
