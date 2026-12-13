/**
 * Where a brand-new user goes once onboarding finishes, when they arrived to do something
 * specific (today: connect Clover from the App Market). Signup and onboarding take several
 * pages and possibly an email link, so the intent lives in a short-lived cookie shared by the
 * auth and app hosts instead of a query parameter that each step would have to carry.
 */
import { cookies } from "next/headers";
import { safeNextPath } from "@/lib/routing/safe-next-path";

export const AFTER_ONBOARDING_COOKIE = "zr_after_onboarding";
const MAX_AGE_S = 60 * 60 * 24;

/** Only these paths may be resumed after onboarding. */
const ALLOWED_PREFIXES = ["/api/integrations/clover/connect"];

/** `.example.com` so the auth and app hosts share the cookie; host-only on localhost. */
export function sharedRootCookieDomain(): string | undefined {
    const root = (process.env.NEXT_PUBLIC_ROOT_DOMAIN || "localhost:3000")
        .replace(/^https?:\/\//, "").split(":")[0].replace(/^(?:www\.|app\.|auth\.)/, "");
    return root === "localhost" || root === "127.0.0.1" ? undefined : `.${root}`;
}

export function afterOnboardingCookieOptions(maxAge = MAX_AGE_S) {
    return {
        domain: sharedRootCookieDomain(),
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax" as const,
        path: "/",
        maxAge,
    };
}

/** The path to resume, or null when the value is missing or not on the allow-list. */
export function afterOnboardingTarget(raw: string | null | undefined): string | null {
    const path = safeNextPath(raw ?? null, "");
    if (!path) return null;
    const pathname = path.split("?")[0];
    return ALLOWED_PREFIXES.some((prefix) => pathname === prefix) ? path : null;
}

/** Reads and clears the intent (server actions only). Never throws. */
export async function consumeAfterOnboardingTarget(): Promise<string | null> {
    try {
        const jar = await cookies();
        const target = afterOnboardingTarget(jar.get(AFTER_ONBOARDING_COOKIE)?.value);
        if (jar.has(AFTER_ONBOARDING_COOKIE)) {
            jar.set(AFTER_ONBOARDING_COOKIE, "", afterOnboardingCookieOptions(0));
        }
        return target;
    } catch {
        return null;
    }
}
