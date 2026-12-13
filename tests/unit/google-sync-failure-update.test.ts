import { describe, expect, it } from "vitest";
import { googleSyncFailureUpdate } from "@/services/google/sync-service/sync-failure-update";
import { isEligibleForRecurringSync } from "@/services/google/recurring-sync-eligibility";
import { googleAuthNeedsReconnect } from "@/lib/google/is-google-connected";

describe("what a failed Google sync writes back", () => {
    it("leaves another run's lock and status alone", () => {
        expect(googleSyncFailureUpdate("Sync already in progress.")).toBeNull();
        expect(googleSyncFailureUpdate("Please wait before syncing again.")).toBeNull();
    });

    it("keeps a transient failure in the automatic 12-hour sync", () => {
        const update = googleSyncFailureUpdate("Failed to list reviews: 503 Service Unavailable");
        expect(update).toEqual({ locked_until: null, sync_status: "error_api_call" });
        expect(isEligibleForRecurringSync(update?.sync_status)).toBe(true);
    });

    it("keeps the token step's own status for a revoked connection", () => {
        expect(googleSyncFailureUpdate("Google connection expired. Please reconnect your account in Settings."))
            .toEqual({ locked_until: null });
    });

    it("tells the owner to reconnect when Google no longer finds the location", () => {
        const update = googleSyncFailureUpdate("GOOGLE_LOCATION_NOT_FOUND: Google no longer finds this location");
        expect(update?.sync_status).toBe("error_location_not_found");
        expect(googleAuthNeedsReconnect(update?.sync_status)).toBe(true);
        expect(isEligibleForRecurringSync(update?.sync_status)).toBe(false);
    });
});
