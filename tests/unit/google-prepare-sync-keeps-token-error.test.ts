import { beforeEach, describe, expect, it, vi } from "vitest";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

const m = vi.hoisted(() => ({ db: null as FakeDb | null, tokenStatus: "error_token_revoked" as string | null }));

vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));
vi.mock("@/lib/db/supabase/admin", () => ({
    createAdminClient: () => ({
        from: (t: string) => m.db!.client.from(t),
        rpc: async () => {
            Object.assign(m.db!.tables.review_platforms[0], { sync_status: "running", locked_until: "2999-01-01" });
            return { data: true, error: null };
        },
    }),
}));
vi.mock("@/services/google/business-profile", () => ({
    listAccounts: vi.fn(), listLocations: vi.fn(), isGoogleUnauthorizedError: () => false,
}));
vi.mock("@/services/google/notifications", () => ({ registerNotificationsWithRetry: vi.fn() }));
vi.mock("@/services/google/sync-run-state", () => ({
    reconcileStaleGoogleSyncRun: vi.fn(), clearGoogleSyncBootstrapHandoff: vi.fn(),
}));
vi.mock("@/services/google/sync-service/tokens", () => ({
    forceRefreshGoogleAccessToken: vi.fn(),
    getValidGoogleToken: async () => {
        const row = m.db!.tables.review_platforms[0];
        if (m.tokenStatus) row.sync_status = m.tokenStatus;
        throw new Error("Google connection expired.");
    },
}));

import { prepareGoogleSync } from "@/services/google/sync-service/prepare-sync";

describe("prepareGoogleSync setup failure", () => {
    beforeEach(() => {
        m.db = createFakeDb({ review_platforms: [{ id: "p1", sync_status: "active", locked_until: null }] });
    });

    it("keeps error_token_revoked so the reconnect prompt shows, and releases the lock", async () => {
        m.tokenStatus = "error_token_revoked";
        await expect(prepareGoogleSync("p1")).rejects.toThrow("expired");
        expect(m.db!.tables.review_platforms[0]).toMatchObject({ sync_status: "error_token_revoked", locked_until: null });
    });

    it("resets a still-running row to idle", async () => {
        m.tokenStatus = null;
        await expect(prepareGoogleSync("p1")).rejects.toThrow();
        expect(m.db!.tables.review_platforms[0]).toMatchObject({ sync_status: "idle", locked_until: null });
    });
});
