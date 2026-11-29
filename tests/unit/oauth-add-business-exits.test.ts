import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ limit: vi.fn(), create: vi.fn(), restore: vi.fn() }));
vi.mock("@/lib/stripe/check-limits", () => ({ checkLimit: m.limit }));
vi.mock("@/services/auth/oauth-callback-add-business-gbp", () => ({ fetchOAuthAddBusinessGbpDetails: async () => ({}) }));
vi.mock("@/services/auth/oauth-callback-add-business-create", () => ({ createOAuthAddBusinessRecord: m.create }));
vi.mock("@/services/auth/oauth-callback-add-business-restore", () => ({ restoreOriginalUserAfterAddBusiness: m.restore }));

import { runOAuthAddBusinessFlow } from "@/services/auth/oauth-callback-add-business";

const run = () => runOAuthAddBusinessFlow({
    admin: {} as never, supabase: {} as never, appUrl: "https://app.x.test/",
    data: { user: { id: "google-user" } as never, session: null },
    addBusinessOrgId: "org", originalUserId: "owner",
});

describe("add-business via Google: every exit restores the owner", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        m.restore.mockImplementation(async (p: { successPath: string }) => Response.redirect(`https://app.x.test${p.successPath}`));
    });

    it("switches back to the owner before sending them to upgrade at the location limit", async () => {
        m.limit.mockResolvedValue({ allowed: false });
        const res = await run();
        expect(m.restore).toHaveBeenCalledWith(expect.objectContaining({ originalUserId: "owner", loginMessage: "business_limit" }));
        expect(res.headers.get("location")).toContain("/settings/billing");
        expect(m.create).not.toHaveBeenCalled();
    });

    it("says the business wasn't added when the insert fails", async () => {
        m.limit.mockResolvedValue({ allowed: true });
        m.create.mockResolvedValue(false);
        const res = await run();
        expect(res.headers.get("location")).toBe("https://app.x.test/businesses?add_business=failed");
        expect(m.restore).toHaveBeenCalledWith(expect.objectContaining({ loginMessage: "business_add_failed" }));
    });

    it("lands on the businesses list after a real success", async () => {
        m.limit.mockResolvedValue({ allowed: true });
        m.create.mockResolvedValue(true);
        expect((await run()).headers.get("location")).toBe("https://app.x.test/businesses");
    });
});
