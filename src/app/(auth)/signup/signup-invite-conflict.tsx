"use client";

import { useState } from "react";
import { AuthError, AuthHeading } from "@/components/auth/auth-form-ui";
import type { InviteConflict } from "@/app/(auth)/signup/use-signup-session";

/** The invite link was opened while signed in to an account that can't accept it. */
export function SignupInviteConflict({ conflict, onSignOut }: { conflict: InviteConflict; onSignOut: () => Promise<void> }) {
    const [signingOut, setSigningOut] = useState(false);
    return (
        <div className="auth-form-stack">
            <AuthHeading title="This invite is for another account">
                {conflict.signedInEmail
                    ? <>You&apos;re signed in as <span className="auth-status-email">{conflict.signedInEmail}</span>. </>
                    : null}
                Sign out, then sign up or log in with the email the invite was sent to.
            </AuthHeading>
            <AuthError message={conflict.reason} />
            <button type="button" className="auth-submit" disabled={signingOut}
                onClick={() => { setSigningOut(true); void onSignOut().finally(() => setSigningOut(false)); }}>
                {signingOut ? "Signing out…" : "Sign out and continue"}
            </button>
        </div>
    );
}
