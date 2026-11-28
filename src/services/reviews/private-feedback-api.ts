import { logger } from "@/lib/logger";
import { after, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { clientIpFrom, publicFormRateLimit } from "@/lib/auth/rate-limit";
import { categorizePrivateFeedback } from "@/domains/ai/services/ai-analysis-service";
import { notifyPrivateFeedback } from "./private-feedback-notify";
import { planAllowsAiReviewFeatures } from "@/services/stripe/plans";
import { verifyReviewTracking } from "@/lib/review-requests/tracking-token";
import {
    EMAIL_RE,
    isValidPhoneDigits,
    normalizeContactMode,
    privateFeedbackSchema,
} from "./private-feedback-schema";

export async function handlePrivateFeedbackPost(request: Request) {
    // Public and unauthenticated: anyone with a capture link can POST here, and
    // each accepted submission writes a row and can fan out to an alert plus a
    // recovery email. Keyed per IP, ahead of any parsing or DB work.
    try {
        const { success } = await publicFormRateLimit.limit(clientIpFrom(request));
        if (!success) {
            return NextResponse.json(
                { error: "Too many submissions. Please try again in a few minutes." },
                { status: 429 }
            );
        }
    } catch (err) {
        logger.error({ err }, "[private-feedback] rate limit check failed");
        return NextResponse.json({ error: "Unable to submit right now." }, { status: 503 });
    }

    try {
        const body = await request.json();
        const parsed = privateFeedbackSchema.safeParse(body);
        if (!parsed.success) {
            return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
        }
        const {
            review_request_id,
            business_id,
            token,
            rating,
            content,
            customer_email: rawEmail,
            customer_phone: rawPhone,
            selected_staff = [],
        } = parsed.data;

        if (!verifyReviewTracking(review_request_id, business_id, token)) {
            return NextResponse.json({ error: "Invalid review link" }, { status: 403 });
        }

        const supabase = createAdminClient();

        const { data: reviewRequest, error: requestErr } = await supabase
            .from("review_requests")
            .select("id, business_id, customer_name, businesses(name, email, sender_name)")
            .eq("id", review_request_id)
            .eq("business_id", business_id)
            .maybeSingle();

        if (requestErr || !reviewRequest) {
            return NextResponse.json({ error: "Invalid review request" }, { status: 404 });
        }
        // One piece of feedback per review link: a replay must not re-alert the team or re-send email.
        const { data: earlier } = await supabase.from("private_feedback").select("id")
            .eq("review_request_id", review_request_id).limit(1).maybeSingle();
        if (earlier) return NextResponse.json({ success: true, feedback: earlier, duplicate: true });
        const businessData = reviewRequest.businesses as { name?: string; email?: string | null; sender_name?: string | null } | null;
        const businessName = businessData?.name;
        const businessEmail = businessData?.email?.trim();
        const senderName = businessData?.sender_name?.trim() || undefined;
        const customerName = reviewRequest.customer_name;

        const { data: bizPlanRow } = await supabase
            .from("businesses")
            .select("organizations!inner(plan, plan_status)")
            .eq("id", business_id)
            .maybeSingle();
        const org = (bizPlanRow as { organizations?: { plan?: string | null; plan_status?: string | null } })?.organizations ?? null;
        const canUseAiFeedbackCategorization = planAllowsAiReviewFeatures(
            org?.plan ?? null,
            org?.plan_status ?? null
        );

        const { data: bizSettings, error: bizSettingsErr } = await supabase
            .from("businesses")
            .select("private_feedback_email_mode, private_feedback_phone_mode")
            .eq("id", business_id)
            .neq("status", "archived")
            .maybeSingle();

        if (bizSettingsErr || !bizSettings) {
            return NextResponse.json({ error: "Business not found" }, { status: 404 });
        }

        const emailMode = normalizeContactMode(bizSettings.private_feedback_email_mode, "optional");
        const phoneMode = normalizeContactMode(bizSettings.private_feedback_phone_mode, "hidden");

        let customer_email = rawEmail?.trim() || null;
        let customer_phone = rawPhone?.trim() || null;

        if (emailMode === "hidden") customer_email = null;
        if (phoneMode === "hidden") customer_phone = null;

        if (emailMode === "required" && !customer_email) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 });
        }
        if (phoneMode === "required" && !customer_phone) {
            return NextResponse.json({ error: "Phone number is required" }, { status: 400 });
        }
        if (customer_email && !EMAIL_RE.test(customer_email)) {
            return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
        }
        if (customer_phone && !isValidPhoneDigits(customer_phone)) {
            return NextResponse.json({ error: "Invalid phone number" }, { status: 400 });
        }

        let category = "Other";
        if (canUseAiFeedbackCategorization) {
            category = await categorizePrivateFeedback(content, business_id);
        }

        const { data: feedback, error } = await supabase
            .from("private_feedback")
            .insert({
                business_id,
                review_request_id,
                rating,
                content,
                customer_email: customer_email || null,
                customer_phone: customer_phone || null,
                selected_staff: selected_staff || [],
                category,
                status: "open",
                created_at: new Date().toISOString(),
            })
            .select()
            .single();
        if (error) {
            logger.error({ err: error }, "Failed to insert private feedback:");
            throw error;
        }

        // After the response, but kept alive until done (a bare promise can be frozen with the function).
        after(() => notifyPrivateFeedback({
            feedbackId: feedback.id, businessId: business_id, rating, content,
            customerEmail: customer_email, customerPhone: customer_phone, selectedStaff: selected_staff || [],
            business: { name: businessName, email: businessEmail, senderName, customerName },
        }));

        return NextResponse.json({ success: true, feedback });
    } catch (error: unknown) {
        logger.error({ err: error }, "Private Feedback API Error:");
        return NextResponse.json({ error: "Failed to submit feedback" }, { status: 500 });
    }
}
