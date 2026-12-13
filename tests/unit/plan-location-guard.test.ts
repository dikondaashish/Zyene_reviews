import { describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ db: null as unknown }));
vi.mock("@/lib/db/supabase/admin", () => ({ createAdminClient: () => m.db }));
vi.mock("@/services/stripe/plans", () => ({
    getPlanByPriceId: (price: string) => ({ price_starter: { limits: { maxLocations: 1 } }, price_ent: { limits: { maxLocations: -1 } } })[price] ?? null,
}));

import { planLocationConflict } from "@/services/stripe/plan-location-guard";
import { createFakeDb } from "./helpers/fake-supabase";

function seed(statuses: string[]) {
    m.db = createFakeDb({ businesses: statuses.map((status, i) => ({ id: `b${i}`, organization_id: "org", status })) }).client;
}

describe("changing to a plan with fewer locations", () => {
    it("is refused while more active locations exist than the plan includes", async () => {
        seed(["active", "active", "active"]);
        expect(await planLocationConflict("org", "price_starter")).toMatch(/includes 1 location and you have 3\. Remove 2 locations/);
    });

    it("ignores deleted (archived) locations", async () => {
        seed(["active", "archived"]);
        expect(await planLocationConflict("org", "price_starter")).toBeNull();
    });

    it("allows unlimited plans and unknown prices", async () => {
        seed(["active", "active"]);
        expect(await planLocationConflict("org", "price_ent")).toBeNull();
        expect(await planLocationConflict("org", "price_unknown")).toBeNull();
    });
});
