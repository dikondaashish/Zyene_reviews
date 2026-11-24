import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ client: null as unknown }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/db/supabase/server", () => ({ createClient: async () => m.client }));

import { deleteCompetitor } from "@/app/actions/competitor-remove";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

const BIZ = "biz-1";
let db: FakeDb;

function seed(competitors: Record<string, unknown>[]) {
    db = createFakeDb({
        business_members: [{ business_id: BIZ, user_id: "user-1", role: "owner" }],
        businesses: [{ id: BIZ, organization_id: "org-1" }],
        competitors,
        events: [],
    });
    const client = db.client as unknown as Record<string, unknown>;
    client.auth = { getUser: async () => ({ data: { user: { id: "user-1" } } }) };
    m.client = client;
}

describe("removing a competitor", () => {
    beforeEach(() => vi.clearAllMocks());

    it("removes it and records the removal", async () => {
        seed([{ id: "c1", business_id: BIZ }]);
        expect(await deleteCompetitor("c1", BIZ)).toEqual({ success: true });
        expect(db.tables.competitors).toHaveLength(0);
        expect(db.tables.events).toEqual([expect.objectContaining({ event_type: "competitor.removed", entity_id: "c1" })]);
    });

    it("reports failure and records nothing when no row was removed", async () => {
        seed([{ id: "c1", business_id: "other-business" }]);
        const result = await deleteCompetitor("c1", BIZ);
        expect(result.success).toBe(false);
        expect(db.tables.competitors).toHaveLength(1);
        expect(db.tables.events).toHaveLength(0);
    });
});
