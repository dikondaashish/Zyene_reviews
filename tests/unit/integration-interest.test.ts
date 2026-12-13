import { beforeEach, describe, expect, it, vi } from "vitest";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

const m = vi.hoisted(() => ({ db: null as unknown as FakeDb }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn() } }));
vi.mock("@/app/api/_shared/auth", () => ({ requireUser: async () => ({ supabase: {}, user: { id: "u1", email: "o@x.test" } }) }));
vi.mock("@/lib/auth/business-context", () => ({ getActiveBusinessId: async () => ({ businessId: "b1", organization: { id: "org1" } }) }));
vi.mock("@/lib/db/supabase/admin", () => ({ createAdminClient: () => m.db.client }));

import { handleIntegrationInterest } from "@/services/integrations/integration-interest";

const post = (body: unknown) => new Request("https://x.test", { method: "POST", body: JSON.stringify(body) });

describe("notify me when an integration is available", () => {
    beforeEach(() => { m.db = createFakeDb({ events: [] }); });

    it("records the request once per user and integration", async () => {
        expect((await handleIntegrationInterest(post({ integration: "Toast POS" }))).status).toBe(200);
        expect((await handleIntegrationInterest(post({ integration: "Toast POS" }))).status).toBe(200);
        expect(m.db.tables.events).toEqual([expect.objectContaining({
            event_type: "integration.interest", entity_id: "Toast POS", organization_id: "org1", user_id: "u1",
        })]);
    });

    it("rejects an empty integration name", async () => {
        expect((await handleIntegrationInterest(post({ integration: "" }))).status).toBe(400);
    });
});
