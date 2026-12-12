import type { SupabaseClient } from "@supabase/supabase-js";
import { selectAllIn, selectAllPaged } from "@/lib/db/select-all-in";
import type { Database } from "@/lib/db/supabase/database.types";
import { PLAN_CREDIT_GRANTS_MICRO_USD } from "../billing/billing-constants";
import { isBusinessDueNow } from "./is-business-due-now";

type Admin = SupabaseClient<Database>;

export type DueBusiness = { businessId: string; organizationId: string };

const AEO_ELIGIBLE_PLAN_IDS = Object.keys(PLAN_CREDIT_GRANTS_MICRO_USD);

/**
 * Businesses whose E-10 slot is right now, that have at least one active
 * prompt, whose org is on a plan this feature is actually billed for, AND
 * whose org has grant history - an aeo_credit_balances row, from at least one
 * prior checkout or renewal.
 *
 * That last filter is what closes the gap Wolfpack BBQ sat in on 2026-08-09: a
 * real Starter customer, real card on file, active prompts, but no
 * aeo_credit_balances row at all because their subscription predated the
 * grant wiring. Nothing in the prompt library gates prompt creation or
 * activation by plan or by grant history, so this loader is the only place
 * that can catch it before a real run is even dispatched. The run planner's
 * prepaid-balance cap is the second, independent layer: it refuses tests the
 * org's balance cannot cover, whatever triggered the run.
 *
 * See sampling-slot.ts for the (day, hour) assignment and DEFAULT_SLOT_HOURS
 * for why this only ever fires within 1-8 UTC.
 *
 * Four plain queries joined in JS, matching load-yearly-reset-candidates.ts: a
 * query whose correctness can be read at a glance beats one that is merely
 * shorter, doubly so for the query deciding who spends real vendor budget and
 * real customer credit today.
 */
export async function loadDueBusinesses(db: Admin, now: Date): Promise<DueBusiness[]> {
    // Every read is paged (and long id lists chunked): one select stops at 1,000 rows, and the
    // businesses past that would silently never get a scheduled run.
    const orgs = await selectAllPaged<{ id: string }>("loadDueBusinesses orgs", (from, to) => db
        .from("organizations").select("id")
        .in("plan", AEO_ELIGIBLE_PLAN_IDS).in("plan_status", ["active", "trialing"])
        .order("id").range(from, to));
    if (orgs.length === 0) return [];

    const grantedOrgs = await selectAllIn<{ organization_id: string }>(orgs.map((o) => o.id),
        "loadDueBusinesses grant-history", (chunk, from, to) => db
            .from("aeo_credit_balances").select("organization_id")
            .in("organization_id", chunk).order("organization_id").range(from, to));

    const withGrantHistory = new Set(grantedOrgs.map((g) => g.organization_id));
    const eligibleOrgIds = orgs.map((o) => o.id).filter((id) => withGrantHistory.has(id));
    if (eligibleOrgIds.length === 0) return [];

    const businesses = await selectAllIn<{ id: string; organization_id: string }>(eligibleOrgIds,
        "loadDueBusinesses businesses", (chunk, from, to) => db
            .from("businesses").select("id, organization_id")
            .in("organization_id", chunk).order("id").range(from, to));
    if (businesses.length === 0) return [];

    const activePrompts = await selectAllIn<{ id: string; business_id: string }>(businesses.map((b) => b.id),
        "loadDueBusinesses prompts", (chunk, from, to) => db
            .from("aeo_prompts").select("id, business_id")
            .eq("is_active", true).in("business_id", chunk).order("id").range(from, to));

    const withActivePrompts = new Set(activePrompts.map((p) => p.business_id));

    return businesses
        .filter((b) => withActivePrompts.has(b.id))
        .filter((b) => isBusinessDueNow(b.id, now))
        .map((b) => ({ businessId: b.id, organizationId: b.organization_id }));
}
