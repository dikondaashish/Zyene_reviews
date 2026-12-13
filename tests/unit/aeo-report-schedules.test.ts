import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ db: null as unknown }));
vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/app/(dashboard)/google-seo-aeo/phase-2/action-context", () => ({
    requirePhase2Context: async () => ({ admin: m.db, businessId: "b1", organizationId: "o1" }),
}));

import { createReportSchedule, deleteReportSchedule } from "@/app/(dashboard)/google-seo-aeo/phase-2/report-actions";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

let db: FakeDb;
const form = (entries: Record<string, string>) => { const f = new FormData(); for (const [k, v] of Object.entries(entries)) f.set(k, v); return f; };

describe("AEO report schedules", () => {
    beforeEach(() => { db = createFakeDb({ aeo_report_schedules: [] }); m.db = db.client; });

    it("saving the same cadence twice replaces recipients instead of adding a duplicate", async () => {
        await createReportSchedule(form({ cadence: "weekly", recipients: "a@x.test" }));
        await createReportSchedule(form({ cadence: "weekly", recipients: "b@x.test" }));
        expect(db.tables.aeo_report_schedules).toHaveLength(1);
        expect(db.tables.aeo_report_schedules[0].recipients).toEqual(["b@x.test"]);
    });

    it("a schedule can be removed", async () => {
        await createReportSchedule(form({ cadence: "monthly", recipients: "a@x.test" }));
        const id = db.tables.aeo_report_schedules[0].id as string;
        await deleteReportSchedule(form({ id: "11111111-1111-4111-8111-111111111111" }));
        expect(db.tables.aeo_report_schedules).toHaveLength(1);
        db.tables.aeo_report_schedules[0].id = "22222222-2222-4222-8222-222222222222";
        await deleteReportSchedule(form({ id: "22222222-2222-4222-8222-222222222222" }));
        expect(db.tables.aeo_report_schedules).toHaveLength(0);
        void id;
    });
});
