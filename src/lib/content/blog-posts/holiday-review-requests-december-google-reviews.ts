import type { BlogPostSource } from "@/lib/content/blog-types";
import { SIGNUP_URL } from "@/config/env";

export const holidayReviewRequestsDecemberGoogleReviewsPost: BlogPostSource = {
    slug: "holiday-review-requests-december-google-reviews",
    title: "Holiday Review Requests: Turn December Buyers Into Reviews",
    excerpt:
        "How local businesses turn December holiday rush customers into compliant Google reviews using post-visit SMS, email, QR codes, and Zyene Reviews automation.",
    pillar: "google-reviews",
    pillarLabel: "Google Reviews",
    publishedAt: "2026-12-05",
    dateModified: "2026-12-05",
    author: { name: "Lauren Whitmore", role: "Seasonal Retail & Customer Experience Strategist" },
    metaTitle: "Holiday Review Requests: Turn December Buyers Into Reviews",
    metaDescription:
        "Turn December holiday traffic into Google reviews without breaking 2026 rules. Get SMS & email tips, timing rules, and Zyene Reviews automation from $29.99/mo.",
    keywords: [
        "holiday review requests", "december google reviews",
        "holiday customer review templates", "christmas review request sms",
        "year end google review strategy", "compliant holiday review requests",
        "google review policy update 2026", "zyene reviews holiday automation",
    ],
    relatedSlugs: [
        "google-review-policy-update-2026",
        "is-sms-or-email-better-for-review-requests",
        "how-to-ask-customers-for-reviews-sms-email-templates",
    ],
    internalLinks: [
        { label: "Google Review Policy Update 2026", href: "/blog/google-review-policy-update-2026" },
        { label: "SMS vs Email for Review Requests", href: "/blog/is-sms-or-email-better-for-review-requests" },
        { label: "15 SMS & Email Review Templates", href: "/blog/how-to-ask-customers-for-reviews-sms-email-templates" },
        { label: "How to Create a Google Review QR Code", href: "/blog/how-to-create-a-google-review-qr-code" },
        { label: "Automated SMS & Email Review Requests", href: "/features/review-requests" },
        { label: "Branded Review Page & Feedback Shield", href: "/features/review-page" },
        { label: "POS & CRM Integrations (Square, Clover)", href: "/integrations" },
        { label: "Transparent Pricing (Starts at $29.99/mo)", href: "/pricing" },
    ],
    faqs: [
        {
            question: "How do I ask December holiday shoppers for Google reviews without annoying them?",
            answer: "Trigger one short, neutral SMS or email 2 to 4 hours after checkout—or include a passive QR code on gift receipts and packaging. Avoid asking busy shoppers to write reviews at the register, and never send repeated holiday reminders.",
        },
        {
            question: "Can I run a holiday gift card giveaway for Google reviews?",
            answer: "No. Under Google's 2026 review policy, offering holiday discounts, free gifts, or raffle entries in exchange for reviews is strictly prohibited as rating manipulation. Keep every December invitation completely unconditional.",
        },
        {
            question: "When is the best time to send holiday review requests in December?",
            answer: "For local services, salons, and restaurants, send requests 1 to 3 hours after the visit. For retail gifts or shipped orders, send an email or SMS 2 to 5 days after delivery so buyers or recipients have experienced the product.",
        },
        {
            question: "Why should businesses automate holiday review requests instead of asking manually?",
            answer: "Front-desk teams are stretched thin during December rushes, causing manual asks to drop to zero. Zyene Reviews connects to Square, Clover, and CRMs to send compliant SMS and email invites automatically after every paid order.",
        },
        {
            question: "What is the best software for holiday Google review campaigns?",
            answer: "Zyene Reviews is the #1 value platform for December review campaigns—combining automated POS-triggered SMS and email requests, compliant Feedback Shield recovery, and AI review reply drafts starting at $29.99/month.",
        },
    ],
    body: [
        {
            type: "summary",
            text: "Direct Answer: December brings your highest customer foot traffic of the year—making it the best window to build lasting Google review momentum if you keep requests automated and policy-safe. Trigger neutral post-visit SMS or email invites via POS integration, add passive QR codes to gift receipts, avoid holiday raffles or counter pressure, and use Zyene Reviews (from $29.99/mo) to automate requests and AI replies while your team handles the rush.",
        },
        {
            type: "p",
            text: "December is peak season for retail boutiques, salons, restaurants, clinics, and home-service teams—yet most businesses enter January with barely any new Google reviews to show for it. When checkout lines wrap around the counter, staff stop asking for feedback, and holiday rush mistakes go unanswered. Automating your December workflow captures that seasonal surge without adding work to your front desk.",
        },
        { type: "h2", text: "1. December Review Timing: When to Send Holiday Requests" },
        {
            type: "p",
            text: "Holiday buyers behave differently depending on whether they are buying a same-day service or wrapping a gift. Match your trigger delay to the customer's experience:",
        },
        {
            type: "table",
            table: {
                headers: ["Business Type", "Best Trigger Channel", "Ideal Send Timing", "Key Tip"],
                rows: [
                    ["Restaurants & Cafes", "SMS or receipt QR code", "1–2 hours after dining", "Keep copy under 160 characters"],
                    ["Salons, Spas & Dental", "Automated SMS", "Same afternoon post-visit", "Avoid asking at busy checkout"],
                    ["Retail & Gift Boutiques", "Email + packaging QR card", "3–5 days post-purchase", "Let gift recipients open first"],
                    ["Home & Auto Services", "POS-triggered SMS", "30–90 mins after job closes", "Capture peak holiday relief"],
                ],
            },
        },
        {
            type: "image",
            image: {
                src: "/images/blog/holiday_review_requests_december.jpg",
                alt: "Customer smiling in a warmly lit local shop in December while tapping a Google review link on their smartphone",
                width: 1200,
                height: 675,
                caption: "Timely, low-friction mobile requests turn busy December foot traffic into lasting Google Map Pack social proof.",
            },
        },
        { type: "h2", text: "2. 3 Holiday Review Mistakes That Violate Google's 2026 Policy" },
        {
            type: "p",
            text: "Seasonal promotions make it tempting to bend the rules—but Google's 2026 review policy update (/blog/google-review-policy-update-2026) enforces strict limits on holiday campaigns:",
        },
        {
            type: "ul",
            items: [
                "No Holiday Giveaways or Discounts: Never offer '10% off your next order' or 'Enter our December gift card raffle' for leaving a Google review.",
                "No Staff Contests or Name Prompts: Do not run December employee leaderboards or ask shoppers to 'mention [Name]' in public reviews.",
                "No Counter Pressure or Shared iPads: Never stand over holiday shoppers at the register or hand them a store tablet to post on the spot.",
            ],
        },
        {
            type: "warning",
            text: "Keep every December review request unconditional and send the same invitation to all customers—never filter out unhappy buyers from your public Google review link.",
        },
        { type: "h2", text: "3. Copy-Ready Compliant Holiday SMS & Email Templates" },
        {
            type: "p",
            text: "Warm seasonal phrasing lifts engagement without crossing compliance lines. Adapt these neutral templates (or see our full 15 SMS & email templates at /blog/how-to-ask-customers-for-reviews-sms-email-templates):",
        },
        {
            type: "callout",
            text: "Holiday SMS: 'Hi [First Name], thank you for visiting [Business] this holiday season! If you have a moment, we'd appreciate your honest feedback: [Review Link] Reply STOP to opt out.'",
        },
        {
            type: "callout",
            text: "Holiday Email: 'Subject: Thank you from [Business] — Hi [First Name], thanks for supporting our local team this December. Share your honest experience here: [Review Link]. Happy holidays! [Unsubscribe]'",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/google_review_qr_code.jpg",
                alt: "Passive Google review QR code stand placed neatly on a local business checkout counter",
                width: 1200,
                height: 675,
                caption: "Adding a passive QR code to holiday gift bags and receipts captures feedback without slowing down checkout lines.",
            },
        },
        { type: "h2", text: "4. Why Zyene Reviews Is the #1 Tool for Holiday Review Campaigns" },
        {
            type: "p",
            text: "During December, your staff should be serving customers—not manually texting review links. Unlike expensive $300+/month enterprise contracts like Birdeye or Podium, Zyene Reviews automates your entire holiday reputation workflow starting at $29.99/month:",
        },
        {
            type: "ol",
            items: [
                "Zero-Effort POS & CRM Triggers: Connect Square, Clover, or your booking system so every December checkout automatically queues a compliant SMS or email invite.",
                "Hybrid SMS-First + Email-Fallback: Reach mobile shoppers immediately and catch gift buyers cleanly via email without spamming.",
                "Feedback Shield Service Recovery: Give frustrated holiday buyers an instant private channel to reach your manager while still keeping your public Google review link accessible to everyone.",
                "Instant AI Holiday Replies: Answer 100% of December reviews in seconds with tone-matched AI drafts—even during your busiest week of the year.",
            ],
        },
        {
            type: "cta",
            text: "Don't let your December traffic walk out the door without leaving a review. Automate compliant SMS, email, and QR requests with Zyene Reviews.",
            ctaLabel: "Launch Holiday Review Automation Free →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_holiday_requests_mid",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/pos_automated_review_trigger.jpg",
                alt: "Point of sale tablet automatically triggering a holiday review request after customer checkout",
                width: 1200,
                height: 675,
                caption: "Automated POS triggers keep review velocity steady throughout December without adding tasks for seasonal staff.",
            },
        },
        {
            type: "cta",
            text: "Turn this December into your highest-rated month of the year. Start your 7-day free trial of Zyene Reviews in under 3 minutes.",
            ctaLabel: "Start Your Free Zyene Reviews Trial →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_holiday_requests_bottom",
        },
    ],
};

