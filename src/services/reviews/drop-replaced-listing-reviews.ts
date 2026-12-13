import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Before a Yelp/Facebook connection is pointed at a different listing, deletes the reviews imported
 * from the listing being replaced (e.g. a same-named business picked by mistake). Re-confirming the
 * same listing keeps them. Returns how many were removed.
 */
export async function dropReplacedListingReviews(
    admin: SupabaseClient,
    args: { businessId: string; platform: "yelp" | "facebook"; newExternalId: string },
): Promise<number> {
    const { data: current, error } = await admin.from("review_platforms").select("id, external_id")
        .eq("business_id", args.businessId).eq("platform", args.platform).maybeSingle();
    if (error) throw error;
    if (!current || !current.external_id || String(current.external_id) === args.newExternalId) return 0;

    const { data: removed, error: deleteError } = await admin.from("reviews").delete()
        .eq("business_id", args.businessId).eq("platform", args.platform).eq("platform_id", current.id as string)
        .select("id");
    if (deleteError) throw deleteError;
    return removed?.length ?? 0;
}
