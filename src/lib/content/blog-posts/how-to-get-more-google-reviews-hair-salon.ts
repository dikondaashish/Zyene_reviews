import type { BlogPostSource } from "@/lib/content/blog-types";
import { SIGNUP_URL } from "@/config/env";

export const howToGetMoreGoogleReviewsHairSalonPost: BlogPostSource = {
    slug: "how-to-get-more-google-reviews-hair-salon",
    title: "How to Get More Google Reviews for a Hair Salon (2027)",
    excerpt:
        "Turn repeat hair salon clients into consistent Google reviews using mirror-moment scripts, station QR codes, Square SMS automation, and Zyene AI replies.",
    pillar: "industry-specific",
    pillarLabel: "Industry Specific",
    publishedAt: "2026-12-09",
    dateModified: "2026-12-09",
    author: { name: "Camille Laurent", role: "Salon Growth & Local Reputation Strategist" },
    metaTitle: "How to Get More Google Reviews for a Hair Salon (2027)",
    metaDescription:
        "Regular clients love your work but rarely review it. Practical ways salons get more Google reviews: timing, scripts, QR codes, Square automation and replies.",
    keywords: [
        "how to get more google reviews for a hair salon", "salon google reviews",
        "how to ask salon clients for reviews", "salon review request text",
        "hair salon marketing ideas", "salon reputation management",
        "reviews for hairdressers", "square salon review automation",
    ],
    relatedSlugs: [
        "how-to-ask-for-a-google-review-in-person",
        "google-review-policy-update-2026",
        "negative-review-response-templates",
    ],
    internalLinks: [
        { label: "10 Compliant In-Person Review Scripts", href: "/blog/how-to-ask-for-a-google-review-in-person" },
        { label: "Google Review Policy Update 2026", href: "/blog/google-review-policy-update-2026" },
        { label: "20 Negative Review Response Templates", href: "/blog/negative-review-response-templates" },
        { label: "15 Positive Review Response Templates", href: "/blog/how-to-respond-to-a-positive-review" },
        { label: "SMS vs Email for Review Requests", href: "/blog/is-sms-or-email-better-for-review-requests" },
        { label: "How Reviews Impact Map Pack Ranking", href: "/blog/how-reviews-impact-local-map-pack-ranking" },
        { label: "Square & POS Review Integrations", href: "/integrations" },
        { label: "NFC Review Stands & QR Codes", href: "/features/nfc-review-stands" },
        { label: "AI Review Replies for Salons", href: "/features/ai-replies" },
        { label: "Transparent Pricing (Starts at $29.99/mo)", href: "/pricing" },
    ],
    faqs: [
        {
            question: "How many Google reviews does a hair salon need?",
            answer: "There's no magic number. What matters is that your reviews are recent and describe real visits. A steady flow from every client counts for more than a one-off push.",
        },
        {
            question: "Can I offer a discount to salon clients who leave a review?",
            answer: "No. Google's policy doesn't allow incentives for reviews, including discounts, freebies, and prize draws. Keep loyalty rewards separate from public reviews.",
        },
        {
            question: "When is the best time to ask a salon client for a review?",
            answer: "Right after they see the finished result at the mirror or reception desk, followed by an automated text a few hours later. Never ask them to write it while they're still in the chair.",
        },
        {
            question: "Should stylists ask clients for reviews themselves?",
            answer: "They can, using a relaxed, neutral line. Just make sure every stylist asks every client the same way, and never asks for their own name to be mentioned.",
        },
    ],
    body: [
        {
            type: "summary",
            text: "Quick answer: How does a hair salon get more Google reviews? Ask every client at the moment they're happiest—right after the finish—with a QR code or NFC stand at the desk, and follow up automatically by SMS via Square and Zyene Reviews a few hours later. Never offer a discount, ask every client equally, and reply to every review with tone-matched AI drafts.",
        },
        {
            type: "p",
            text: "Salons have a review problem most businesses would envy. Clients love their stylist, return every six weeks, and tell their friends—yet rarely write a Google review because repeat visits never feel like a special moment. Meanwhile, someone new in town searches 'hair salon near me' and compares star ratings, review counts, and recency before booking.",
        },
        { type: "h2", text: "1. Ask at the mirror moment" },
        {
            type: "p",
            text: "The best time to ask is when the client sees the finished look and smiles. Keep it relaxed at the desk: 'So glad you love it! If you ever have a minute, a Google review really helps us. The QR code's right here, or we'll text you the link.' For more counter wording, see our compliant in-person review scripts (/blog/how-to-ask-for-a-google-review-in-person).",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/hair_salon_google_reviews_2027.jpg",
                alt: "Smiling hairstylist and happy client at a sunlit salon reception desk beside an NFC review stand",
                width: 1200,
                height: 675,
                caption: "Asking warmly at reception while offering a tap-to-review stand or post-visit text keeps salon requests natural.",
            },
        },
        { type: "h2", text: "2. Put the review link where salon clients already look" },
        {
            type: "ul",
            items: [
                "At the front desk: Place a Zyene NFC stand (/features/nfc-review-stands) or QR code card right beside the card reader.",
                "At each styling station: Keep a small QR card by the mirror so clients can scan while color processes.",
                "On receipts and booking confirmations: Add a brief 'Loved your visit? Leave us a review' line with your direct link.",
            ],
        },
        {
            type: "p",
            text: "Zyene's branded review page lets clients tap through to Google in one step—and you can tag pages by service or location to see which stations or treatments generate the most reviews.",
        },
        { type: "h2", text: "3. Send an automatic text after every appointment" },
        {
            type: "p",
            text: "Many clients mean to leave a review and forget. A short text a few hours after the appointment—once they have shown off their new cut or color—turns goodwill into a published review: 'Hi [Name], thanks for visiting [Salon] today! If you have a moment, we'd love a Google review: [link] Reply STOP to opt out.'",
        },
        {
            type: "p",
            text: "If you take payments through Square, Zyene Reviews sends this request automatically after each checkout (/integrations), so no one at reception has to remember. See our guide on SMS vs email review requests (/blog/is-sms-or-email-better-for-review-requests) to tune your timing.",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/pos_automated_review_trigger.jpg",
                alt: "Salon Square POS tablet triggering an automated SMS Google review request after appointment checkout",
                width: 1200,
                height: 675,
                caption: "Square checkout triggers send neutral SMS invites automatically a few hours after the client leaves the salon.",
            },
        },
        { type: "h2", text: "4. Stay 100% compliant with Google's 2026 salon rules" },
        {
            type: "ul",
            items: [
                "Ask every client the same way: Asking only clients who gush is review gating, which breaks Google's policy (/blog/google-review-policy-update-2026).",
                "Don't offer discounts or freebies: '10% off your next cut for a 5-star review' and raffle giveaways violate Google's incentive rules.",
                "Let clients mention stylists organically: It's great when clients name their stylist naturally, but never ask them to include a staff member's name.",
                "Keep reviews coming all year: A steady weekly flow via automated requests looks far more trustworthy than sudden bursts (/blog/how-reviews-impact-local-map-pack-ranking).",
            ],
        },
        { type: "h2", text: "5. Reply to every review & handle unhappy clients calmly" },
        {
            type: "p",
            text: "New salon clients read your replies as closely as your reviews. Use our 15 positive review response templates (/blog/how-to-respond-to-a-positive-review) and 20 negative review response templates (/blog/negative-review-response-templates) for 2-, 3-, and 4-star feedback. If a color or cut misses the mark, invite the client back for a correction—never offer a free service in exchange for removing a review.",
        },
        {
            type: "p",
            text: "Zyene Reviews drafts tailored responses in your salon's warm tone so you can check, edit, and post in seconds starting at $29.99/month.",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/nfc_google_review_tap_stand.jpg",
                alt: "Salon client tapping their phone on a countertop NFC Google review stand",
                width: 1200,
                height: 675,
                caption: "Zyene's NFC stands, Square triggers, and AI replies automate salon reputation growth from $29.99/month.",
            },
        },
        {
            type: "cta",
            text: "Get more salon reviews on autopilot. Zyene Reviews sends requests after every appointment, integrates with Square, and includes QR codes, an NFC stand, and AI-drafted replies.",
            ctaLabel: "Start Your Free Zyene Reviews Trial →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_hair_salon_bottom",
        },
    ],
};

