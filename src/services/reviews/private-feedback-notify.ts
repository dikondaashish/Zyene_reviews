import { logger } from "@/lib/logger";
import { contactReceiptRateLimit } from "@/lib/auth/rate-limit";
import { sendReviewAlert } from "@/lib/notifications/review-alert";
import { sendReviewRequestEmail } from "@/services/resend/send-review-request-email";
import { recoveryEmailPlainText, recoveryEmailTemplate } from "@/services/resend/templates/recovery-email";
import { EMAIL_RE } from "./private-feedback-schema";

export type PrivateFeedbackNotice = {
    feedbackId: string;
    businessId: string;
    rating: number;
    content: string | null | undefined;
    customerEmail: string | null;
    customerPhone: string | null;
    selectedStaff: string[];
    business: { name?: string; email?: string; senderName?: string; customerName?: string | null };
};

/** Owner alert plus the "we're sorry" email to the customer. Run after the response (see after()). */
export async function notifyPrivateFeedback(n: PrivateFeedbackNotice): Promise<void> {
    const staffSuffix = n.selectedStaff.length > 0 ? ` (Served by: ${n.selectedStaff.join(", ")})` : "";
    const phoneSuffix = n.customerPhone ? ` Phone: ${n.customerPhone}` : "";
    try {
        await sendReviewAlert({
            id: n.feedbackId,
            business_id: n.businessId,
            rating: n.rating,
            author_name: n.customerEmail || n.customerPhone || "Anonymous Customer",
            text: `[PRIVATE FEEDBACK] ${n.content || "No details provided."}${staffSuffix}${phoneSuffix}`,
            urgency_score: n.rating <= 2 ? 8 : 4,
            customer_email: n.customerEmail,
            customer_phone: n.customerPhone,
        });
    } catch (err) {
        logger.error({ err }, "Failed to send private feedback alert:");
    }

    const businessName = n.business.name;
    if (!n.customerEmail || !businessName) return;
    // The address is typed by whoever fills the form: at most one recovery email per address per day,
    // so the form cannot be used to send mail as the business to someone else repeatedly.
    try {
        const { success } = await contactReceiptRateLimit.limit(`private-feedback:${n.customerEmail.toLowerCase()}`);
        if (!success) return;
    } catch (err) {
        logger.error({ err }, "[private-feedback] recipient limit unavailable; recovery email skipped");
        return;
    }
    const letter = { businessName, customerName: n.business.customerName || undefined, senderName: n.business.senderName };
    const businessEmail = n.business.email;
    try {
        // Sent as the business (CollectRatings sender) so the customer's reply reaches the business.
        await sendReviewRequestEmail({
            to: n.customerEmail,
            subject: `We're sorry about your experience at ${businessName.replace(/[\r\n]/g, " ")}`,
            html: recoveryEmailTemplate(letter),
            text: recoveryEmailPlainText(letter),
            replyTo: businessEmail && EMAIL_RE.test(businessEmail) ? businessEmail : null,
            fallbackBusinessName: businessName,
            fallbackSenderName: n.business.senderName,
            idempotencyKey: `private-feedback/${n.feedbackId}`,
        });
    } catch (err) {
        logger.error({ err }, "Failed to send automated recovery email:");
    }
}
