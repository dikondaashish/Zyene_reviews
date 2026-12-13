import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ create: vi.fn() }));
vi.mock("@/lib/db/supabase/server", () => ({
    createClient: async () => {
        const q = { select: () => q, eq: () => q, single: async () => ({ data: { id: "p", google_account_id: "a", google_location_id: "l" }, error: null }) };
        return { auth: { getUser: async () => ({ data: { user: { id: "u" } } }) }, from: () => q };
    },
}));
vi.mock("@/lib/auth/manage-business-integration", () => ({ canManageBusinessIntegration: async () => true }));
vi.mock("@/services/google/sync-service", () => ({ getValidGoogleToken: async () => ({ accessToken: "t" }) }));
vi.mock("@/services/google/local-posts", () => ({ createLocalPost: m.create }));

import { POST } from "@/app/api/google/local-posts/route";

const BIZ = "11111111-1111-4111-8111-111111111111";
const req = (summary: string, topicType = "STANDARD") =>
    new Request("http://localhost/api/google/local-posts", { method: "POST", body: JSON.stringify({ businessId: BIZ, summary, topicType }) });

describe("publishing an AI post draft to Google", () => {
    beforeEach(() => { vi.clearAllMocks(); m.create.mockResolvedValue({ name: "post" }); });

    it("refuses a draft that still has a {{placeholder}}", async () => {
        const res = await POST(req("Get {{offer_details}} this month"));
        expect(res.status).toBe(400);
        expect(m.create).not.toHaveBeenCalled();
    });

    it("publishes an event or offer draft as a standard post, which Google accepts without dates", async () => {
        const res = await POST(req("Live music every Friday night", "EVENT"));
        expect(res.status).toBe(200);
        expect(m.create).toHaveBeenCalledWith("t", "a", "l", { summary: "Live music every Friday night", topicType: "STANDARD" });
    });
});
