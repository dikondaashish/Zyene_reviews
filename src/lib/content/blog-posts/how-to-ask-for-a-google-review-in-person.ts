import type { BlogPostSource, ContentSection } from "@/lib/content/blog-types";
import { SIGNUP_URL } from "@/config/env";

const SCRIPTS: readonly [string, string][] = [
    ["1. The simple ask (checkout or counter)", "\"Thanks so much for coming in today. If you have a minute later, we'd really appreciate a Google review. It helps other people find us. There's a QR code right here if that's easier.\""],
    ["2. For a regular customer", "\"You've been coming here for a while, so your opinion means a lot. If you ever feel like writing a Google review, honest feedback really helps us.\""],
    ["3. When the checkout line is busy", "\"Thanks for waiting! We'll send you a quick text with a link in case you'd like to leave a review. No pressure at all.\""],
    ["4. For service businesses (trades & home services)", "\"That's everything finished. If you're happy with how it went, or even if something could've been better, we'd love an honest Google review. I'll text you the link so you can do it whenever suits you.\""],
    ["5. For appointment businesses (clinics, salons & studios)", "\"Before you go, we're always trying to improve, so we'd be grateful for a Google review about your visit. The link's on this card.\""],
    ["6. After solving a customer problem", "\"Thanks for your patience today. If you'd like to share how we handled it, good or bad, a Google review helps us and other customers.\""],
    ["7. Pointing to a QR code at the counter", "\"If you ever want to leave us a review, just scan this code with your camera. It goes straight to our Google page.\""],
    ["8. Pointing to an NFC review stand", "\"You can tap your phone on this stand to open our review page. It only takes a moment, whenever you're ready.\""],
    ["9. Turning a compliment into a review request", "\"That's really kind of you to say, thank you! Would you be happy to write that in a Google review sometime? It means a lot to the team.\""],
    ["10. When a customer mentions a team member by name", "\"Thank you, I'll make sure they hear that! If you'd like to leave a Google review, you're welcome to share whatever you thought of your visit.\""],
];

const toSections = (rows: readonly [string, string][]): ContentSection[] =>
    rows.flatMap(([h, text]) => [{ type: "h3", text: h }, { type: "p", text }]);

