import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/db/supabase/verify-business-access-strict", () => ({
    userCanAccessBusinessOrThrow: async (_a: unknown, userId: string) => userId !== "no-access",
}));

import { listDigestRecipients } from "@/lib/digest/digest-recipients";
import { createFakeDb } from "./helpers/fake-supabase";

describe("weekly digest recipients", () => {
    it("includes members with no preferences row and excludes only those who opted out or lack access", async () => {
        const db = createFakeDb({
            organization_members: [
                { organization_id: "o", user_id: "owner", status: "active", users: { email: "owner@x.test" } },
                { organization_id: "o", user_id: "invited", status: "active", users: { email: "inv@x.test" } },
                { organization_id: "o", user_id: "off", status: "active", users: { email: "off@x.test" } },
                { organization_id: "o", user_id: "no-access", status: "active", users: { email: "na@x.test" } },
                { organization_id: "o", user_id: "gone", status: "suspended", users: { email: "gone@x.test" } },
            ],
            notification_preferences: [
                { user_id: "owner", business_id: "b", digest_enabled: true },
                { user_id: "off", business_id: "b", digest_enabled: false },
            ],
        });
        const recipients = await listDigestRecipients(db.client, "o", "b");
        expect(recipients.map((r) => r.userId)).toEqual(["invited", "owner"]);
    });
});
