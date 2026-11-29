"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/db/supabase/client";

/** Shown instead of redirecting when the signed-in account could not accept the invite. */
export type InviteConflict = { signedInEmail: string | null; reason: string };

export function useSignupSession(inviteToken: string | null) {
    const [checkingExistingSession, setCheckingExistingSession] = useState(true);
    const [inviteConflict, setInviteConflict] = useState<InviteConflict | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function handleExistingSession() {
            const supabase = createClient();
            const { data } = await supabase.auth.getUser();
            const user = data.user;

            if (!user) {
                if (!cancelled) setCheckingExistingSession(false);
                return;
            }

            if (inviteToken) {
                // Usually signed in as a different account than the invite: say so and offer to
                // sign out, instead of a toast that vanishes with the redirect to the dashboard.
                let reason: string | null = null;
                try {
                    const acceptRes = await fetch("/api/team/accept-invite", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ token: inviteToken }),
                    });
                    if (!acceptRes.ok) {
                        const payload = (await acceptRes.json().catch(() => ({}))) as { error?: string };
                        reason = payload?.error || "This invite couldn't be accepted with this account.";
                    }
                } catch {
                    reason = "We couldn't accept the invite. Check your connection and try again.";
                }
                if (reason) {
                    if (!cancelled) {
                        setInviteConflict({ signedInEmail: user.email ?? null, reason });
                        setCheckingExistingSession(false);
                    }
                    return;
                }
            }

            const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "localhost:3000";
            const protocol = rootDomain.includes("localhost") ? "http" : "https";
            window.location.href = `${protocol}://app.${rootDomain}/dashboard`;
        }

        void handleExistingSession();
        return () => {
            cancelled = true;
        };
    }, [inviteToken]);

    async function signOutForInvite() {
        await createClient().auth.signOut();
        setInviteConflict(null);
    }

    return { checkingExistingSession, inviteConflict, signOutForInvite };
}
