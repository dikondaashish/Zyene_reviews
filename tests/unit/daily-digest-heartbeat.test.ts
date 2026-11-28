import { beforeEach, describe, expect, it, vi } from "vitest";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

const m = vi.hoisted(() => ({ ping: vi.fn(), db: null as unknown as FakeDb }));
vi.mock("@/lib/db/supabase/admin", () => ({ createAdminClient: () => m.db.client }));
vi.mock("@/lib/monitoring/weekly-digest-heartbeat", () => ({ pingWeeklyDigestHeartbeat: m.ping }));
vi.mock("@/lib/cron/run-cron-job", () => ({
    runCronJob: (_req: Request, _opts: unknown, handler: (ctx: { occurrenceKey: string }) => Promise<Response>) => handler({ occurrenceKey: "k" }),
}));

import { GET } from "@/app/api/cron/daily-digest/route";

const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000).toISOString();

describe("daily digest heartbeat", () => {
    beforeEach(() => vi.clearAllMocks());

    it("reports healthy only when a weekly digest completed in the last 8 days", async () => {
        m.db = createFakeDb({ cron_job_runs: [{ id: "1", job_name: "weekly-digest", status: "completed", completed_at: daysAgo(3) }] });
        await GET(new Request("https://x.test"));
        expect(m.ping).toHaveBeenLastCalledWith(true);
    });

    it("reports a failure when the weekly digest stopped running", async () => {
        m.db = createFakeDb({ cron_job_runs: [
            { id: "1", job_name: "weekly-digest", status: "completed", completed_at: daysAgo(15) },
            { id: "2", job_name: "weekly-digest", status: "failed", completed_at: null },
            { id: "3", job_name: "daily-digest", status: "completed", completed_at: daysAgo(0) },
        ] });
        await GET(new Request("https://x.test"));
        expect(m.ping).toHaveBeenLastCalledWith(false);
    });
});
