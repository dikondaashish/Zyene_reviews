import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), info: vi.fn() } }));
vi.mock("@/services/square/config", () => ({ getSquareEnvironment: () => "production" }));

import { storeSquareConnection } from "@/services/square/store-connection";
import { createFakeDb } from "./helpers/fake-supabase";

function adminFor(rows: Record<string, unknown>[]) {
    const db = createFakeDb({ square_connections: rows });
    const admin = { from: db.client.from.bind(db.client), rpc: async () => ({ data: "enc", error: null }) } as never;
    return { db, admin };
}

describe("reconnecting Square", () => {
    it("keeps auto-send on for the same merchant and business", async () => {
        const { db, admin } = adminFor([{ business_id: "b", merchant_id: "M", environment: "production", auto_send_enabled: true, disconnected_at: null }]);
        await storeSquareConnection({ admin, businessId: "b", merchantId: "M", tokens: { access_token: "t" } as never });
        expect(db.tables.square_connections).toEqual([expect.objectContaining({ business_id: "b", auto_send_enabled: true })]);
    });

    it("starts with auto-send off for a new merchant", async () => {
        const { db, admin } = adminFor([]);
        await storeSquareConnection({ admin, businessId: "b", merchantId: "M", tokens: { access_token: "t" } as never });
        expect(db.tables.square_connections[0]).toMatchObject({ auto_send_enabled: false });
    });
});
