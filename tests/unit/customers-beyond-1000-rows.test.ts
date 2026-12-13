import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

const state = vi.hoisted(() => ({ db: null as unknown as { client: object } }));
vi.mock("@/lib/db/supabase/server", () => ({
    createClient: async () => ({
        ...state.db.client,
        auth: { getUser: async () => ({ data: { user: { id: "user-1" } } }) },
    }),
}));
vi.mock("@/lib/db/supabase/verify-business-access", () => ({ userCanAccessBusiness: async () => true }));

import { listCustomers } from "@/services/customers/customers-api";
import { handleCustomersStats } from "@/services/customers/stats-api";

const BUSINESS_ID = "22222222-2222-4222-8222-222222222222";
const COUNT = 1500;

function seed(): FakeDb {
    const customers = Array.from({ length: COUNT }, (_, i) => ({
        id: `c-${String(i).padStart(5, "0")}`,
        business_id: BUSINESS_ID,
        first_name: i === COUNT - 1 ? "Zelda" : `Person${i}`,
        last_name: null,
        email: `p${i}@example.com`,
        phone: null,
        tags: i % 2 === 0 ? ["vip"] : [],
        created_at: new Date(Date.UTC(2026, 0, 1, 0, 0, i)).toISOString(),
        total_requests_sent: 0,
        last_request_sent_at: null,
        is_opted_out: false,
    }));
    const db = createFakeDb({ customers, review_requests: [] });
    db.maxRows = 1000; // PostgREST max-rows
    return db;
}

const get = (url: string) => new NextRequest(`https://app.example.com${url}`);

describe("customers list, search and stats past PostgREST's 1,000-row cap", () => {
    beforeEach(() => {
        state.db = seed();
    });

    it("counts every customer, not just the first 1,000", async () => {
        const res = await listCustomers(get(`/api/customers?businessId=${BUSINESS_ID}&limit=5000`));
        const json = await res.json();
        expect(json.data.total).toBe(COUNT);
        expect(json.data.customers).toHaveLength(COUNT);
    });

    it("finds a customer who sits beyond the first 1,000 rows", async () => {
        const res = await listCustomers(get(`/api/customers?businessId=${BUSINESS_ID}&search=zelda&limit=20`));
        const json = await res.json();
        expect(json.data.total).toBe(1);
        expect(json.data.customers[0].first_name).toBe("Zelda");
    });

    it("applies tag filters across every page", async () => {
        const res = await listCustomers(get(`/api/customers?businessId=${BUSINESS_ID}&tags=vip&limit=5000`));
        const json = await res.json();
        expect(json.data.total).toBe(COUNT / 2);
    });

    it("stats report the full customer count", async () => {
        const res = await handleCustomersStats(get(`/api/customers/stats?businessId=${BUSINESS_ID}`));
        const json = await res.json();
        expect(json.data.totalCustomers).toBe(COUNT);
    });
});
