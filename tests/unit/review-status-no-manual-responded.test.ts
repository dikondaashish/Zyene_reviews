import { describe, expect, it, vi } from "vitest";

const getUser = vi.fn(async () => ({ data: { user: { id: "u1" } } }));
vi.mock("@/lib/db/supabase/server", () => ({ createClient: async () => ({ auth: { getUser }, from: vi.fn() }) }));
vi.mock("@/app/api/_shared/auth", () => ({ requireUser: async () => ({ supabase: { from: vi.fn() }, user: { id: "u1" } }) }));
vi.mock("@/lib/db/supabase/verify-business-access", () => ({ userCanAccessBusiness: async () => true }));
vi.mock("@/lib/dashboard/invalidate-dashboard-stats-cache", () => ({ invalidateDashboardStatsCache: vi.fn() }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn() } }));

import { PATCH } from "@/app/api/reviews/[id]/route";
import { POST } from "@/app/api/reviews/bulk/route";

const json = (body: unknown) => new Request("https://x.test", { method: "POST", body: JSON.stringify(body) }) as never;

describe("review status can't be set to responded without a reply", () => {
    it("rejects responded on the single-review endpoint", async () => {
        const res = await PATCH(json({ status: "responded" }), { params: Promise.resolve({ id: "r1" }) });
        expect(res.status).toBe(400);
    });
    it("rejects responded on the bulk endpoint", async () => {
        const res = await POST(json({ ids: ["30000000-0000-4000-8000-000000000001"], businessId: "30000000-0000-4000-8000-000000000002", status: "responded" }));
        expect(res.status).toBe(400);
    });
});
