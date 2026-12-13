import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ update: vi.fn() }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn() } }));
vi.mock("@/lib/db/supabase/admin", () => ({
    createAdminClient: () => ({
        from: () => ({ update: (patch: unknown) => { m.update(patch); const q = { eq: () => q, is: async () => ({ error: null }) }; return q; } }),
    }),
}));

import { POST } from "@/app/api/marketing/newsletter/unsubscribe/route";

const ID = "11111111-1111-4111-8111-111111111111";

describe("newsletter one-click unsubscribe", () => {
    beforeEach(() => vi.clearAllMocks());

    it("unsubscribes when the mail provider posts with an empty body", async () => {
        const res = await POST(new Request(`https://zyene.test/api/marketing/newsletter/unsubscribe?id=${ID}`, { method: "POST" }));
        expect(res.status).toBe(200);
        expect(await res.json()).toEqual({ unsubscribed: true });
        expect(m.update).toHaveBeenCalledWith(expect.objectContaining({ unsubscribed_at: expect.any(String) }));
    });
});
