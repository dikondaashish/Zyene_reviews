import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/logger", () => ({ logger: { info: vi.fn(), error: vi.fn() } }));

import { releaseOrgMembershipIfNoLocationsLeft } from "@/services/team/release-org-membership";
import { createFakeDb } from "./helpers/fake-supabase";

function seed(orgRole: string, businessMembers: Record<string, unknown>[]) {
    return createFakeDb({
        organization_members: [{ organization_id: "org", user_id: "u", role: orgRole }],
        businesses: [{ id: "a", organization_id: "org" }, { id: "b", organization_id: "org" }, { id: "x", organization_id: "other" }],
        business_members: businessMembers,
    });
}

describe("removing a teammate from a location", () => {
    it("drops their organization membership when no location of that org is left", async () => {
        const db = seed("ORG_EMPLOYEE", [{ business_id: "x", user_id: "u" }]);
        expect(await releaseOrgMembershipIfNoLocationsLeft(db.client, "org", "u")).toBe(true);
        expect(db.tables.organization_members).toHaveLength(0);
    });

    it("keeps it while they still belong to another location", async () => {
        const db = seed("ORG_EMPLOYEE", [{ business_id: "b", user_id: "u" }]);
        expect(await releaseOrgMembershipIfNoLocationsLeft(db.client, "org", "u")).toBe(false);
        expect(db.tables.organization_members).toHaveLength(1);
    });

    it("never touches org-wide managers, who reach every location without location rows", async () => {
        const db = seed("ORG_MANAGER", []);
        expect(await releaseOrgMembershipIfNoLocationsLeft(db.client, "org", "u")).toBe(false);
        expect(db.tables.organization_members).toHaveLength(1);
    });
});
