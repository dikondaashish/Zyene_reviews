import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ db: null as unknown, apply: vi.fn(), lock: vi.fn() }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/db/redis-lock", () => ({ acquireLock: m.lock }));
vi.mock("@/lib/competitors/apply-google-places-metrics", () => ({ applyGooglePlacesMetricsToCompetitor: m.apply }));
vi.mock("@/lib/db/supabase/server", () => ({
    createClient: async () => Object.assign(Object.create(null), {
        auth: { getUser: async () => ({ data: { user: { id: "u" } } }) },
        from: (t: string) => (m.db as { from: (t: string) => unknown }).from(t),
    }),
}));

import { syncCompetitorWatchNow } from "@/app/actions/competitor-watch-sync";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

let db: FakeDb;

describe("manual competitor sync", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.stubEnv("GOOGLE_MAPS_API_KEY", "k");
        db = createFakeDb({
            business_members: [{ business_id: "b", user_id: "u", role: "owner" }],
            competitors: [{ id: "c1", business_id: "b", name: "A" }, { id: "c2", business_id: "b", name: "B" }],
            competitor_watch_runs: [],
        });
        m.db = db.client;
        m.lock.mockResolvedValue(true);
    });

    it("reports a failure, not success, when Google Places returns nothing", async () => {
        m.apply.mockResolvedValue({ metrics: null, updated: false, snapshotInserted: false });
        const result = await syncCompetitorWatchNow("b");
        expect(result.success).toBe(false);
        expect(db.tables.competitor_watch_runs[0]).toMatchObject({ status: "failed" });
    });

    it("refuses a second sync within the cooldown", async () => {
        m.lock.mockResolvedValue(false);
        expect((await syncCompetitorWatchNow("b")).success).toBe(false);
        expect(m.apply).not.toHaveBeenCalled();
    });
});
