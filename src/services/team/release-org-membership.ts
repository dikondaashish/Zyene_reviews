import type { SupabaseClient } from "@supabase/supabase-js";

import { logger } from "@/lib/logger";

/** Org-level owners, admins and managers reach every location without business rows. */
const ORG_WIDE_ROLES = new Set(["owner", "admin", "manager", "ORG_OWNER", "ORG_ADMIN", "ORG_MANAGER"]);

/**
 * After a teammate is removed from a location, drops their organization membership when they no
 * longer belong to any of its locations. Otherwise the person keeps an active org row: they land on
 * an empty dashboard and cannot start a workspace of their own. Needs the service-role client.
 */
export async function releaseOrgMembershipIfNoLocationsLeft(
    admin: SupabaseClient,
    organizationId: string,
    userId: string,
): Promise<boolean> {
    const { data: orgMember, error: orgError } = await admin.from("organization_members")
        .select("role").eq("organization_id", organizationId).eq("user_id", userId).maybeSingle();
    if (orgError) throw orgError;
    if (!orgMember || ORG_WIDE_ROLES.has(orgMember.role as string)) return false;

    const { data: businesses, error: bizError } = await admin.from("businesses")
        .select("id").eq("organization_id", organizationId);
    if (bizError) throw bizError;
    const businessIds = (businesses ?? []).map((b) => b.id as string);
    if (businessIds.length > 0) {
        const { data: remaining, error: remainingError } = await admin.from("business_members")
            .select("id").eq("user_id", userId).in("business_id", businessIds).limit(1);
        if (remainingError) throw remainingError;
        if ((remaining ?? []).length > 0) return false;
    }

    const { error } = await admin.from("organization_members").delete()
        .eq("organization_id", organizationId).eq("user_id", userId);
    if (error) throw error;
    logger.info({ organizationId, userId }, "[team] Removed org membership with no locations left");
    return true;
}