export const howToAskForAGoogleReviewInPersonPost: BlogPostSource = {
    slug: "how-to-ask-for-a-google-review-in-person",
    title: "How to Ask for a Google Review in Person: 10 Safe Scripts",
    excerpt:
        "10 word-for-word compliant scripts for asking customers for a Google review in person at checkout, after appointments, or with QR codes and NFC stands.",
    pillar: "google-reviews",
    pillarLabel: "Google Reviews",
    publishedAt: "2026-12-09",
    dateModified: "2026-12-09",
    author: { name: "Trevor Callahan", role: "Frontline Customer Experience & Local SEO Specialist" },
    metaTitle: "How to Ask for a Google Review in Person: 10 Safe Scripts",
    metaDescription:
        "What can staff say at the counter without breaking Google's 2026 rules? Get 10 compliant scripts for asking for reviews in person, plus Zyene QR/NFC tips.",
    keywords: [
        "how to ask for a google review in person", "how to ask customers for reviews",
        "google review request script", "what to say to get google reviews",
        "asking for reviews at checkout", "how to ask for a review without being pushy",
        "google review policy update 2026", "nfc google review stand",
        "google review qr code scripts", "compliant review request workflow",
    ],
    relatedSlugs: [
        "google-review-policy-update-2026",
        "is-sms-or-email-better-for-review-requests",
        "how-to-create-a-google-review-qr-code",
    ],
    internalLinks: [
        { label: "Google Review Policy Update 2026", href: "/blog/google-review-policy-update-2026" },
        { label: "Holiday Review Requests (December Guide)", href: "/blog/holiday-review-requests-december-google-reviews" },
        { label: "SMS vs Email for Review Requests", href: "/blog/is-sms-or-email-better-for-review-requests" },
        { label: "How to Create a Google Review QR Code", href: "/blog/how-to-create-a-google-review-qr-code" },
        { label: "15 Positive Review Response Templates", href: "/blog/how-to-respond-to-a-positive-review" },
        { label: "NFC Review Stands for Checkout Counters", href: "/features/nfc-review-stands" },
        { label: "QR Code Review Collection", href: "/features/qr-code-reviews" },
        { label: "Automated SMS & Email Review Requests", href: "/features/review-requests" },
        { label: "Free Google Review Link Generator", href: "/tools/review-link-generator" },
        { label: "Transparent Pricing (Starts at $29.99/mo)", href: "/pricing" },
    ],
    faqs: [
        {
            question: "Is it allowed to ask customers for Google reviews in person?",
            answer: "Yes. Google lets businesses ask customers for reviews. What it doesn't allow is offering rewards, asking only happy customers, or pressuring people on-site. A neutral, relaxed request to every customer is completely fine.",
        },
        {
            question: "Can staff earn a bonus for collecting Google reviews?",
            answer: "Be careful here. Rewarding staff for public review counts can lead to pressure on customers, or to staff asking only customers they think will leave 5 stars. Recognize staff on service quality and internal feedback, not public review volume.",
        },
        {
            question: "Should we ask customers to post the review before they leave?",
            answer: "No. Give them a direct link, QR code, or NFC stand and let them review in their own time on their own phone. Standing over them or handing over a store tablet is a form of on-site pressure.",
        },
        {
            question: "What if a customer was unhappy? Do we still ask?",
            answer: "Yes. Ask everyone the same way without selective filtering (review gating). Inviting honest feedback from every customer—and resolving issues quickly—builds trust and keeps your workflow compliant.",
        },
    ],
    body: [
        {
            type: "summary",
            text: "Quick answer: How do you ask for a Google review in person? Ask every customer, in a relaxed and neutral way, once the service is finished. Make it easy with a QR code, an NFC stand, or a follow-up text link via Zyene Reviews. Don't offer anything in return, don't ask only happy customers, and don't watch them write it—let them review in their own time on their own phone.",
        },
        {
            type: "p",
            text: "Your happiest customers are standing right in front of you—at the counter, at checkout, or as a job wraps up. That is the best moment to ask for a Google review, and also where well-meaning staff most often slip into habits that break Google's rules. Below are 10 word-for-word scripts your team can use, plus the phrases to drop.",
        },
        { type: "h2", text: "The 4 rules your staff need to know first" },
        {
            type: "p",
            text: "Before anyone uses a checkout script, make sure the whole team knows these four rules covered in our Google Review Policy Update 2026 (/blog/google-review-policy-update-2026):",
        },
        {
            type: "ul",
            items: [
                "No incentives: No discounts, freebies, prize draws, or loyalty points in exchange for a review—including 'leave a review and get 10% off your next visit.'",
                "Ask everyone, not just happy customers: Choosing who to ask based on whether they seem pleased is review gating, which Google prohibits.",
                "No pressure on the spot: Don't hover while the customer writes, and don't ask them to post before leaving (or on a shared store tablet).",
                "Don't ask them to mention a staff member: Customers can name someone organically, but asking for it steers the review.",
            ],
        },
        {
            type: "image",
            image: {
                src: "/images/blog/ask_google_review_in_person_2026.jpg",
                alt: "Friendly staff member at a local checkout counter beside an NFC review stand and QR code card",
                width: 1200,
                height: 675,
                caption: "A relaxed counter ask paired with a passive QR or NFC stand keeps in-person review requests natural and compliant.",
            },
        },
        { type: "h2", text: "10 compliant scripts for asking for a Google review in person" },
        ...toSections(SCRIPTS),
        {
            type: "image",
            image: {
                src: "/images/blog/nfc_google_review_tap_stand.jpg",
                alt: "Customer tapping their smartphone on a countertop NFC Google review stand at checkout",
                width: 1200,
                height: 675,
                caption: "Countertop NFC stands and QR cards let customers open your review page on their own phone in one tap.",
            },
        },
        { type: "h2", text: "What staff should never say at checkout" },
        {
            type: "table",
            table: {
                headers: ["Don't say", "Why it breaks policy", "Say instead"],
                rows: [
                    ["\"Leave us 5 stars and get a free coffee.\"", "It's an incentive", "\"We'd appreciate an honest review.\""],
                    ["\"Only review us if you were happy.\"", "It's review gating", "\"We'd love your feedback, good or bad.\""],
                    ["\"Can you do it now while I wait?\"", "Puts the customer on the spot", "\"Whenever suits you.\""],
                    ["\"Please mention my name in the review.\"", "Steers review content", "\"Share whatever you thought of your visit.\""],
                    ["\"Here, use our tablet.\"", "Not the customer's own device", "\"Here's the link for your phone.\""],
                ],
            },
        },
        { type: "h2", text: "Make it easy after they leave with Zyene Reviews" },
        {
            type: "p",
            text: "Most customers who say 'sure!' at the counter forget by the time they get home. Pairing your in-person ask with an automated follow-up turns that goodwill into published reviews. Check our guide on SMS vs email review requests (/blog/is-sms-or-email-better-for-review-requests) or our December holiday review requests guide (/blog/holiday-review-requests-december-google-reviews) to pick the right timing.",
        },
        {
            type: "p",
            text: "Zyene Reviews is the easiest, highest-ROI way to run both in-person and automated follow-ups from $29.99/month: print custom QR codes (/blog/how-to-create-a-google-review-qr-code), deploy countertop NFC stands (/features/nfc-review-stands), and trigger compliant post-visit SMS or email invites automatically so every customer gets the same neutral link.",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/google_review_qr_code.jpg",
                alt: "Customer scanning a countertop Google review QR code with their smartphone camera",
                width: 1200,
                height: 675,
                caption: "Combining counter QR codes with automated post-visit SMS ensures busy customers don't forget to review.",
            },
        },
        {
            type: "cta",
            text: "Ready to pair compliant in-person scripts with automated SMS, email, QR codes, and NFC stands? Start your 7-day free trial of Zyene Reviews today.",
            ctaLabel: "Try Zyene Reviews Free for 7 Days →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_in_person_scripts_bottom",
        },
    ],
};
