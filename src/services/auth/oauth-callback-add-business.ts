import { NextResponse } from "next/server";
import { checkLimit } from "@/lib/stripe/check-limits";
import { BUSINESS_LIMIT_UPGRADE_BILLING_HREF } from "@/lib/billing/business-limit-upgrade-href";
import { fetchOAuthAddBusinessGbpDetails } from "./oauth-callback-add-business-gbp";
import { createOAuthAddBusinessRecord } from "./oauth-callback-add-business-create";
import { restoreOriginalUserAfterAddBusiness } from "./oauth-callback-add-business-restore";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Session, User } from "@supabase/supabase-js";

export async function runOAuthAddBusinessFlow(params: {
    admin: SupabaseClient;
    supabase: SupabaseClient;
    data: { user: User; session: Session | null };
    appUrl: string;
    addBusinessOrgId: string;
    originalUserId: string;
}): Promise<NextResponse> {
    const { admin, supabase, data, appUrl, addBusinessOrgId, originalUserId } = params;

    const base = String(appUrl).replace(/\/+$/, "");
    // The Google sign-in replaced the owner's session with the Google account's. Every exit
    // switches back first, so the owner never lands somewhere signed in as someone else.
    const finish = async (successPath: string, loginMessage: string) =>
        (await restoreOriginalUserAfterAddBusiness({
            admin, supabase, originalUserId, oauthUserId: data.user.id, appUrl, successPath, loginMessage,
        })) ?? NextResponse.redirect(`${base}${successPath}`);

    const limitCheck = await checkLimit(addBusinessOrgId, "businesses");
    if (!limitCheck.allowed) return finish(BUSINESS_LIMIT_UPGRADE_BILLING_HREF, "business_limit");

    const finalAccessToken = data.session?.provider_token ?? undefined;
    const finalRefreshToken = data.session?.provider_refresh_token ?? undefined;
    const gbp = await fetchOAuthAddBusinessGbpDetails(finalAccessToken);

    const created = await createOAuthAddBusinessRecord({
        admin,
        addBusinessOrgId,
        ownerUserId: originalUserId,
        user: data.user,
        gbp,
        finalAccessToken,
        finalRefreshToken,
    });
    return created ? finish("/businesses", "business_added") : finish("/businesses?add_business=failed", "business_add_failed");
}
