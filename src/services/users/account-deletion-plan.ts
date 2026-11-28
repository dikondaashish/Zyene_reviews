import type { SupabaseClient } from "@supabase/supabase-js";

import { logger } from "@/lib/logger";
import { ApiRouteError } from "@/app/api/_shared/errors";
import { stripe } from "@/services/stripe/client";
import { isStripeResourceMissing } from "@/services/stripe/subscription-status";

type MemberRow = { organization_id: string; user_id: string; role: string; role_label: string | null; status: string | null };

const OWNER_ROLES = new Set(["owner", "ORG_OWNER"]);

/** What deleting this account does to each organization it belongs to. */
export type OrgDeletionStep =
    /** Nobody else uses it: cancel billing and delete the organization with its data. */
    | { kind: "close"; organizationId: string }
    /** Teammates (and another owner) remain: just remove this user's memberships. */
    | { kind: "leave"; organizationId: string };

/** Teammates count; the auto-provisioned developer seat and inactive rows do not. */
function isRealActiveTeammate(row: MemberRow, userId: string): boolean {
    return row.user_id !== userId && row.role_label !== "developer" && (row.status ?? "active") === "active";
}

/**
 * Decides, before anything is changed, what happens to every organization. A sole owner whose
 * organization still has teammates is refused: deleting would leave a paid subscription and the
 * team's data with nobody able to manage billing.
 */
export async function planAccountDeletion(admin: SupabaseClient, userId: string): Promise<OrgDeletionStep[]> {
    const { data: mine, error } = await admin
        .from("organization_members").select("organization_id").eq("user_id", userId);
    if (error) throw new ApiRouteError("Failed to load memberships", { status: 500, code: "MEMBERSHIP_LOAD_FAILED" });
    const orgIds = [...new Set((mine ?? []).map((m) => m.organization_id as string))];
    if (orgIds.length === 0) return [];

    const { data: rows, error: rowsError } = await admin
        .from("organization_members")
        .select("organization_id, user_id, role, role_label, status")
        .in("organization_id", orgIds);
    if (rowsError) throw new ApiRouteError("Failed to verify organization membership", { status: 500, code: "MEMBER_COUNT_FAILED" });

    return orgIds.map((organizationId) => {
        const members = ((rows ?? []) as MemberRow[]).filter((r) => r.organization_id === organizationId);
        const me = members.find((r) => r.user_id === userId);
        const teammates = members.filter((r) => isRealActiveTeammate(r, userId));
        if (teammates.length === 0) return { kind: "close", organizationId };
        const iAmOwner = me ? OWNER_ROLES.has(me.role) : false;
        if (iAmOwner && !teammates.some((r) => OWNER_ROLES.has(r.role))) {
            throw new ApiRouteError(
                "Your organization still has teammates. Make one of them an owner, or remove them, before deleting your account.",
                { status: 409, code: "SOLE_OWNER_WITH_TEAM" },
            );
        }
        return { kind: "leave", organizationId };
    });
}

/** Cancels billing first (stopping on failure, before any data is deleted), then applies each step. */
export async function applyAccountDeletion(admin: SupabaseClient, userId: string, steps: OrgDeletionStep[]): Promise<void> {
    const closing = steps.filter((s) => s.kind === "close").map((s) => s.organizationId);
    if (closing.length > 0) {
        const { data: orgs, error } = await admin
            .from("organizations").select("id, stripe_subscription_id").in("id", closing);
        if (error) throw new ApiRouteError("Failed to load organization", { status: 500, code: "ORG_LOAD_FAILED" });
        for (const org of orgs ?? []) {
            const subId = typeof org.stripe_subscription_id === "string" ? org.stripe_subscription_id.trim() : "";
            if (!subId || !process.env.STRIPE_SECRET_KEY) continue;
            try {
                await stripe.subscriptions.cancel(subId);
            } catch (e) {
                if (isStripeResourceMissing(e)) continue;
                logger.error({ err: e, organizationId: org.id }, "[DELETE /api/users/me] Stripe subscription cancel failed");
                throw new ApiRouteError("We couldn't cancel your subscription. Nothing was deleted; please try again.", {
                    status: 502, code: "SUBSCRIPTION_CANCEL_FAILED",
                });
            }
        }
    }

    for (const step of steps) {
        if (step.kind === "close") {
            const { error } = await admin.from("organizations").delete().eq("id", step.organizationId);
            if (error) throw new ApiRouteError("Failed to delete organization data", { status: 500, code: "ORG_DELETE_FAILED" });
            continue;
        }
        // Removed with the service role, so membership guards allow it (an auth-user cascade would not).
        const { data: businesses } = await admin.from("businesses").select("id").eq("organization_id", step.organizationId);
        const businessIds = (businesses ?? []).map((b) => b.id as string);
        if (businessIds.length > 0) {
            const { error } = await admin.from("business_members").delete().eq("user_id", userId).in("business_id", businessIds);
            if (error) throw new ApiRouteError("Failed to leave organization", { status: 500, code: "LEAVE_FAILED" });
        }
        const { error } = await admin.from("organization_members").delete()
            .eq("user_id", userId).eq("organization_id", step.organizationId);
        if (error) throw new ApiRouteError("Failed to leave organization", { status: 500, code: "LEAVE_FAILED" });
    }
}
