import { logger } from "@/lib/logger";
import { NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getAuthSiteUrl } from "@/lib/routing/platform-routes";

export async function restoreOriginalUserAfterAddBusiness(params: {
    admin: SupabaseClient;
    supabase: SupabaseClient;
    originalUserId: string;
    oauthUserId: string;
    appUrl: string;
    /** Where the restored owner lands (default: the businesses list). */
    successPath?: string;
    /** `message=` for the login page when the session can't be restored. */
    loginMessage?: string;
}): Promise<NextResponse | null> {
    const { admin, supabase, originalUserId, oauthUserId, appUrl } = params;
    const successPath = params.successPath ?? "/businesses";

    if (originalUserId === oauthUserId) {
        return null;
    }

    await supabase.auth.signOut();

    const { data: originalUser } = await admin.auth.admin.getUserById(originalUserId);

    if (originalUser?.user?.email) {
        const { data: linkData } = await admin.auth.admin.generateLink({
            type: "magiclink",
            email: originalUser.user.email,
        });

        if (linkData?.properties?.hashed_token) {
            const { error: verifyError } = await supabase.auth.verifyOtp({
                token_hash: linkData.properties.hashed_token,
                type: "magiclink",
            });

            if (!verifyError) {
                return NextResponse.redirect(`${String(appUrl).replace(/\/+$/, "")}${successPath}`);
            }

            logger.error({ err: verifyError }, "Failed to verify magic link:");
            Sentry.captureException(verifyError, { tags: { route: "auth-callback", step: "verify_magic_link" } });
        }
    }

    const loginUrl = getAuthSiteUrl(
        process.env.NEXT_PUBLIC_ROOT_DOMAIN || "zyenereviews.com",
        "/login"
    );
    return NextResponse.redirect(`${loginUrl}?message=${encodeURIComponent(params.loginMessage ?? "business_added")}`);
}
