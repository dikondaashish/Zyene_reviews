import type { BlogPostSource } from "@/lib/content/blog-types";
import { SIGNUP_URL } from "@/config/env";

export const howToSpotReportFakeCompetitorReviewsPost: BlogPostSource = {
    slug: "how-to-spot-report-fake-competitor-reviews",
    title: "Spot & Report Fake Reviews on a Competitor's Profile",
    excerpt:
        "How to identify purchased 5-star bursts, bot accounts, and conflict-of-interest reviews on a competitor's Google listing—plus how to report them properly.",
    pillar: "reputation-management",
    pillarLabel: "Reputation Management",
    publishedAt: "2026-12-18",
    dateModified: "2026-12-18",
    author: { name: "Hannah Morales", role: "Trust & Safety & Competitive SEO Analyst" },
    metaTitle: "Spot & Report Fake Reviews on a Competitor's Profile",
    metaDescription:
        "Learn how to spot and report fake 5-star reviews on a competitor's Google Business Profile, track rival review spikes with Zyene Reviews, and stay compliant.",
    keywords: [
        "how to spot fake reviews on a competitor profile", "report fake competitor google reviews",
        "competitor buying fake google reviews", "google business redressal complaint form",
        "fake 5 star reviews competitor", "google fake engagement policy",
        "competitor review monitoring", "zyene reviews competitor tracking",
    ],
    relatedSlugs: [
        "how-to-handle-fake-google-reviews",
        "google-review-policy-update-2026",
        "review-recency-why-new-reviews-matter",
    ],
    internalLinks: [
        { label: "How to Handle Fake Google Reviews", href: "/blog/how-to-handle-fake-google-reviews" },
        { label: "Google Review Policy Update 2026", href: "/blog/google-review-policy-update-2026" },
        { label: "Review Recency: Why New Reviews Matter", href: "/blog/review-recency-why-new-reviews-matter" },
        { label: "Can You Delete a Google Review?", href: "/blog/can-you-delete-a-google-review" },
        { label: "Why Are My Google Reviews Not Showing Up?", href: "/blog/why-are-my-google-reviews-not-showing-up" },
        { label: "Competitor Tracking & Spike Alerts", href: "/features/competitor-tracking" },
        { label: "Local SEO & Map Pack Insights", href: "/features/local-seo" },
        { label: "Automated Review Request Software", href: "/features/review-requests" },
        { label: "Reputation Score Checker Tool", href: "/tools/reputation-score-checker" },
        { label: "Transparent Pricing (Starts at $29.99/mo)", href: "/pricing" },
    ],
    faqs: [
        {
            question: "How can you tell if a competitor has fake Google reviews?",
            answer: "Look for pattern clusters rather than a single review: sudden 5-star spikes overnight, reviewer profiles with 1–3 total reviews posted in unrelated cities on the same day, copy-pasted phrasing, or reviews left by employees and family members.",
        },
        {
            question: "How do I report fake reviews on a competitor's Google Business Profile?",
            answer: "For isolated posts, click the three dots on the review in Google Maps and choose 'Report review' under Fake Engagement or Conflict of Interest. For coordinated review-buying bursts, document profile URLs and submit Google's Business Redressal Complaint Form.",
        },
        {
            question: "Does Google tell you the outcome of a Business Redressal Complaint?",
            answer: "Google sends a confirmation receipt when you submit the Business Redressal Complaint Form, though privacy rules mean Google typically does not share specific enforcement details. Watch the competitor's listing over 1 to 3 weeks for bulk removals or warning banners.",
        },
        {
            question: "Should I leave a negative review on a competitor who buys fake reviews?",
            answer: "Never. Posting retaliatory reviews on a competitor's listing violates Google's Conflict of Interest and Fake Engagement policies and can put your own Google Business Profile at risk of restrictions.",
        },
        {
            question: "How does Zyene Reviews help businesses compete against rivals with fake reviews?",
            answer: "Zyene Reviews combines automated Competitor Tracking (to spot abnormal rival rating and volume spikes early) with compliant SMS/email review requests starting at $29.99/month—so you build authentic weekly review velocity that outperforms dishonest listings.",
        },
    ],
    body: [
        {
            type: "summary",
            text: "Direct Answer: To spot fake reviews on a competitor's Google Business Profile, look for unnatural review bursts, one-review accounts posting across distant cities, repetitive phrasing, or employee conflicts of interest. Flag individual posts on Google Maps, submit bulk evidence through Google's Business Redressal Complaint Form, never retaliate, and use Zyene Reviews ($29.99/mo) to monitor competitor spikes while building steady, authentic review velocity.",
        },
        {
            type: "p",
            text: "Few things frustrate local business owners more than earning every 5-star review honestly, only to watch a nearby competitor jump 40 reviews over a single weekend and climb into the Google Map 3-Pack. While Google's AI spam filters catch many automated bursts, coordinated review farms and employee self-reviews still slip through—until someone documents the pattern properly.",
        },
        { type: "h2", text: "1. 5 Red Flags That Expose Fake Competitor Reviews" },
        {
            type: "p",
            text: "One enthusiastic 5-star review proves nothing. Instead, audit a competitor's profile sorted by 'Newest' for five verifiable signals of Fake Engagement:",
        },
        {
            type: "table",
            table: {
                headers: ["Red Flag", "What to Look For", "Google Policy Violated"],
                rows: [
                    ["Overnight Volume Spike", "15–50 five-star reviews in 48 hours after months of silence", "Fake Engagement (artificial bursts)"],
                    ["Cross-City Bot Trails", "Reviewer accounts with 2–4 reviews across unrelated states on the same day", "Fake Engagement (non-genuine visits)"],
                    ["Templated Wording", "Multiple accounts repeating identical awkward phrases or keywords", "Coached / automated spam"],
                    ["Employee / Family Links", "Staff, owners, or relatives praising their own shop", "Conflict of Interest"],
                    ["Incentive Mentions", "Reviewers writing 'got 10% off for posting this'", "Rating Manipulation (incentivized)"],
                ],
            },
        },
        {
            type: "image",
            image: {
                src: "/images/blog/spot_report_fake_competitor_reviews_2027.jpg",
                alt: "Business owner inspecting suspicious competitor review spikes and bot account patterns on a laptop",
                width: 1200,
                height: 675,
                caption: "Sorting rival profiles by newest reviews and checking reviewer histories quickly exposes coordinated bursts.",
            },
        },
        { type: "h2", text: "2. Step-by-Step: How to Report Fake Competitor Reviews" },
        {
            type: "ol",
            items: [
                "Document before flagging: Take dated screenshots of the competitor's review timestamps, reviewer profile links, and any repeated text—reviews may vanish or accounts may change names.",
                "Flag individual reviews on Google Maps: Open the review's three-dot menu, select 'Report review,' and choose 'Fake engagement' (spam/bots) or 'Conflict of interest' (staff/competitor).",
                "Submit Google's Business Redressal Complaint Form for patterns: When a rival has an obvious purchased burst, submit the Redressal Form with the competitor's Maps URL and your grouped evidence links.",
                "Never retaliate: Do not post 1-star warnings on the rival's listing or ask friends to flag from the same office IP—both violate Google's policies (/blog/google-review-policy-update-2026).",
            ],
        },
        {
            type: "warning",
            text: "Avoid submitting emotional paragraphs. Keep your Business Redressal notes strictly factual—list reviewer profile URLs, matching dates, and verifiable policy breaches.",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/flagging_google_review_dispute.jpg",
                alt: "Business owner documenting policy violations and submitting an official Google review report",
                width: 1200,
                height: 675,
                caption: "Factual evidence logs make both Maps flags and Business Redressal complaints far more actionable.",
            },
        },
        { type: "h2", text: "3. Spot Rival Spikes Early & Outrank Them Cleanly With Zyene Reviews" },
        {
            type: "p",
            text: "Reporting fake reviews takes patience—and if you are dealing with fake attacks on your own profile too, see our guide on how to handle fake Google reviews (/blog/how-to-handle-fake-google-reviews). The fastest way to protect your leads in the meantime is pairing competitor monitoring with authentic weekly review velocity (/blog/review-recency-why-new-reviews-matter).",
        },
        {
            type: "p",
            text: "Zyene Reviews is the #1 value platform for local businesses competing in tough Map Packs starting at $29.99/month: Competitor Tracking (/features/competitor-tracking) alerts you when nearby rivals post sudden rating or volume spikes, while automated SMS and email review requests (/features/review-requests) keep your own fresh 5-star reviews arriving every week.",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/grid_based_local_rank_tracking_map.jpg",
                alt: "Local Map Pack geo-grid showing authentic review velocity outranking dishonest competitors",
                width: 1200,
                height: 675,
                caption: "Monitoring competitor velocity alongside steady, authentic customer invites keeps your Map Pack visibility resilient.",
            },
        },
        {
            type: "cta",
            text: "Track local competitor review spikes and automate compliant Google reviews from $29.99/month with Zyene Reviews.",
            ctaLabel: "Try Zyene Reviews Free for 7 Days →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_fake_competitor_reviews_bottom",
        },
    ],
};

