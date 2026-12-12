import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ db: null as unknown }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));
vi.mock("@/lib/db/supabase/admin", () => ({ createAdminClient: () => m.db }));
vi.mock("@/app/api/_shared/auth", () => ({ requireUser: async () => ({ supabase: {}, user: { id: "u" } }) }));
vi.mock("@/lib/auth/manage-business-integration", () => ({ canManageBusinessIntegration: async () => true }));

import { handlePutInboundSettings } from "@/services/enrollment/inbound-settings-api";
import { createFakeDb } from "./helpers/fake-supabase";

const BIZ = "11111111-1111-4111-8111-111111111111";
const SMS = "22222222-2222-4222-8222-222222222222";

describe("invoice-copy enrollment campaign", () => {
    beforeEach(() => {
        m.db = createFakeDb({ campaigns: [{ id: SMS, business_id: BIZ, channel: "sms" }], business_inbound_addresses: [] }).client;
    });

    it("refuses an SMS-only campaign, since forwarded invoices only carry an email address", async () => {
        const res = await handlePutInboundSettings(new Request("http://x/api/settings/inbound-enrollment", {
            method: "PUT", body: JSON.stringify({ businessId: BIZ, enabled: true, campaignId: SMS, allowedSenders: ["owner@cafe.test"] }),
        }));
        expect(res.status).toBe(400);
        expect((await res.json()).error).toMatch(/sends by email/);
    });
});
