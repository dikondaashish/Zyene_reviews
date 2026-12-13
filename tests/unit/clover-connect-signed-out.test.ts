import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/db/supabase/server", () => ({
    createClient: async () => ({ auth: { getUser: async () => ({ data: { user: null } }) } }),
}));
vi.mock("@/services/clover/config", () => ({ isCloverConfigured: () => true, getCloverAppSecret: () => "s" }));

import { GET } from "@/app/api/integrations/clover/connect/route";

describe("Clover App Market launch while signed out", () => {
    afterEach(() => vi.unstubAllEnvs());

    it("goes straight to the auth site's login, returning to the connect step", async () => {
        vi.stubEnv("NEXT_PUBLIC_ROOT_DOMAIN", "zyenereviews.com");
        const res = await GET(new Request("https://app.zyenereviews.com/api/integrations/clover/connect"));
        const location = new URL(res.headers.get("location") ?? "");
        expect(location.origin).toBe("https://auth.zyenereviews.com");
        expect(location.pathname).toBe("/login");
        expect(location.searchParams.get("next")).toBe("/api/integrations/clover/connect");
    });
});
