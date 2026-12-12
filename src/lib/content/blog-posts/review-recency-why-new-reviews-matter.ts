import type { BlogPostSource } from "@/lib/content/blog-types";
import { SIGNUP_URL } from "@/config/env";

export const reviewRecencyWhyNewReviewsMatterPost: BlogPostSource = {
    slug: "review-recency-why-new-reviews-matter",
    title: "Review Recency: Why New Reviews Beat Total Count (2027)",
    excerpt:
        "Learn why review recency outweighs total review count for Google Map Pack visibility, buyer trust, and AI recommendations—plus how Zyene automates velocity.",
    pillar: "local-seo",
    pillarLabel: "Local SEO",
    publishedAt: "2026-12-12",
    dateModified: "2026-12-12",
    author: { name: "Kieran Patel", role: "Local Search & Review Velocity Strategist" },
    metaTitle: "Review Recency: Why New Reviews Beat Total Count (2027)",
    metaDescription:
        "Why does review recency beat total review count on Google Maps and AI search? Learn how steady weekly velocity works and automate it with Zyene Reviews.",
    keywords: [
        "review recency", "google review velocity",
        "why new reviews matter", "fresh reviews local seo",
        "google map pack review recency", "how often should a business get google reviews",
        "ai search review freshness", "zyene reviews automation",
    ],
    relatedSlugs: [
        "how-reviews-impact-local-map-pack-ranking",
        "google-ask-maps-ai-overviews-review-seo",
        "how-to-get-50-google-reviews-in-30-days",
    ],
    internalLinks: [
        { label: "How Reviews Impact Map Pack Ranking", href: "/blog/how-reviews-impact-local-map-pack-ranking" },
        { label: "Google Ask Maps & AI Overviews SEO", href: "/blog/google-ask-maps-ai-overviews-review-seo" },
        { label: "How to Get 50 Google Reviews in 30 Days", href: "/blog/how-to-get-50-google-reviews-in-30-days" },
        { label: "Hair Salon Google Review Guide", href: "/blog/how-to-get-more-google-reviews-hair-salon" },
        { label: "SMS vs Email for Review Requests", href: "/blog/is-sms-or-email-better-for-review-requests" },
        { label: "Google Review Policy Update 2026", href: "/blog/google-review-policy-update-2026" },
        { label: "Automated Review Request Software", href: "/features/review-requests" },
        { label: "Local SEO & Map Pack Insights", href: "/features/local-seo" },
        { label: "Competitor Review Velocity Tracking", href: "/features/competitor-tracking" },
        { label: "Transparent Pricing (Starts at $29.99/mo)", href: "/pricing" },
    ],
    faqs: [
        {
            question: "What is review recency in local SEO?",
            answer: "Review recency measures how recently a business received new customer reviews. Both Google's Local Map Pack and AI answer engines treat fresh reviews as proof that a business is actively operating and delivering consistent quality today—not just years ago.",
        },
        {
            question: "Do new reviews matter more than total review count?",
            answer: "Once you pass a baseline of trust, yes. A business earning 2 to 4 verified reviews every week routinely outperforms a stagnant competitor sitting on 400+ older reviews with zero recent activity.",
        },
        {
            question: "How old is too old for Google reviews?",
            answer: "Most buyers and AI summaries focus heavily on reviews posted within the last 30 to 90 days. If your newest review is over 60 days old, prospective customers often wonder if ownership, staffing, or quality has changed.",
        },
        {
            question: "Is a sudden burst of 30 reviews in one week better than steady velocity?",
            answer: "No. Sudden unnatural spikes can trigger Google's automated spam filters and look suspicious to shoppers. Steady, automated weekly requests after every visit are safer and far more effective.",
        },
        {
            question: "What is the best tool to maintain steady Google review recency?",
            answer: "Zyene Reviews is the #1 value platform for sustaining weekly review velocity—connecting to Square, Clover, or your CRM to trigger compliant SMS and email invites automatically from $29.99/month.",
        },
    ],
    body: [
        {
            type: "summary",
            text: "Direct Answer: Review recency—how recently and consistently you earn new reviews—now outweighs total historical review count for buyer trust, Google Map Pack visibility, and AI search recommendations (such as Ask Maps and AI Overviews). Instead of sporadic bursts, aim for steady weekly velocity by automating post-visit SMS and email requests with Zyene Reviews starting at $29.99/month.",
        },
        {
            type: "p",
            text: "Every local market has an incumbent with 500 Google reviews from 2021–2023 and almost nothing posted this quarter. Yet when customers search 'best dentist near me' or 'emergency plumber,' a newer shop with 95 reviews—and four posted this week—frequently captures the top Map Pack clicks. Why? Because neither shoppers nor AI engines trust stale proof.",
        },
        { type: "h2", text: "1. Why Review Recency Beats Total Count in 2027" },
        {
            type: "p",
            text: "Three shifts in consumer behavior and search algorithms explain why fresh reviews carry disproportionate weight:",
        },
        {
            type: "table",
            table: {
                headers: ["Signal", "Stale Profile (500 Old Reviews)", "Fresh Profile (Steady Weekly Velocity)"],
                rows: [
                    ["Buyer Confidence", "Shoppers ask 'Are they still good?'", "Immediate proof of current service quality"],
                    ["Google Map Pack", "Weakening prominence signal", "Strong active-business prominence (/blog/how-reviews-impact-local-map-pack-ranking)"],
                    ["Ask Maps & AI Overviews", "Outdated context; fewer citations", "Fresh semantic data for AI recommendations"],
                    ["Negative Review Buffer", "One 1-star sits on top for months", "New 5-stars push older issues down fast"],
                    ["Spam Filter Safety", "Risky if followed by sudden bursts", "Natural, predictable cadence"],
                ],
            },
        },
        {
            type: "image",
            image: {
                src: "/images/blog/review_recency_velocity_2027.jpg",
                alt: "Business owner tracking steady weekly Google review velocity and recent 5-star timestamps on a laptop",
                width: 1200,
                height: 675,
                caption: "Consistent weekly review velocity signals active trust to both local shoppers and AI discovery engines.",
            },
        },
        { type: "h2", text: "2. How AI Search & Ask Maps Read Review Freshness" },
        {
            type: "p",
            text: "As covered in our Google Ask Maps & AI Overviews guide (/blog/google-ask-maps-ai-overviews-review-seo), Gemini-powered local answers synthesize recent review text to verify pricing transparency, turnaround speed, and cleanliness. Fresh, descriptive reviews give AI engines current evidence to recommend you over older, silent listings.",
        },
        { type: "h2", text: "3. Why Burst Campaigns Backfire (And What Velocity Works)" },
        {
            type: "ul",
            items: [
                "Avoid 'review sprints': Asking 200 past customers on one Friday afternoon creates an unnatural spike that Google's automated spam filters may suppress.",
                "Target 2–5 reviews per week: For most single-location businesses, steady weekly cadence beats quarterly blasts (see our 30-day review routine at /blog/how-to-get-50-google-reviews-in-30-days).",
                "Stay compliant every week: Invite every customer neutrally without incentives or gating (/blog/google-review-policy-update-2026).",
            ],
        },
        {
            type: "image",
            image: {
                src: "/images/blog/grid_based_local_rank_tracking_map.jpg",
                alt: "Geo-grid local rank tracking map showing Map Pack visibility lift from steady review recency",
                width: 1200,
                height: 675,
                caption: "Steady review recency helps expand Map 3-Pack visibility across surrounding neighborhoods.",
            },
        },
        { type: "h2", text: "4. How Zyene Reviews Automates Review Recency on Autopilot" },
        {
            type: "p",
            text: "Manual asking always fails during busy weeks—leaving 30-day gaps on your profile. Instead of paying $300+/month for Birdeye or Podium, Zyene Reviews keeps your weekly review velocity consistent from $29.99/month:",
        },
        {
            type: "ol",
            items: [
                "POS & CRM Auto-Triggers: Connect Square, Clover, or Zapier (/features/review-requests) so every completed visit triggers a compliant SMS or email invite automatically.",
                "SMS-First + Email-Fallback: Capture mobile buyers within hours while following up politely by email (/blog/is-sms-or-email-better-for-review-requests).",
                "Competitor Velocity Benchmarking: Track how many reviews top Map Pack rivals earn each month (/features/competitor-tracking) so you never fall behind.",
                "Instant AI Replies: Respond to every new review in seconds to reinforce active engagement.",
            ],
        },
        {
            type: "cta",
            text: "Stop relying on 2-year-old reviews. Automate steady weekly review velocity with Zyene Reviews starting at $29.99/month.",
            ctaLabel: "Try Zyene Reviews Free for 7 Days →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_review_recency_mid",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/pos_automated_review_trigger.jpg",
                alt: "Point of sale tablet triggering an automated Google review invite after customer checkout",
                width: 1200,
                height: 675,
                caption: "Automated checkout triggers eliminate review droughts during busy seasons.",
            },
        },
        {
            type: "cta",
            text: "Ready to keep fresh 5-star reviews arriving every week? Launch your 7-day free trial of Zyene Reviews in under 3 minutes.",
            ctaLabel: "Automate Your Review Velocity →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_review_recency_bottom",
        },
    ],
};

