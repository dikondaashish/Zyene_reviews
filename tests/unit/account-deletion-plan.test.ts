import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ cancel: vi.fn() }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));
vi.mock("@/services/stripe/client", () => ({ stripe: { subscriptions: { cancel: m.cancel } } }));

import { applyAccountDeletion, planAccountDeletion } from "@/services/users/account-deletion-plan";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

const ME = "user-me";
let db: FakeDb;

function member(orgId: string, userId: string, role: string, extra: Record<string, unknown> = {}) {
    return { organization_id: orgId, user_id: userId, role, role_label: null, status: "active", ...extra };
}

function seed(members: Record<string, unknown>[]) {
    db = createFakeDb({
        organization_members: members,
        organizations: [{ id: "org-a", stripe_subscription_id: "sub_a" }, { id: "org-b", stripe_subscription_id: null }],
        businesses: [{ id: "biz-a", organization_id: "org-a" }, { id: "biz-b", organization_id: "org-b" }],
        business_members: [{ business_id: "biz-a", user_id: ME }, { business_id: "biz-b", user_id: ME }],
    });
}

describe("account deletion", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        process.env.STRIPE_SECRET_KEY = "sk_test_x";
        m.cancel.mockResolvedValue({});
    });

    it("closes an organization only the user (plus the developer seat or ex-members) belongs to", async () => {
        seed([
            member("org-a", ME, "ORG_OWNER"),
            member("org-a", "dev", "ORG_OWNER", { role_label: "developer" }),
            member("org-a", "gone", "ORG_EMPLOYEE", { status: "suspended" }),
        ]);
        const steps = await planAccountDeletion(db.client, ME);
        expect(steps).toEqual([{ kind: "close", organizationId: "org-a" }]);
        await applyAccountDeletion(db.client, ME, steps);
        expect(m.cancel).toHaveBeenCalledWith("sub_a");
        expect(db.tables.organizations.map((o) => o.id)).toEqual(["org-b"]);
    });

    it("refuses a sole owner whose organization still has teammates, and changes nothing", async () => {
        seed([member("org-a", ME, "ORG_OWNER"), member("org-a", "teammate", "ORG_EMPLOYEE")]);
        await expect(planAccountDeletion(db.client, ME)).rejects.toMatchObject({ status: 409, code: "SOLE_OWNER_WITH_TEAM" });
        expect(m.cancel).not.toHaveBeenCalled();
        expect(db.tables.organizations).toHaveLength(2);
    });

    it("lets a teammate (or a co-owner) leave without touching the organization or its billing", async () => {
        seed([
            member("org-a", "boss", "ORG_OWNER"),
            member("org-a", ME, "ORG_EMPLOYEE"),
            member("org-b", "boss", "owner"),
            member("org-b", ME, "owner"),
        ]);
        const steps = await planAccountDeletion(db.client, ME);
        expect(steps).toEqual([{ kind: "leave", organizationId: "org-a" }, { kind: "leave", organizationId: "org-b" }]);
        await applyAccountDeletion(db.client, ME, steps);
        expect(m.cancel).not.toHaveBeenCalled();
        expect(db.tables.organizations).toHaveLength(2);
        expect(db.tables.organization_members.some((r) => r.user_id === ME)).toBe(false);
        expect(db.tables.business_members).toHaveLength(0);
    });

    it("deletes nothing when the subscription cannot be cancelled", async () => {
        seed([member("org-a", ME, "ORG_OWNER")]);
        m.cancel.mockRejectedValue(Object.assign(new Error("down"), { type: "StripeAPIError" }));
        const steps = await planAccountDeletion(db.client, ME);
        await expect(applyAccountDeletion(db.client, ME, steps)).rejects.toMatchObject({ status: 502 });
        expect(db.tables.organizations).toHaveLength(2);
    });
});
