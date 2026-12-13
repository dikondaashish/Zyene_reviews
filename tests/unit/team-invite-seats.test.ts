import { describe, expect, it, vi } from "vitest";

vi.mock("@/services/stripe/plans", () => ({ teamMemberLimitForPlan: () => 2 }));

import { assertTeamInviteSeatAvailable } from "@/services/team/invite-seat-checks";
import { createFakeDb } from "./helpers/fake-supabase";

const params = { businessId: "b1", email: "new@x.test", organizationId: "o1", plan: "starter_monthly", planStatus: "active" };
const past = "2026-01-01T00:00:00.000Z";
const future = "2999-01-01T00:00:00.000Z";

function seed(invites: Array<Record<string, unknown>>) {
    return createFakeDb({
        business_members: [{ business_id: "b1", role_label: null, users: { email: "owner@x.test" } }],
        invitations: invites.map((i) => ({ business_id: "b1", accepted_at: null, ...i })),
    }).client as never;
}

describe("team invite seats", () => {
    it("does not count expired invitations toward the limit", async () => {
        expect(await assertTeamInviteSeatAvailable(seed([{ expires_at: past }, { expires_at: past }]), params)).toBeNull();
    });

    it("still counts live and never-expiring invitations", async () => {
        expect((await assertTeamInviteSeatAvailable(seed([{ expires_at: future }]), params))?.status).toBe(403);
        expect((await assertTeamInviteSeatAvailable(seed([{ expires_at: null }]), params))?.status).toBe(403);
    });
});
