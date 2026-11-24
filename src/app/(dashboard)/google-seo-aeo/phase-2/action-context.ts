import "server-only";

import { createClient } from "@/lib/db/supabase/server";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { getActiveBusinessId } from "@/lib/auth/business-context";
import { userCanAccessBusiness } from "@/lib/db/supabase/verify-business-access";
import { canManageBusinessIntegration } from "@/lib/auth/manage-business-integration";

export async function requirePhase2Context(manage = false) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Unauthorized");
    const context = await getActiveBusinessId();
    if (!context.businessId || !context.business || !context.organization) throw new Error("Select a business first");
    const allowed = manage ? await canManageBusinessIntegration(supabase, user.id, context.businessId)
        : await userCanAccessBusiness(supabase, user.id, context.businessId, true);
    if (!allowed) throw new Error("Forbidden");
    return { user, businessId: context.businessId, organizationId: context.organization.id, business: context.business, admin: createAdminClient() };
}

const ORG_ADMIN_ROLES = ["owner", "admin", "ORG_OWNER", "ORG_ADMIN"];

/** Organization-wide settings (name, logo, sender domain) need an org owner or admin, not a location manager. */
export async function requireOrgAdminContext() {
    const context = await requirePhase2Context(true);
    const { data: orgMember, error } = await context.admin.from("organization_members").select("role")
        .eq("organization_id", context.organizationId).eq("user_id", context.user.id)
        .eq("status", "active").maybeSingle();
    if (error || !ORG_ADMIN_ROLES.includes(orgMember?.role ?? "")) throw new Error("Only organization owners and admins can change this");
    return context;
}
