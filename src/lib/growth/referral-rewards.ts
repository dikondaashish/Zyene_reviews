import "server-only";
import { z } from "zod";
import { logger } from "@/lib/logger";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { stripe } from "@/services/stripe/client";
import { sendEmail } from "@/services/resend/send-email";
import { referralRewardEmailHtml } from "@/lib/email/transactional-email-styles";

const claimSchema = z.object({
    customerId: z.string().startsWith("cus_"), cents: z.number().int().positive().max(100000),
    referrerUserId: z.string().uuid(), claimToken: z.string().uuid(), idempotencyKey: z.string().min(1).max(255),
});

/** The configured credit per paying referral, in cents (0 turns rewards off). */
export function referralRewardCents(): number {
    return Number(process.env.REFERRAL_REWARD_CENTS ?? "2999");
}

/** "$29.99": the reward is a fixed account credit, not a month of the referrer's own plan. */
export function referralRewardLabel(cents = referralRewardCents()): string {
    return `$${(cents / 100).toFixed(2)}`;
}

/** System-only paid-conversion workflow. SQL verifies the stored referral/owner relationship. */
export async function processReferralConversionReward(refereeOrganizationId: string): Promise<void> {
    const rewardCents = referralRewardCents();
    if (rewardCents === 0) return;
    if (!Number.isSafeInteger(rewardCents) || rewardCents < 1 || rewardCents > 100000) {
        throw new Error("Invalid referral reward amount");
    }
    const admin = createAdminClient();
    const { data, error } = await admin.rpc("claim_referral_conversion_reward" as never, {
        p_referee_id: refereeOrganizationId, p_reward_cents: rewardCents,
    } as never);
    if (error) throw error;
    if (data === null) return;
    const claim = claimSchema.parse(data);

    // Retry the exact frozen payload/key, even if configuration changes. The SQL
    // claim refuses ambiguous retries after Stripe's safe idempotency window.
    await stripe.customers.createBalanceTransaction(claim.customerId, {
        amount: -claim.cents, currency: "usd", description: `Referral reward - ${referralRewardLabel(claim.cents)} credit`,
    }, { idempotencyKey: claim.idempotencyKey });
    const finished = await admin.rpc("finish_referral_conversion_reward" as never, {
        p_referee_id: refereeOrganizationId, p_claim_token: claim.claimToken,
    } as never);
    if (finished.error) throw finished.error;
    if (finished.data !== true) throw new Error("Referral reward claim lost");

    // Notification failure is non-financial; the confirmed credit stays complete.
    try {
        const { data: referrerUser, error: userError } = await admin.from("users")
            .select("email, full_name").eq("id", claim.referrerUserId).maybeSingle();
        if (userError) throw userError;
        if (referrerUser?.email) {
            await sendEmail({ stream: "marketing", to: referrerUser.email, subject: `You earned a ${referralRewardLabel(claim.cents)} referral credit`,
                html: referralRewardEmailHtml(referrerUser.full_name || "there", referralRewardLabel(claim.cents)),
                idempotencyKey: `${claim.idempotencyKey}:email` });
        }
    } catch (error) {
        logger.error({ err: error }, "[referral] reward notification failed");
    }
}

/**
 * A referee who paid before the referrer had a Stripe customer got no reward (nothing to
 * credit). Once the referrer subscribes, pay those: only for referees with a real paid invoice.
 */
export async function processPendingRewardsForReferrerOrg(referrerOrganizationId: string): Promise<void> {
    const admin = createAdminClient();
    const { data: owners } = await admin.from("organization_members").select("user_id")
        .eq("organization_id", referrerOrganizationId).in("role", ["owner", "ORG_OWNER"]).eq("status", "active");
    const ownerIds = (owners ?? []).map((o) => o.user_id as string);
    if (!ownerIds.length) return;
    const { data: pending } = await admin.from("referral_conversions").select("referee_organization_id")
        .in("referrer_user_id", ownerIds).eq("status", "pending").is("reward_started_at", null).limit(50);
    for (const row of pending ?? []) {
        const refereeId = row.referee_organization_id as string | null;
        if (!refereeId || refereeId === referrerOrganizationId) continue;
        try {
            const { data: referee } = await admin.from("organizations").select("stripe_customer_id").eq("id", refereeId).maybeSingle();
            if (!referee?.stripe_customer_id) continue;
            const invoices = await stripe.invoices.list({ customer: referee.stripe_customer_id, status: "paid", limit: 10 });
            if (!invoices.data.some((inv) => inv.amount_paid > 0)) continue;
            await processReferralConversionReward(refereeId);
        } catch (error) {
            logger.error({ err: error, refereeId }, "[referral] pending reward retry failed");
        }
    }
}
