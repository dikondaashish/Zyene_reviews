import type { BlogPostSource } from "@/lib/content/blog-types";
import { SIGNUP_URL } from "@/config/env";

export const googleReviewPolicyUpdate2026Post: BlogPostSource = {
    slug: "google-review-policy-update-2026",
    title: "Google Review Policy Update 2026: Rules to Stop Breaking",
    excerpt:
        "Learn what changed in Google's 2026 review policy, which request habits to stop now (staff names, on-site pressure, incentives), and how to ask compliantly.",
    pillar: "google-reviews",
    pillarLabel: "Google Reviews",
    publishedAt: "2026-12-02",
    dateModified: "2026-12-02",
    author: { name: "Karthik", role: "Founder" },
    metaTitle: "Google Review Policy Update 2026: Rules to Stop Breaking",
    metaDescription:
        "Google tightened its review policy in 2026. See which requests break the rules (staff names, incentives, on-site pressure) and the compliant way to ask.",
    keywords: [
        "google review policy update", "google review policy 2026",
        "google review guidelines", "google review rules for businesses",
        "google business profile review policy", "can you incentivize google reviews",
        "can employees ask for google reviews", "asking customers for reviews in person",
    ],
    relatedSlugs: [
        "can-you-delete-a-google-review",
        "why-are-my-google-reviews-not-showing-up",
        "negative-feedback-shield",
    ],
    internalLinks: [
        { label: "Can You Delete a Google Review?", href: "/blog/can-you-delete-a-google-review" },
        { label: "Why Are My Google Reviews Not Showing Up?", href: "/blog/why-are-my-google-reviews-not-showing-up" },
        { label: "Negative Feedback Shield & Service Recovery", href: "/blog/negative-feedback-shield" },
        { label: "SMS vs Email for Review Requests", href: "/blog/is-sms-or-email-better-for-review-requests" },
        { label: "How to Create a Google Review QR Code", href: "/blog/how-to-create-a-google-review-qr-code" },
        { label: "15 Positive Review Response Templates", href: "/blog/how-to-respond-to-a-positive-review" },
        { label: "5 One-Star Review Reply Templates", href: "/blog/how-to-respond-to-a-1-star-review" },
        { label: "Zyene Compliant Review Requests", href: "/features/review-requests" },
    ],
    faqs: [
        {
            question: "Can I offer a discount or freebie for a Google review?",
            answer: "No. Google's Prohibited and Restricted Content policy bans offering money, discounts, free goods, services, or prize-draw entries in exchange for posting, editing, or removing a review. Keep every invitation unconditional so feedback reflects a genuine, uncompensated customer experience.",
        },
        {
            question: "Can staff ask customers to mention their name in a Google review?",
            answer: "No. Google prohibits directing staff to ask for specific review content, including naming an employee, or setting staff review quotas and contests. Customers may mention an employee spontaneously, but your scripts, cards, and follow-up messages must never prompt for staff names.",
        },
        {
            question: "Can I ask for a Google review at the counter?",
            answer: "You can let customers know feedback is welcome or display a passive QR sign, but you must not pressure customers on-site, stand over them while they type, or hand over a shared business tablet. Sending a neutral SMS or email after they leave avoids on-site pressure.",
        },
        {
            question: "What happens if a business breaks Google's review policy?",
            answer: "Google documents that policy violations can lead to review removal, temporary restrictions blocking new reviews or ratings on a Google Business Profile, and public warning banners. Google decides all moderation actions; following compliant practices reduces risk but does not guarantee immunity.",
        },
        {
            question: "What is the safest way to ask for Google reviews in 2026?",
            answer: "Ask every customer with neutral, unconditional wording after their visit via SMS, email, or a passive QR code. With Zyene Reviews, you can automate post-visit requests and collect private feedback while still giving every customer direct access to your public Google review link.",
        },
    ],
    body: [
        {
            type: "summary",
            text: "Direct Answer: Under Google's 2026 review policy updates, businesses must stop asking customers to name staff members, pressuring customers on-site (including shared tablets), and offering any incentives or conditional gating. Ask every customer neutrally after their visit—and use Zyene Reviews to automate compliant SMS, email, and QR requests alongside private feedback. (Note: This guide is educational, not legal advice.)",
        },
        {
            type: "p",
            text: "If your front desk still hands out cards asking customers to 'mention Sarah for a chance to win a gift card,' your review process is out of step with the Google review policy update 2026. Google's Maps User Generated Content and Prohibited Content policies now draw a sharper line against coached, pressured, or incentivized feedback.",
        },
        { type: "h2", text: "1. What changed in Google's review policy update 2026?" },
        {
            type: "p",
            text: "Google expanded its Fake Engagement and Rating Manipulation rules to target coached review habits—specifically banning staff-name prompts, employee review quotas, and on-site pressure or shared devices. You can review the live rules directly on Google's Prohibited and Restricted Content policy page (support.google.com/contributionpolicy/answer/7400114).",
        },
        {
            type: "ul",
            items: [
                "No staff-name prompts or quotas: Businesses may not instruct employees to solicit reviews naming them or hit targeted review counts.",
                "No on-site pressure or shared kiosks: Pressuring customers in person or collecting reviews on a shared store tablet is restricted.",
                "No incentives or gating reinforced: Discounts, freebies, raffles, and filtering unhappy customers away from public links remain prohibited.",
            ],
        },
        {
            type: "image",
            image: {
                src: "/images/blog/local_business_owner_approving_review.jpg",
                alt: "Storefront business owner reviewing a 2026 Google review policy compliance checklist beside a neutral review card stand",
                width: 1200,
                height: 675,
                caption: "Neutral, post-visit review invitations replace coached staff prompts and on-site tablet kiosks in 2026.",
            },
        },
        { type: "h2", text: "2. Which review-request habits now break Google's rules?" },
        {
            type: "p",
            text: "Three everyday habits that used to feel harmless now violate Google's Fake Engagement and Rating Manipulation wording. Stopping them protects your customer trust and keeps your invitations aligned with Google's guidelines.",
        },
        { type: "h3", text: "Asking customers to name a staff member (or running staff quotas)" },
        {
            type: "p",
            text: "What it looks like: A receipt footer or technician saying, 'Please mention my name so I get credit.' Why it breaks policy: Google prohibits soliciting content that does not represent an uncoached experience, including directing staff to request specific content or hit review quotas. Compliant alternative: Keep requests neutral ('Share your honest feedback') and track staff recognition through internal surveys instead.",
        },
        { type: "h3", text: "Pressuring customers on-site or using shared devices" },
        {
            type: "p",
            text: "What it looks like: Standing beside a customer at checkout until they tap 5 stars, or handing over a shop iPad. Why it breaks policy: Google restricts pressuring customers to post while on the premises and flags multiple reviews from shared devices or IPs. Compliant alternative: Invite feedback after the customer leaves—see our 10 compliant scripts on how to ask for a Google review in person (/blog/how-to-ask-for-a-google-review-in-person).",
        },
        { type: "h3", text: "Offering incentives or filtering unhappy customers" },
        {
            type: "p",
            text: "What it looks like: Offering 10% off, a free coffee, or raffle entries for reviews, or only texting customers who score 5/5 first. Why it breaks policy: Google explicitly bans reviews posted due to incentives (money, discounts, free goods) and prohibits selective solicitation ('review gating'). Under US FTC rules as well, undisclosed or conditioned incentives carry compliance risk—keep every request open and unrewarded.",
        },
        { type: "h2", text: "3. Allowed vs. not allowed: what is OK to do in 2026?" },
        {
            type: "p",
            text: "Use this quick-reference table to align your team's daily habits with Google's live guidelines.",
        },
        {
            type: "table",
            table: {
                headers: ["OK to do", "Stop doing"],
                rows: [
                    ["Ask every customer neutrally after service", "Ask only happy customers for public reviews"],
                    ["Send post-visit SMS, email, or passive QR links", "Stand over customers or pass a shared tablet"],
                    ["Invite honest feedback in the customer's own words", "Ask customers to mention an employee's name"],
                    ["Measure staff via internal feedback surveys", "Run employee public-review contests or quotas"],
                    ["Offer zero rewards for any review", "Offer discounts, freebies, or raffle entries"],
                ],
            },
        },
        { type: "h2", text: "4. What happens if a business breaks Google's review policy?" },
        {
            type: "p",
            text: "Google documents three direct enforcement actions for Fake Engagement or Rating Manipulation breaches: removing violative reviews, temporarily blocking a Google Business Profile from receiving new reviews or ratings, and displaying a public warning banner on the listing. While business owners also report sudden visibility drops in forums, only Google determines enforcement outcomes.",
        },
        {
            type: "p",
            text: "If reviews vanish after a campaign or you suspect an unfair post, review our guides on why Google reviews are not showing up (/blog/why-are-my-google-reviews-not-showing-up) and whether you can delete a Google review (/blog/can-you-delete-a-google-review).",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/flagging_google_review_dispute.jpg",
                alt: "Business owner checking Google Business Profile review moderation status and policy guidelines on a laptop",
                width: 1200,
                height: 675,
                caption: "Google enforces policy violations through automated filtering, review removal, and profile-level review restrictions.",
            },
        },
        { type: "h2", text: "5. How do you ask for Google reviews the compliant way?" },
        {
            type: "p",
            text: "Compliant review collection follows three simple rules: invite every customer equally, use neutral wording with no conditions or rewards, and send the request after the visit via SMS, email, or a passive QR code. Compare channels in our SMS vs. email review requests guide (/blog/is-sms-or-email-better-for-review-requests) or set up counter signage with our Google review QR code guide (/blog/how-to-create-a-google-review-qr-code).",
        },
        {
            type: "p",
            text: "Zyene Reviews is built for this exact 2026 standard: it automates post-visit SMS, email, and QR requests for every customer, and pairs them with Negative Feedback Shield (/blog/negative-feedback-shield)—giving dissatisfied customers an easy way to message your manager privately while still providing every customer direct access to your public Google review link.",
        },
        {
            type: "callout",
            text: "Before wording: 'Hi Alex, mention Sam in a 5-star review for 10% off next visit!' → Compliant after wording: 'Hi Alex, thanks for visiting [Business]. Share your honest feedback here: [Link] Reply STOP to opt out.'",
        },
        {
            type: "cta",
            text: "Set up compliant review requests with private feedback — start a free trial of Zyene Reviews today.",
            ctaLabel: "Set Up Compliant Requests Free →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_policy_2026_mid",
        },
        { type: "h2", text: "6. How do you audit your current review requests this week?" },
        {
            type: "ol",
            items: [
                "Do all SMS and email templates avoid asking for 5 stars or employee names? (Yes/No)",
                "Have you removed every discount, gift card, or raffle mention from review signs and footers? (Yes/No)",
                "Do staff avoid standing over customers or handing them a shared business tablet? (Yes/No)",
                "Does your workflow invite all customers—not just those who rated you positively first? (Yes/No)",
                "Are employee bonuses tied to internal feedback rather than public Google review counts? (Yes/No)",
                "Does every customer still see a clear, direct path to your public Google review link? (Yes/No)",
            ],
        },
        {
            type: "p",
            text: "Next reads: keep your reply workflow compliant too with our 15 positive review response templates (/blog/how-to-respond-to-a-positive-review) and 5 one-star review reply templates (/blog/how-to-respond-to-a-1-star-review).",
        },
        {
            type: "cta",
            text: "Set up compliant review requests with private feedback — start a free trial of Zyene Reviews in under 3 minutes.",
            ctaLabel: "Start Your Free Zyene Reviews Trial →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_policy_2026_bottom",
        },
    ],
};
