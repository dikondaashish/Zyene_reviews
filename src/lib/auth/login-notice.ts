/** What the login page says when a sign-in or setup flow sends the user back with a code. */
export type LoginNotice = { tone: "error" | "success"; title: string; description: string };

const ERRORS: Record<string, LoginNotice> = {
    account_not_created: {
        tone: "error", title: "Account Not Created",
        description: "You must connect a Google Business Profile to create an account.",
    },
    auth_callback_failed: {
        tone: "error", title: "Sign-in didn't finish",
        description: "The sign-in link expired or was opened in another browser. Sign in again.",
    },
    setup_failed: {
        tone: "error", title: "We couldn't finish setting up your account",
        description: "Sign in again and we'll pick up where we left off. If it keeps happening, contact support.",
    },
};

const MESSAGES: Record<string, LoginNotice> = {
    business_added: {
        tone: "success", title: "Business added",
        description: "Sign in again to manage your new business.",
    },
    business_add_failed: {
        tone: "error", title: "The business wasn't added",
        description: "Something went wrong creating it. Sign in and try adding it again.",
    },
    business_limit: {
        tone: "error", title: "Location limit reached",
        description: "Your plan has no room for another location. Sign in to upgrade in Billing.",
    },
};

export function loginNotice(error: string | null, message: string | null): LoginNotice | null {
    return (error && ERRORS[error]) || (message && MESSAGES[message]) || null;
}
