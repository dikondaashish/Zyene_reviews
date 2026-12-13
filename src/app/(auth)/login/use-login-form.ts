"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { createClient } from "@/lib/db/supabase/client";
import { getAppSiteOrigin } from "@/lib/routing/platform-routes";
import { safeNextPath } from "@/lib/routing/safe-next-path";
import { loginNotice } from "@/lib/auth/login-notice";

export function useLoginForm() {
    const searchParams = useSearchParams();
    const error = searchParams.get("error");
    const inviteToken = searchParams.get("invite");
    const nextPath = safeNextPath(searchParams.get("next"));
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);
    const supabase = createClient();

    const message = searchParams.get("message");
    useEffect(() => {
        const notice = loginNotice(error, message);
        if (notice) toast[notice.tone](notice.title, { description: notice.description });
    }, [error, message]);

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (isLoading) return;
        setFormError(null);
        setIsLoading(true);

        try {
            const formData = new FormData(event.currentTarget);
            const email = formData.get("email") as string;
            const password = formData.get("password") as string;
            const { error: signInError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (signInError) {
                setFormError("We couldn’t log you in. Check your email and password, then try again.");
            } else {
                if (inviteToken) {
                    const acceptRes = await fetch("/api/team/accept-invite", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ token: inviteToken }),
                    });
                    if (!acceptRes.ok) {
                        const payload = (await acceptRes.json().catch(() => ({}))) as { error?: string };
                        toast.error("Invite acceptance failed", {
                            description: payload?.error || "Please ask for a new invite.",
                        });
                    }
                }
                const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "localhost:3000";
                window.location.href = `${getAppSiteOrigin(rootDomain, process.env.NEXT_PUBLIC_APP_URL)}${nextPath}`;
            }
        } catch {
            setFormError("We couldn’t connect. Check your connection and try again.");
        }
        setIsLoading(false);
    }

    return {
        formError,
        isLoading,
        showPassword,
        setShowPassword,
        inviteToken,
        nextPath,
        onSubmit,
    };
}
