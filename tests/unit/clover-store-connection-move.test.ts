import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), info: vi.fn() } }));
vi.mock("@/services/clover/api-client", () => ({ getCloverEnvForStorage: () => "production" }));

import { storeCloverConnection } from "@/services/clover/store-connection";
import { createFakeDb } from "./helpers/fake-supabase";

describe("connecting a Clover merchant", () => {
    it("moves a merchant already linked to another business instead of failing", async () => {
        const db = createFakeDb(
            { clover_connections: [{ business_id: "old-biz", merchant_id: "M1", environment: "production", disconnected_at: "2026-11-01" }] },
            { clover_connections: [["business_id"]] },
        );
        const admin = Object.assign(Object.create(db.client), {
            from: db.client.from.bind(db.client),
            rpc: async () => ({ data: "enc", error: null }),
        });
        await storeCloverConnection({ admin, businessId: "new-biz", merchantId: "M1", tokens: { access_token: "t" } as never });
        expect(db.tables.clover_connections).toEqual([expect.objectContaining({ business_id: "new-biz", merchant_id: "M1" })]);
    });
});
