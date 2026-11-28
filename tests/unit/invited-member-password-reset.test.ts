import { beforeEach, describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";

const mocks = vi.hoisted(() => ({ acceptInvite: vi.fn(), updateUserById: vi.fn() }));
vi.mock("@/lib/auth/accept-business-invitation", () => ({ acceptBusinessInvitationAdmin: mocks.acceptInvite }));
vi.mock("@/lib/auth/manage-business-integration", () => ({ canManageBusinessIntegration: vi.fn() }));
vi.mock("@/services/google/sync-service", () => ({
    reattachOrphanedGoogleReviews: vi.fn(), refreshGoogleReviewRollupsFromDb: vi.fn(),
}));
vi.mock("@/services/google/verify-granted-scopes", () => ({ fetchGoogleGrantedScopes: vi.fn(async () => null) }));
vi.mock("@/lib/db/redis", () => ({ redis: { del: vi.fn() } }));
vi.mock("@/services/inngest/client", () => ({ inngest: { send: vi.fn() } }));

import { runOAuthExistingUserLogin } from "@/services/auth/oauth-callback-existing-user";

const admin = { auth: { admin: { updateUserById: mocks.updateUserById } } } as unknown as SupabaseClient;

function run(next: string) {
    return runOAuthExistingUserLogin({
        admin,
        data: {
            user: { id: "user-1", email: "pat@example.test", app_metadata: { provider: "email" }, identities: [],
                user_metadata: { full_name: "Pat", invite_token: "tok" } },
            session: null,
        } as never,
        appUrl: "https://app.example.com",
        next,
        biz: null,
        inviteParamForAccept: "tok",
    });
}

describe("invited teammate signing in through a link", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mocks.acceptInvite.mockResolvedValue({ accepted: true, businessId: "biz-1" });
        mocks.updateUserById.mockResolvedValue({ error: null });
    });

    it("reaches the reset form from a password-reset link", async () => {
        const res = await run("/reset-password");
        expect(res.headers.get("location")).toBe("https://app.example.com/reset-password");
    });

    it("forgets the accepted invite token so later links are not treated as invitations", async () => {
        await run("/dashboard");
        expect(mocks.updateUserById).toHaveBeenCalledWith("user-1", {
            user_metadata: { full_name: "Pat", invite_token: null },
        });
    });
});
