import { logger } from "@/lib/logger";
import { createClient } from "@/lib/db/supabase/server";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { apiOk, apiError } from "@/app/api/_shared/responses";
import { getActiveBusinessId } from "@/lib/auth/business-context";
import { canInviterAssignInviteRole, canManageBusinessTeam } from "@/lib/team/business-team";
import {
    defaultInviteExpiresAtIso,
    deliverTeamInviteEmail,
} from "@/lib/team/deliver-team-invite-email";
import { z } from "zod";
import { writeInviteResentEvent } from "./resend-invite-events";
import { assertTeamInviteSeatAvailable } from "./invite-seat-checks";

const idSchema = z.string().uuid();

interface MembershipWithUser {
    users: { full_name: string | null } | null;
}

export async function handleResendTeamInvite(invitationId: string) {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) return apiError("Unauthorized", { status: 401 });

    const idParsed = idSchema.safeParse(invitationId);
    if (!idParsed.success) {
        return apiError("Invalid invitation id", { status: 400 });
    }

    const { businessId, business, organization } = await getActiveBusinessId();
    if (!businessId || !business) {
        return apiError("No active business selected", { status: 400 });
    }

    const { data: membership, error: membError } = await supabase
        .from("business_members")
        .select("role, business_id, users(full_name)")
        .eq("user_id", user.id)
        .eq("business_id", businessId)
        .eq("status", "active")
        .single();

    if (membError || !membership || !canManageBusinessTeam(membership.role)) {
        return apiError("Forbidden", { status: 403 });
    }

    const membershipTyped = membership as unknown as MembershipWithUser;

    const { data: row, error: invErr } = await supabase
        .from("invitations")
        .select("id, email, token, business_id, organization_id, role, accepted_at, expires_at")
        .eq("id", idParsed.data)
        .eq("business_id", businessId)
        .is("accepted_at", null)
        .maybeSingle();

    if (invErr || !row?.email || !row.token) {
        return apiError("Invitation not found or already accepted", { status: 404 });
    }
    if (row.organization_id !== business.organization_id ||
        !canInviterAssignInviteRole(membership.role, row.role)) {
        return apiError("Forbidden", { status: 403 });
    }

    // An expired invite gave up its seat; renewing it takes one again.
    if (row.expires_at && Date.parse(row.expires_at) <= Date.now()) {
        const seatError = await assertTeamInviteSeatAvailable(supabase, {
            businessId, email: row.email.trim().toLowerCase(), organizationId: row.organization_id, plan: null, planStatus: null,
        });
        if (seatError) return seatError;
    }

    const admin = createAdminClient();
    const { error: renewErr } = await admin
        .from("invitations")
        .update({ expires_at: defaultInviteExpiresAtIso() })
        .eq("id", row.id)
        .eq("business_id", businessId);

    if (renewErr) {
        logger.error({ err: renewErr }, "[team/invites/resend] Failed to extend invite expiry:");
        return apiError("Could not update invitation", { status: 500 });
    }

    const inviterName = membershipTyped.users?.full_name || "A team member";
    const orgName = business.name || organization?.name || "Zyene Reviews";
    const orgId =
        (typeof organization?.id === "string" && organization.id) ||
        (typeof business.organization_id === "string" && business.organization_id) ||
        "";

    const { sendResult, inviteLink } = await deliverTeamInviteEmail({
        to: row.email,
        inviteToken: row.token,
        inviterName,
        orgName,
    });

    const payloadBase = {
        invitation_id: row.id,
        invite_link: inviteLink,
        invited_email: row.email,
    };

    if (!sendResult.sent) {
        logger.error({ err: sendResult.error }, "[team/invites/resend] Email delivery failed:");
        if (orgId) {
            await writeInviteResentEvent(supabase, {
                orgId,
                businessId,
                userId: user.id,
                invitationId: row.id,
                invitedEmail: row.email,
                emailDelivered: false,
                actorName: inviterName,
            });
        }
        return apiOk({
            ...payloadBase,
            email_delivered: false as const,
            email_delivery_error: sendResult.error ?? "Email could not be sent",
        });
    }

    if (orgId) {
        await writeInviteResentEvent(supabase, {
            orgId,
            businessId,
            userId: user.id,
            invitationId: row.id,
            invitedEmail: row.email,
            emailDelivered: true,
            actorName: inviterName,
        });
    }

    return apiOk({
        ...payloadBase,
        email_delivered: true as const,
        resend_email_id: sendResult.id,
    });
}
