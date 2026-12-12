import { createAdminClient } from "@/lib/db/supabase/admin";
import { getPlanByPriceId } from "@/services/stripe/plans";

/**
 * A plan with fewer locations than the organization uses would leave every extra location
 * syncing and sending for free. Returns the message to show, or null when the plan fits.
 */
export async function planLocationConflict(organizationId: string, priceId: string): Promise<string | null> {
    const max = getPlanByPriceId(priceId)?.limits?.maxLocations;
    if (max === undefined || max === -1) return null;
    const { count, error } = await createAdminClient().from("businesses")
        .select("id", { count: "exact", head: true })
        .eq("organization_id", organizationId).neq("status", "archived");
    if (error) throw error;
    const active = count ?? 0;
    if (active <= max) return null;
    return `This plan includes ${max} location${max === 1 ? "" : "s"} and you have ${active}. Remove ${active - max} location${active - max === 1 ? "" : "s"} first, then change plans.`;
}
