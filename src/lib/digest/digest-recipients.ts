import type { SupabaseClient } from "@supabase/supabase-js";
import { userCanAccessBusinessOrThrow } from "@/lib/db/supabase/verify-business-access-strict";

export type DigestRecipient = { userId: string; email: string };

/**
 * Everyone who should get a business's digest: active members with access to it, minus those who
 * switched the digest off. No preferences row means the defaults (digest on), which is what the
 * Settings page shows; invited teammates and second locations usually have no row.
 * Lookup errors throw (the step retries) rather than reading as "nobody".
 */
export async function listDigestRecipients(
    admin: SupabaseClient,
    organizationId: string,
    businessId: string,
): Promise<DigestRecipient[]> {
    const optOutColumn = "digest_enabled";
    const { data: members, error } = await admin.from("organization_members")
        .select("user_id, users(email)").eq("organization_id", organizationId).eq("status", "active");
    if (error) throw error;
    const withAccess = (await Promise.all((members ?? []).map(async (m) => {
        const email = (m.users as { email?: string | null } | null)?.email;
        if (!email || !(await userCanAccessBusinessOrThrow(admin, m.user_id as string, businessId))) return null;
        return { userId: m.user_id as string, email };
    }))).filter((r): r is DigestRecipient => r !== null);
    if (withAccess.length === 0) return [];

    const { data: prefs, error: prefsError } = await admin.from("notification_preferences")
        .select(`user_id, ${optOutColumn}`).eq("business_id", businessId).in("user_id", withAccess.map((r) => r.userId));
    if (prefsError) throw prefsError;
    const optedOut = new Set((prefs ?? [])
        .filter((p) => (p as Record<string, unknown>)[optOutColumn] === false)
        .map((p) => p.user_id as string));
    // Sorted so per-recipient step ids are stable across retries.
    return withAccess.filter((r) => !optedOut.has(r.userId)).sort((a, b) => a.userId.localeCompare(b.userId));
}
