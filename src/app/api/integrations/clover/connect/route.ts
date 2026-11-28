import { NextResponse } from "next/server";
import { getAuthSiteOrigin } from "@/lib/routing/platform-routes";
import { z } from "zod";
import { createClient } from "@/lib/db/supabase/server";
import { canManageBusinessIntegration } from "@/lib/auth/manage-business-integration";
import { getActiveBusinessId } from "@/lib/auth/business-context";
import { buildCloverAuthorizeUrl } from "@/services/clover/oauth";
import { isCloverConfigured, getCloverAppSecret } from "@/services/clover/config";
import { cloverLoginRedirectPath } from "@/services/clover/launch";
import { AFTER_ONBOARDING_COOKIE, afterOnboardingCookieOptions } from "@/lib/auth/after-onboarding-intent";
import {
    createPosOAuthState, POS_OAUTH_STATE_MAX_AGE_S, posOAuthCookieOptions, posOAuthStateCookieName,
} from "@/lib/auth/pos-oauth-state";

/**
 * GET /api/integrations/clover/connect?businessId=
 * Starts Clover OAuth (sandbox or production per CLOVER_ENV).
 * businessId is optional: App Market launches land here without one and use
 * the signed-in user's active business.
 */
export async function GET(request: Request) {
    if (!isCloverConfigured()) {
        return NextResponse.json(
            { error: "Clover is not configured. Set CLOVER_APP_ID and CLOVER_APP_SECRET." },
            { status: 503 },
        );
    }

    const rawBusinessId = new URL(request.url).searchParams.get("businessId");
    const parsed = rawBusinessId ? z.uuid().safeParse(rawBusinessId) : null;
    if (parsed && !parsed.success) {
        return NextResponse.json({ error: "Invalid businessId" }, { status: 400 });
    }
    const requestedBusinessId = parsed?.data ?? null;

    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
        // Straight to the sign-in page on the auth site: a relative /login on the app host was
        // wrapped by the proxy into a second login (sign in, then see the login form again).
        // A new merchant signs up first: the cookie brings them back here once onboarding ends.
        const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || new URL(request.url).host;
        const loginPath = cloverLoginRedirectPath(requestedBusinessId);
        const signedOut = NextResponse.redirect(new URL(loginPath, getAuthSiteOrigin(rootDomain)));
        const resume = new URLSearchParams(loginPath.split("?")[1]).get("next") ?? "";
        signedOut.cookies.set(AFTER_ONBOARDING_COOKIE, resume, afterOnboardingCookieOptions());
        return signedOut;
    }

    let businessId = requestedBusinessId;
    if (!businessId) {
        try {
            businessId = (await getActiveBusinessId()).businessId;
        } catch {
            businessId = null;
        }
    }
    if (!businessId) {
        return NextResponse.redirect(new URL("/onboarding", request.url));
    }

    const allowed = await canManageBusinessIntegration(supabase, user.id, businessId);
    if (!allowed) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Bind this attempt to the signed-in user and business; the callback must present the cookie.
    const state = createPosOAuthState("clover", user.id, businessId, getCloverAppSecret() ?? "");
    const response = NextResponse.redirect(buildCloverAuthorizeUrl(state.nonce));
    response.cookies.set(posOAuthStateCookieName("clover"), state.cookieValue,
        posOAuthCookieOptions("clover", POS_OAUTH_STATE_MAX_AGE_S));
    response.cookies.set(AFTER_ONBOARDING_COOKIE, "", afterOnboardingCookieOptions(0));
    return response;
}
