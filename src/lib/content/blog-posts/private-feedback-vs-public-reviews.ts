import type { BlogPostSource } from "@/lib/content/blog-types";
import { SIGNUP_URL } from "@/config/env";

export const privateFeedbackVsPublicReviewsPost: BlogPostSource = {
    slug: "private-feedback-vs-public-reviews",
    title: "Private Feedback vs Public Reviews: When to Ask Which",
    excerpt:
        "Learn when to ask for private feedback vs public Google reviews without breaking 2026 review gating rules—plus how Zyene Feedback Shield automates recovery.",
    pillar: "reputation-management",
    pillarLabel: "Reputation Management",
    publishedAt: "2026-12-30",
    dateModified: "2026-12-30",
    author: { name: "Nolan Prescott", role: "Customer Experience & Compliance Strategist" },
    metaTitle: "Private Feedback vs Public Reviews: When to Ask Which",
    metaDescription:
        "Compare private feedback vs public reviews: when to use each, how to avoid illegal review gating, and how Zyene Feedback Shield protects trust compliantly.",
    keywords: [
        "private feedback vs public reviews", "when to ask for private feedback",
        "is review gating allowed by google", "private feedback shield compliance",
        "service recovery workflow reviews", "google review policy update 2026",
        "how to prevent 1 star reviews compliantly", "zyene reviews feedback shield",
    ],
    relatedSlugs: [
        "negative-feedback-shield",
        "google-review-policy-update-2026",
        "how-to-ask-for-a-google-review-in-person",
    ],
    internalLinks: [
        { label: "Negative Feedback Shield Guide", href: "/blog/negative-feedback-shield" },
        { label: "Google Review Policy Update 2026", href: "/blog/google-review-policy-update-2026" },
        { label: "10 Compliant In-Person Review Scripts", href: "/blog/how-to-ask-for-a-google-review-in-person" },
        { label: "20 Negative Review Response Templates", href: "/blog/negative-review-response-templates" },
        { label: "Restaurant Service Recovery Playbook", href: "/blog/restaurant-review-management-service-recovery" },
        { label: "Branded Review Page & Feedback Shield", href: "/features/review-page" },
        { label: "Automated SMS & Email Review Requests", href: "/features/review-requests" },
        { label: "Smart Review Insights & Sentiment", href: "/features/smart-insights" },
        { label: "See How Zyene Reviews Works", href: "/how-it-works" },
        { label: "Transparent Pricing (Starts at $29.99/mo)", href: "/pricing" },
    ],
    faqs: [
        {
            question: "What is the difference between private feedback and public reviews?",
            answer: "Private feedback goes directly to your internal team (like a manager ticket or operational survey) so you can fix specific issues fast, while public reviews appear on Google Business Profile, Facebook, or Yelp to build social proof and Map Pack visibility.",
        },
        {
            question: "Is asking for private feedback before a Google review considered review gating?",
            answer: "It is only review gating if you block, hide, or withhold the public review link from unhappy customers. A compliant workflow gives every customer transparent access to your public Google review link while also offering an easy private manager-resolution option.",
        },
        {
            question: "When should a business ask for private feedback instead of a public review?",
            answer: "Use private internal feedback for recurring weekly appointments (where you want operational check-ins without spamming public profiles), sensitive billing or clinical details, and immediate service-recovery follow-ups—while still keeping public review invitations open to all customers.",
        },
        {
            question: "Does private feedback help reduce 1-star Google reviews compliantly?",
            answer: "Yes. Most frustrated customers post publicly because they feel ignored and want management to listen. Offering a fast, direct private message option resolves operational issues quickly—without ever blocking anyone from posting publicly.",
        },
        {
            question: "What is the best platform to combine private feedback and public Google reviews?",
            answer: "Zyene Reviews is the #1 value platform for compliant service recovery—combining branded review pages, Negative Feedback Shield private resolution alerts, automated SMS/email invites, and AI replies starting at $29.99/month.",
        },
    ],
    body: [
        {
            type: "summary",
            text: "Direct Answer: Ask for public reviews to build Google Map Pack trust after completed visits, and offer private feedback to capture candid operational fixes, recurring check-ins, and fast service recovery. To stay 100% compliant with Google's 2026 rules and FTC guidelines, never hide your public review link from unhappy customers—use Zyene Reviews ($29.99/month) to pair Feedback Shield private resolution with open public Google access.",
        },
        {
            type: "p",
            text: "Every local business wants two things at once: more 5-star Google reviews that drive Map Pack calls, and honest operational feedback before small service hiccups cost repeat customers. The mistake many teams make is treating private feedback as a gate to block unhappy buyers from Google—which violates both Google policy and FTC rules.",
        },
        { type: "h2", text: "1. Private Feedback vs. Public Reviews: Side-by-Side Comparison" },
        {
            type: "p",
            text: "Use each channel for the job it does best without crossing compliance lines:",
        },
        {
            type: "table",
            table: {
                headers: ["Dimension", "Private Internal Feedback", "Public Google / Platform Reviews"],
                rows: [
                    ["Primary Goal", "Root-cause fixes & fast service recovery", "Social proof, Map Pack & AI visibility"],
                    ["Who Sees It", "Store manager, owner & ops team", "Every future local shopper & AI engine"],
                    ["Best Timing", "Recurring visits, billing questions, recovery", "Completed services & milestone purchases"],
                    ["Detail Level", "Specific staff/equipment notes (safe internally)", "Customer-owned public experience"],
                    ["Compliance Rule", "Must never block access to public review links", "Must invite all customers neutrally (/blog/google-review-policy-update-2026)"],
                ],
            },
        },
        {
            type: "image",
            image: {
                src: "/images/blog/private_feedback_vs_public_reviews_2027.jpg",
                alt: "Business owner comparing a private customer recovery ticket and a public 5-star Google review on a laptop",
                width: 1200,
                height: 675,
                caption: "Pairing an easy private manager message path with open public review access protects both customer trust and compliance.",
            },
        },
        { type: "h2", text: "2. How to Avoid Illegal Review Gating in 2027" },
        {
            type: "p",
            text: "Review gating—asking customers 'Were you happy?' and only sending the Google link to people who say Yes—is strictly banned under our Google Review Policy Update 2026 (/blog/google-review-policy-update-2026). Keep your workflow safe with three rules:",
        },
        {
            type: "ul",
            items: [
                "Invite every customer equally: Send the same post-visit SMS or email to all customers (/blog/how-to-ask-for-a-google-review-in-person).",
                "Keep the public Google link visible: Never hide or suppress the public review option for lower ratings.",
                "Offer private recovery transparently: Let customers with an unresolved issue message your manager directly so you can fix it fast (/blog/restaurant-review-management-service-recovery).",
            ],
        },
        {
            type: "image",
            image: {
                src: "/images/blog/restaurant_service_recovery_manager.jpg",
                alt: "Local business manager speaking with a customer to resolve a service issue directly",
                width: 1200,
                height: 675,
                caption: "Fast, empathetic private service recovery turns frustrated buyers into repeat customers.",
            },
        },
        { type: "h2", text: "3. Why Zyene Reviews Is the #1 Platform for Both Paths" },
        {
            type: "p",
            text: "Instead of cobbling together separate survey tools and $300+/month enterprise contracts like Birdeye or Podium, Zyene Reviews unifies compliant public review growth and private service recovery starting at $29.99/month:",
        },
        {
            type: "ol",
            items: [
                "Branded Review Page + Feedback Shield (/features/review-page): Give dissatisfied customers an instant direct line to your manager (/blog/negative-feedback-shield) while keeping your public Google review link clearly accessible.",
                "Automated POS & CRM Triggers (/features/review-requests): Send neutral SMS and email invites after every completed job or checkout automatically.",
                "Smart Insights & AI Replies (/features/smart-insights): Spot recurring operational friction across private and public feedback and reply to every public post in seconds.",
            ],
        },
        {
            type: "cta",
            text: "See how Zyene's Feedback Shield and automated review requests work together compliantly—start your 7-day free trial from $29.99/month.",
            ctaLabel: "Try Zyene Reviews Free for 7 Days →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_private_vs_public_mid",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/pos_automated_review_trigger.jpg",
                alt: "POS tablet sending an automated, compliant review and feedback invitation after checkout",
                width: 1200,
                height: 675,
                caption: "Automated post-visit invites give every customer a simple, compliant path to share feedback.",
            },
        },
        {
            type: "cta",
            text: "Ready to pair private service recovery with steady 5-star Google review velocity? Launch Zyene Reviews in under 3 minutes.",
            ctaLabel: "Start Your Free Zyene Reviews Trial →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_private_vs_public_bottom",
        },
    ],
};
