import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/db/supabase/database.types";
import { fetchAllReviewRowsPaginated } from "@/lib/reviews/fetch-reviews-paginated";

type CustomerRow = Database["public"]["Tables"]["customers"]["Row"];

/**
 * Every customer row for a business, newest first. PostgREST caps a single select at
 * ~1,000 rows, so the list, stats and export page through `.range()` instead of trusting
 * one unranged select (which silently stopped at 1,000).
 */
export async function fetchAllCustomerRows(
    supabase: SupabaseClient<Database>,
    businessId: string,
    opts: { tags?: string[] } = {},
): Promise<CustomerRow[]> {
    const { data, error } = await fetchAllReviewRowsPaginated<CustomerRow>(1000, (from, to) => {
        let query = supabase.from("customers").select("*").eq("business_id", businessId);
        if (opts.tags && opts.tags.length > 0) query = query.contains("tags", opts.tags);
        // `id` breaks created_at ties so pages never skip or repeat a row.
        return query
            .order("created_at", { ascending: false })
            .order("id", { ascending: false })
            .range(from, to);
    });
    if (error) throw error;
    return data;
}
