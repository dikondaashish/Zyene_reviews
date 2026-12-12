import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ db: null as unknown, canWrite: vi.fn() }));
vi.mock("@/lib/logger", () => ({ createRequestLogger: () => ({ logger: { error: vi.fn() }, requestId: "r" }) }));
vi.mock("@/lib/db/supabase/admin", () => ({ createAdminClient: () => m.db }));
vi.mock("@/lib/db/supabase/server", () => ({
    createClient: async () => Object.assign(Object.create(null), {
        auth: { getUser: async () => ({ data: { user: { id: "u" } } }) },
        from: (t: string) => (m.db as { from: (t: string) => unknown }).from(t),
    }),
}));
vi.mock("@/services/campaigns/campaign-access", () => ({ verifyCampaignOwnership: async () => ({ id: "c1", business_id: "b1" }) }));
vi.mock("@/lib/db/supabase/verify-business-access", () => ({ userCanAccessBusiness: m.canWrite }));

import { handleCampaignDelete } from "@/services/campaigns/campaign-by-id-api";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

let db: FakeDb;

describe("deleting a campaign", () => {
    beforeEach(() => {
        db = createFakeDb({
            campaigns: [{ id: "c1", business_id: "b1" }],
            review_requests: [
                { id: "q", campaign_id: "c1", business_id: "b1", status: "queued", scheduled_for: "2026-11-29T13:00:00Z" },
                { id: "s", campaign_id: "c1", business_id: "b1", status: "sent" },
            ],
        });
        m.db = db.client;
        m.canWrite.mockResolvedValue(true);
    });

    it("closes requests still waiting to send, so they never go out as plain scheduled requests", async () => {
        expect((await handleCampaignDelete("c1")).status).toBe(200);
        expect(db.tables.review_requests.find((r) => r.id === "q")).toMatchObject({ status: "skipped", scheduled_for: null });
        expect(db.tables.review_requests.find((r) => r.id === "s")).toMatchObject({ status: "sent" });
        expect(db.tables.campaigns).toHaveLength(0);
    });

    it("refuses a viewer", async () => {
        m.canWrite.mockResolvedValue(false);
        expect((await handleCampaignDelete("c1")).status).toBe(403);
        expect(db.tables.campaigns).toHaveLength(1);
    });
});
