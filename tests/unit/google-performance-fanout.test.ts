import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ db: null as unknown, perf: vi.fn(), heartbeat: vi.fn() }));
vi.mock("../../src/services/inngest/client", () => ({
    inngest: { createFunction: (_c: unknown, _t: unknown, handler: unknown) => ({ handler }) },
}));
vi.mock("@/lib/db/supabase/admin", () => ({ createAdminClient: () => m.db }));
vi.mock("@/services/google/performance-sync", () => ({ syncGooglePerformanceForPlatform: m.perf }));
vi.mock("@/services/google/phase2-sync", () => ({ syncGooglePhase2ForPlatform: async () => ({ success: true }) }));
vi.mock("@/services/google/phase3-sync", () => ({ syncGoogleListingProfileForPlatform: async () => ({ success: true }) }));
vi.mock("@/services/google/phase4-sync", () => ({ syncGoogleLodgingForPlatform: async () => ({ success: true }) }));
vi.mock("@/lib/monitoring/review-sync-heartbeat", () => ({ pingReviewSyncHeartbeat: m.heartbeat }));

import { syncGooglePerformanceWorker } from "@/services/inngest/sync-workers/sync-google-performance-worker";
import { createFakeDb } from "./helpers/fake-supabase";

type Ctx = { event: { data: Record<string, unknown> }; step: { run: (id: string, fn: () => unknown) => unknown; sendEvent: ReturnType<typeof vi.fn> } };
const run = (syncGooglePerformanceWorker as unknown as { handler: (c: Ctx) => Promise<unknown> }).handler;

describe("Google performance sync", () => {
    beforeEach(() => { vi.clearAllMocks(); m.perf.mockResolvedValue({ success: true }); });

    it("fans out one event per eligible platform beyond the first 1,000", async () => {
        const rows = Array.from({ length: 1205 }, (_, i) => ({
            id: `p${String(i).padStart(4, "0")}`, platform: "google", sync_status: "idle", google_location_id: "l" }));
        rows.push({ id: "x-running", platform: "google", sync_status: "running", google_location_id: "l" });
        m.db = createFakeDb({ review_platforms: rows }).client;
        const sendEvent = vi.fn();
        await run({ event: { data: { trigger: "cron-jobs.org" } }, step: { run: (_id, fn) => fn(), sendEvent } });
        const sent = sendEvent.mock.calls.flatMap(([, events]) => events as Array<{ data: { platformId: string } }>);
        expect(sent).toHaveLength(1205);
        expect(sent.some((e) => e.data.platformId === "x-running")).toBe(false);
        expect(m.perf).not.toHaveBeenCalled();
    });

    it("syncs just the given platform on a per-platform run", async () => {
        m.db = createFakeDb({ review_platforms: [{ id: "p1", sync_status: "idle" }] }).client;
        await run({ event: { data: { trigger: "fanout", platformId: "p1" } }, step: { run: (_id, fn) => fn(), sendEvent: vi.fn() } });
        expect(m.perf).toHaveBeenCalledWith("p1");
    });
});
