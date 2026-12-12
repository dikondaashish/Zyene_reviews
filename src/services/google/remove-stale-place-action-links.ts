import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Deletes saved booking/order links Google no longer returns for this location (removed in the app,
 * in Google, or left over from a previously selected location). `liveNames` must be Google's full list.
 */
export async function removeStalePlaceActionLinks(
    admin: SupabaseClient,
    platformId: string,
    liveNames: ReadonlySet<string>,
): Promise<number> {
    const { data, error } = await admin.from("gbp_place_action_links")
        .select("id, google_link_name").eq("review_platform_id", platformId);
    if (error) throw error;
    const staleIds = (data ?? [])
        .filter((row) => !liveNames.has(row.google_link_name as string))
        .map((row) => row.id as string);
    if (staleIds.length === 0) return 0;
    const { error: deleteError } = await admin.from("gbp_place_action_links").delete().in("id", staleIds);
    if (deleteError) throw deleteError;
    return staleIds.length;
}
