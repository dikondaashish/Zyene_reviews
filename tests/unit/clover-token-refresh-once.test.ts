import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ held: false, refresh: vi.fn(), row: null as Record<string, unknown> | null }));
vi.mock("@/lib/db/redis-lock", () => ({
    acquireLock: async () => { if (m.held) return false; m.held = true; return true; },
    releaseLock: async () => { m.held = false; },
}));
vi.mock("@/services/clover/api-client", () => ({ refreshCloverAccessToken: m.refresh }));

import { decryptCloverAccessToken } from "@/services/clover/decrypt-access-token";

const past = new Date(Date.now() - 60_000).toISOString();
const future = new Date(Date.now() + 3_600_000).toISOString();
const admin = {
    rpc: async (_fn: string, args: { ciphertext: string }) => ({ data: `plain:${args.ciphertext}`, error: null }),
    from: () => { const q = { select: () => q, eq: () => q, maybeSingle: async () => ({ data: m.row }) }; return q; },
} as never;

describe("Clover token refresh", () => {
    beforeEach(() => {
        m.held = false;
        m.row = { id: "c1", access_token_encrypted: "old", refresh_token_encrypted: "r1", access_token_expires_at: past };
        m.refresh.mockReset().mockImplementation(async () => {
            await new Promise((r) => setTimeout(r, 50));
            m.row = { ...m.row, access_token_encrypted: "new", access_token_expires_at: future };
            return "fresh-token";
        });
    });

    it("refreshes once when two payments need it at the same time; the other reuses the new token", async () => {
        const conn = { id: "c1", access_token_encrypted: "old", refresh_token_encrypted: "r1", access_token_expires_at: past };
        const [a, b] = await Promise.all([decryptCloverAccessToken(admin, conn), decryptCloverAccessToken(admin, conn)]);
        expect(m.refresh).toHaveBeenCalledTimes(1);
        expect([a, b].sort()).toEqual(["fresh-token", "plain:new"]);
    });
});
