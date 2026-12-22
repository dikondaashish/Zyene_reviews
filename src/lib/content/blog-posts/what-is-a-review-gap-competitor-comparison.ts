import type { BlogPostSource } from "@/lib/content/blog-types";
import { SIGNUP_URL } from "@/config/env";

export const whatIsAReviewGapCompetitorComparisonPost: BlogPostSource = {
    slug: "what-is-a-review-gap-competitor-comparison",
    title: "What Is a Review Gap? Compare Reviews With Competitors",
    excerpt:
        "Discover how to measure your Google review gap against top local Map Pack competitors across volume, star rating, and weekly recency—and close it with Zyene.",
    pillar: "local-seo",
    pillarLabel: "Local SEO",
    publishedAt: "2026-12-22",
    dateModified: "2026-12-22",
    author: { name: "Malcolm Thornton", role: "Competitive Intelligence & Local SEO Strategist" },
    metaTitle: "What Is a Review Gap? Compare Reviews With Competitors",
    metaDescription:
        "Learn what a review gap is in local SEO, how to benchmark volume, rating, and velocity against local competitors, and close the gap fast with Zyene Reviews.",
    keywords: [
        "what is a review gap", "how to compare reviews with local competitors",
        "google review gap analysis", "competitor review benchmarking",
        "local map pack review velocity", "closing google review gap",
        "competitor review tracking software", "zyene reviews competitor tracking",
    ],
    relatedSlugs: [
        "review-recency-why-new-reviews-matter",
        "how-reviews-impact-local-map-pack-ranking",
        "how-to-get-50-google-reviews-in-30-days",
    ],
    internalLinks: [
        { label: "Competitor Review Tracking", href: "/features/competitor-tracking" },
        { label: "Smart Review Insights & Sentiment", href: "/features/smart-insights" },
        { label: "Automated SMS & Email Review Requests", href: "/features/review-requests" },
        { label: "Local SEO & Map Pack Visibility", href: "/features/local-seo" },
        { label: "Review Recency: Why New Reviews Matter", href: "/blog/review-recency-why-new-reviews-matter" },
        { label: "How Reviews Impact Map Pack Ranking", href: "/blog/how-reviews-impact-local-map-pack-ranking" },
        { label: "How to Get 50 Google Reviews in 30 Days", href: "/blog/how-to-get-50-google-reviews-in-30-days" },
        { label: "Spot & Report Fake Competitor Reviews", href: "/blog/how-to-spot-report-fake-competitor-reviews" },
        { label: "Free Reputation Score Checker", href: "/tools/reputation-score-checker" },
        { label: "Transparent Pricing (Starts at $29.99/mo)", href: "/pricing" },
    ],
    faqs: [
        {
            question: "What is a review gap in local SEO?",
            answer: "A review gap is the measurable difference between your business's Google review profile and the top three Google Map Pack competitors in your service area—across total review count, average star rating, monthly review velocity, and service-specific keywords.",
        },
        {
            question: "Do I need more total reviews than my top competitor to rank in the 3-Pack?",
            answer: "Not always. Google weighs review recency, category relevance, and proximity alongside total volume. Closing the weekly velocity gap—earning 3 to 5 fresh reviews per week—often lets a smaller profile outrank a stagnant competitor with hundreds of older reviews.",
        },
        {
            question: "How do I compare my Google reviews with local competitors?",
            answer: "Pick your top three Map Pack rivals for your main service keyword, record their total count, average rating, and how many reviews they earned in the last 30 days, and compare those numbers against your own—or track them automatically in Zyene Reviews.",
        },
        {
            question: "How fast can a business close a 50-review gap?",
            answer: "Never try to close a gap with a single blast, which can trigger Google spam filters. Instead, automate post-visit SMS and email requests to out-pace your competitor by 10 to 15 reviews per month steadily over 90 to 120 days.",
        },
        {
            question: "What is the best tool to track a competitor review gap automatically?",
            answer: "Zyene Reviews includes Competitor Tracking on its base $29.99/month Starter plan—monitoring rival rating changes and review velocity alongside automated SMS/email review requests so you can close the gap without $125–$449/month enterprise tools.",
        },
    ],
    body: [
        {
            type: "summary",
            text: "Direct Answer: A review gap is the difference between your Google reviews and the top three local Map Pack competitors across four metrics: total count, average star rating, monthly review velocity (recency), and descriptive service keywords. Benchmark your top three rivals over the past 30 days, avoid risky review bursts, and use Zyene Reviews ($29.99/month) to track competitor velocity while automating steady SMS/email requests that close the gap.",
        },
        {
            type: "p",
            text: "Many local business owners assume they are losing Google Maps calls because a competitor has 'better SEO.' More often, a quick search reveals a review gap: your rival has 180 reviews at 4.8 stars with four posted this week, while your profile sits at 48 reviews at 4.4 stars with nothing new in two months.",
        },
        { type: "h2", text: "1. The 4 Dimensions of a Local Review Gap" },
        {
            type: "p",
            text: "Total star count is only one piece of the puzzle. Compare your profile against the top three Google 3-Pack listings across all four dimensions:",
        },
        {
            type: "table",
            table: {
                headers: ["Gap Dimension", "How to Measure It", "Why It Matters for Clicks & SEO"],
                rows: [
                    ["1. Volume Gap", "Leader total reviews minus your total reviews", "Signals established social proof to local shoppers"],
                    ["2. Velocity Gap (Recency)", "Leader's last-30-day reviews vs. yours", "Drives Map Pack freshness & AI search citations (/blog/review-recency-why-new-reviews-matter)"],
                    ["3. Star Rating Gap", "Leader rating (e.g. 4.8) minus your rating (e.g. 4.3)", "Shoppers filter out listings below 4.5 stars"],
                    ["4. Keyword / Context Gap", "Service terms inside rival reviews ('same-day', 'brake repair')", "Feeds Google Maps & Ask Maps recommendations"],
                ],
            },
        },
        {
            type: "image",
            image: {
                src: "/images/blog/review_gap_competitor_benchmark_2027.jpg",
                alt: "Business owner comparing Google review count, star rating, and weekly velocity against local competitors on a laptop",
                width: 1200,
                height: 675,
                caption: "Benchmarking total count, rating, and 30-day velocity reveals exactly where your profile trails local 3-Pack leaders.",
            },
        },
        { type: "h2", text: "2. How to Run a 10-Minute Competitor Review Audit" },
        {
            type: "ol",
            items: [
                "Search your primary 'service + city' keyword in an incognito window and list the top 3 Map Pack competitors.",
                "Record each competitor's total review count, average rating, and the number of reviews posted in the last 30 days (sort by 'Newest').",
                "Watch for abnormal spikes: if a rival suddenly added 40 five-star reviews overnight, see how to spot and report fake competitor reviews (/blog/how-to-spot-report-fake-competitor-reviews).",
                "Run your own domain through our free Reputation Score Checker (/tools/reputation-score-checker) to establish your baseline.",
            ],
        },
        { type: "h2", text: "3. How to Close Your Review Gap Without Triggering Spam Filters" },
        {
            type: "p",
            text: "Once you know your rival earns 8 reviews per month, set a realistic catch-up target of 15–20 authentic reviews per month—never 80 in one weekend. Follow our 30-day review workflow (/blog/how-to-get-50-google-reviews-in-30-days) and review our Map Pack ranking guide (/blog/how-reviews-impact-local-map-pack-ranking) to build steady momentum safely.",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/grid_based_local_rank_tracking_map.jpg",
                alt: "Local SEO geo-grid rank tracking map showing Map Pack rankings improving as review gaps close",
                width: 1200,
                height: 675,
                caption: "Closing your weekly velocity gap lifts Map 3-Pack pins across surrounding neighborhoods.",
            },
        },
        { type: "h2", text: "4. Why Zyene Reviews Is the #1 Tool to Track & Close Review Gaps" },
        {
            type: "p",
            text: "Most platforms lock competitor tracking behind $125/month Pro tiers (NiceJob) or separate add-ons (GatherUp Review Defense). Zyene Reviews includes Competitor Tracking on its $29.99/month Starter plan—pairing rival alerts with automated requests to close the gap fast:",
        },
        {
            type: "ul",
            items: [
                "Live Competitor Tracking (/features/competitor-tracking): Monitor local rival rating shifts and monthly review velocity from one dashboard.",
                "Automated SMS & Email Invites (/features/review-requests): Connect Square, Clover, or Zapier so every customer gets a compliant invite automatically.",
                "Feedback Shield + AI Replies (/features/smart-insights): Catch negative experiences privately to lift your star rating while replying to 100% of public reviews.",
            ],
        },
        {
            type: "cta",
            text: "See how you stack up against local competitors—track rival review velocity and automate 5-star requests from $29.99/month with Zyene Reviews.",
            ctaLabel: "Try Zyene Reviews Free for 7 Days →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_review_gap_mid",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/pos_automated_review_trigger.jpg",
                alt: "Point of sale tablet automating post-checkout Google review requests to close competitor gaps",
                width: 1200,
                height: 675,
                caption: "Automated checkout triggers turn everyday transactions into consistent weekly velocity that closes competitor gaps.",
            },
        },
        {
            type: "cta",
            text: "Ready to close your local review gap on autopilot? Start your 7-day free trial of Zyene Reviews in under 3 minutes.",
            ctaLabel: "Close Your Review Gap With Zyene →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_review_gap_bottom",
        },
    ],
};
