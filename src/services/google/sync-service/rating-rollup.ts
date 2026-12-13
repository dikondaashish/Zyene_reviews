/** Google review count and average, from every visible row (paged: one select stops at 1,000). */
import { selectAllPaged } from "@/lib/db/select-all-in";
import type { AdminClient } from "./helpers";

export async function googleRatingRollup(
    admin: AdminClient,
    businessId: string,
): Promise<{ total: number; average: number }> {
    const rows = await selectAllPaged<{ id: string; rating: number | null }>("google rating rollup", (from, to) =>
        admin.from("reviews").select("id, rating")
            .eq("business_id", businessId).eq("platform", "google").eq("is_visible", true)
            .order("id", { ascending: true }).range(from, to));
    const total = rows.length;
    const avg = total > 0 ? rows.reduce((sum, r) => sum + Number(r.rating ?? 0), 0) / total : 0;
    return { total, average: parseFloat(avg.toFixed(1)) };
}
