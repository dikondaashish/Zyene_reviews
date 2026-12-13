import { logger } from "@/lib/logger";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkBotId } from "botid/server";
import { formBotSignalFields, formBotVerdict } from "@/lib/security/form-bot-signals";
import { captureMarketingLead } from "@/lib/enterprise/capture-marketing-lead";
import { ENTERPRISE_SALES_EMAIL } from "@/lib/enterprise/enterprise-data";
import { clientIpFrom, contactReceiptRateLimit, publicFormRateLimit } from "@/lib/auth/rate-limit";
import { formNotificationEmail, formReceiptEmail } from "@/services/resend/templates/form-emails";
import { sendEmail } from "@/services/resend/send-email";

const demoRequestSchema = z.object({
    email: z.string().trim().email("Work email is required").max(320),
    name: z.string().trim().max(200).optional(),
    company: z.string().trim().max(200).optional(),
    locations: z.string().trim().max(100).optional(),
    message: z.string().trim().max(5000).optional(),
    ...formBotSignalFields,
});

export async function POST(request: Request) {
    // Same bot checks as the contact form: BotID, then honeypot and timing before any send.
    if ((await checkBotId()).isBot) {
        return NextResponse.json({ error: "Unable to submit right now." }, { status: 403 });
    }
    // Unauthenticated, sends mail to our sales inbox AND to the caller-supplied
    // address. Fails closed so a limiter outage cannot reopen the relay.
    try {
        const { success } = await publicFormRateLimit.limit(clientIpFrom(request));
        if (!success) {
            return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
        }
    } catch (err) {
        logger.error({ err }, "[demo-request] rate limit check failed");
        return NextResponse.json({ error: "Unable to submit right now." }, { status: 503 });
    }

    let raw: unknown;
    try {
        raw = await request.json();
    } catch {
        return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const parsed = demoRequestSchema.safeParse(raw);
    if (!parsed.success) {
        return NextResponse.json(
            { error: parsed.error.issues[0]?.message ?? "Invalid submission" },
            { status: 400 }
        );
    }

    const verdict = formBotVerdict(parsed.data);
    if (verdict === "no_timing") {
        return NextResponse.json({ error: "Please refresh the page and try again." }, { status: 400 });
    }
    // Look successful so the bot moves on instead of adapting.
    if (verdict !== "human") return NextResponse.json({ ok: true });

    const email = parsed.data.email;
    const name = parsed.data.name || "Unknown";
    const company = parsed.data.company || " - ";
    const locations = parsed.data.locations || " - ";
    const message = parsed.data.message || " - ";

    const lead = await captureMarketingLead({
        email,
        source: "demo_request",
        metadata: { company, locations },
    });
    if (!lead.ok) {
        return NextResponse.json({ error: lead.error }, { status: 400 });
    }

    const salesInbox = process.env.DEMO_INBOUND_EMAIL?.trim() || ENTERPRISE_SALES_EMAIL;

    try {
        await sendEmail({
            stream: "forms",
            to: salesInbox,
            subject: `[Demo request] ${company} - ${name}`,
            html: formNotificationEmail("Demo / enterprise inquiry", { Name: name, Email: email, Company: company, Locations: locations }, message, "Submitted via zyenereviews.com/demo"),
            replyTo: email,
        });
        // The address is typed by the caller: at most one receipt per address per day.
        const receiptAllowed = await contactReceiptRateLimit.limit(`demo:${email.toLowerCase()}`)
            .then((r) => r.success).catch(() => false);
        if (receiptAllowed) await sendEmail({
            stream: "forms",
            to: email,
            subject: "We received your demo request - Zyene Reviews",
            html: formReceiptEmail("demo", parsed.data.name || "there"),
        });
    } catch (err) {
        logger.error({ err: err }, "[demo-request] email failed:");
    }

    return NextResponse.json({ ok: true });
}
