/** Dispatches real-time review alerts via email, SMS, and in-app channels. */
import { isInQuietHours } from "@/lib/notifications/quiet-hours";
import { logger } from "@/lib/logger";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { userCanAccessBusiness } from "@/lib/db/supabase/verify-business-access";
import { sendSMS } from "@/services/twilio/send-sms";
import { sendEmail } from "@/services/resend/send-email";
import { reviewAlertEmail } from "@/services/resend/templates/review-alert-email";
import type {
    NotificationPreference,
    ReviewAlertPayload,
} from "@/types/notifications";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.zyenereviews.com";

/**
 * Synced reviews (Google, Yelp, Facebook) alert only when they need attention:
 * urgent per AI analysis, or 1-2 stars. Everything else is in the weekly summary.
 */
export function isAlertWorthyReview(rating: number | null | undefined, urgency: number | null | undefined): boolean {
    return (urgency ?? 0) >= 7 || (rating != null && rating <= 2);
}

/** How many alert emails were tried and how many the provider refused (or never got). */
export type ReviewAlertResult = { emailsAttempted: number; emailsFailed: number };

export async function sendReviewAlert(review: ReviewAlertPayload): Promise<ReviewAlertResult> {
    const result: ReviewAlertResult = { emailsAttempted: 0, emailsFailed: 0 };
    // Logic: Urgency >= 7 OR Rating <= 2 -> SMS + Email
    const urgency = review.urgency_score || 0;
    const rating = review.rating || 5;

    const admin = createAdminClient();

    // 1. Get Organization ID from Business
    const { data: business } = await admin
        .from("businesses")
        .select("organization_id, name, slug, timezone")
        .eq("id", review.business_id)
        .single();

    if (!business) {
        logger.error({ err: review.business_id }, "❌ Business not found for alert:");
        return result;
    }

    // 2. Get Users in Organization
    const { data: members, error: membersErr } = await admin
        .from("organization_members")
        .select(`
            user_id,
            role,
            users (
                email,
                full_name
            )
        `)
        .eq("organization_id", business.organization_id)
        .eq("status", "active");

    if (membersErr || !members || members.length === 0) {
        logger.error({ err: business.organization_id }, "❌ No active members found for organization:");
        return result;
    }

    // Organization membership alone does not grant access to every business.
    const scopedMembers = (await Promise.all(members.map(async member =>
        await userCanAccessBusiness(admin, member.user_id, review.business_id) ? member : null
    ))).filter(member => member !== null);
    if (scopedMembers.length === 0) return result;
    const userIds = scopedMembers.map(m => m.user_id);

    // 3. Get Notification Preferences for these users
    const { data: prefs, error: prefsErr } = await admin
        .from("notification_preferences")
        .select("*")
        .in("user_id", userIds)
        .eq("business_id", review.business_id);

    if (prefsErr) logger.error({ err: prefsErr }, "⚠️ Error fetching preferences:");

    // 4. Send Alerts
    // We iterate through members to ensure even those without a 'preference' record 
    // get a critical email if they are an owner/admin.
    await Promise.all(
        scopedMembers.map(async (member) => {
            const userEmail = (member.users as { email?: string } | null)?.email;
            if (!userEmail) return;

            const userPref = prefs?.find((p) => p.user_id === member.user_id);

            const emailEnabled = userPref ? userPref.email_enabled !== false : true;

            if (emailEnabled) {
                const emailHtml = reviewAlertEmail({
                    businessName: business.name,
                    rating: rating,
                    authorName: review.author_name || "a customer",
                    reviewText: review.text || "No content provided",
                    urgencyScore: urgency,
                    dashboardUrl: `${APP_URL}/dashboard`,
                    settingsUrl: `${APP_URL}/settings/notifications`,
                    customerEmail: review.customer_email || undefined,
                    customerPhone: review.customer_phone || undefined,
                });

                result.emailsAttempted++;
                const sent = await sendEmail({
                    to: userEmail,
                    subject: `New Review for ${business.name} (${rating}★)`,
                    html: emailHtml,
                    // A retried alert (see sendSyncedReviewAlert) is not re-sent to someone who got it.
                    idempotencyKey: `review-alert/${review.id}/${member.user_id}`,
                });
                if (sent.sent !== true) {
                    result.emailsFailed++;
                    logger.error({ err: sent.error, reviewId: review.id, userId: member.user_id }, "[Review alert] email not sent");
                }
            }

            const smsThreshold = userPref?.min_urgency_for_sms ?? 7;
            const meetsSmsUrgency = urgency >= smsThreshold || rating <= 2;
            if (meetsSmsUrgency && userPref?.sms_enabled && userPref.sms_phone_number) {
                const inQuietHours = isInQuietHours(new Date(), userPref.quiet_hours_start, userPref.quiet_hours_end, business.timezone);

                if (!inQuietHours) {
                    const snippet = review.text ? review.text.substring(0, 80) : "";
                    const author = review.author_name || "a customer";
                    const body = `⚠️ New ${rating}★ review for ${business.name}:\n"${snippet}..."\n - ${author}\nReply: ${APP_URL}/dashboard`;
                    await sendSMS(userPref.sms_phone_number, body);
                }
            }
        })
    );

    // alert_sent is claimed up front by sendSyncedReviewAlert; private feedback has no review row.
    return result;
}
