import type { BlogPostSource } from "@/lib/content/blog-types";
import { SIGNUP_URL } from "@/config/env";
import { BEST_LOCAL_SEO_TOOLS_DETAILS } from "@/lib/content/blog-best-local-seo-tools-details";

export const BEST_LOCAL_SEO_TOOLS_BODY_PART_2: BlogPostSource["body"] = [
    ...BEST_LOCAL_SEO_TOOLS_DETAILS,
    {
        type: "h2",
        text: "Citation & NAP Management Tools",
    },
    {
        type: "p",
        text: "Conflicting phone numbers, old addresses, or duplicate listings across directories make it harder for search engines to trust your business data—especially after a move, rebrand, or phone-number change. Citation tools fall into two camps: automated API/aggregator sync and manual citation cleanup.",
    },
    {
        type: "ul",
        items: [
            "**Moz Local:** Distributes and syncs your business details to major data aggregators and directories automatically while an active subscription runs. Keep in mind that some aggregator networks can revert or stop pushing updates if you cancel an active sync subscription.",
            "**Whitespark:** Known for manual citation discovery and cleanup services, especially for industry-specific directories (home services, legal, medical, hospitality) where automated aggregators don't reach. Because you own the claimed listings directly, one-time cleanups stay in place without an ongoing monthly lock-in.",
        ],
    },
    {
        type: "h2",
        text: "Review Management Software",
    },
    {
        type: "p",
        text: "High map visibility only converts into calls if your profile shows recent, trustworthy customer feedback. Review management tools automate post-service invitations, centralize incoming reviews, and help you draft timely replies (which should always be reviewed before posting).",
    },
    {
        type: "ul",
        items: [
            "**Zyene Reviews (Our Product):** Focuses on automated SMS, email, link, and QR review requests, a private feedback path for service recovery, AI-assisted reply drafts (reviewed before posting, with optional automatic Google replies), competitor tracking, and Google Business Profile search-term insights. Starter is **$29.99/month** for one location (as of November 2026; 7-day trial, card required). See our [AI review response software comparison](/blog/best-review-response-generator-tools).",
            "**NiceJob:** Built with native integrations for home-service tools like Jobber, Housecall Pro, QuickBooks, and FieldPulse. Starter is **$95/month** (as of December 2026; 14-day trial, no card required); AI-written replies and competitor tracking are on Pro (**$135/month**, as of December 2026).",
            "**GatherUp:** Monitors 100+ review sites and includes NPS surveys alongside AI-crafted replies. **$124/month** for one location, or **$99/month** on an annual plan (as of December 2026; 14-day trial, no card required).",
        ],
    },
    {
        type: "image",
        image: {
            src: "/images/blog/pos_automated_review_trigger.jpg",
            alt: "Point of sale tablet sending automated review invitation immediately after transaction",
            width: 1200,
            height: 675,
            caption: "Automating review invitations after completed jobs keeps fresh feedback coming in consistently.",
        },
    },
    {
        type: "h2",
        text: "Local Keyword Research & On-Page Local SEO Tools",
    },
    {
        type: "p",
        text: "Even the best Google Business Profile setup needs service and city pages on your website that match how local buyers search. Use a mix of free search data and lightweight on-page tools to cover both:",
    },
    {
        type: "ul",
        items: [
            "**Google Search Console + Google Autocomplete (Free):** Reveals the exact city, neighborhood, and \"near me\" service queries already triggering impressions for your site.",
            "**Semrush or Ahrefs (Keyword & Competitor Research):** Shows local search volume, keyword difficulty, and which service pages local competitors rank for.",
            "**Schema & Technical Audit Tools:** Validates `LocalBusiness` and `FAQPage` structured data, mobile speed, and click-to-call usability on location pages.",
        ],
    },
    {
        type: "h2",
        text: "Google Business Profile Management & Free Tools to Start With",
    },
    {
        type: "p",
        text: "Before paying for any third-party software, set up and use the free core stack properly:",
    },
    {
        type: "ul",
        items: [
            "**Google Business Profile (Free):** Controls your primary categories, services, hours, photos, Q&A, and review replies. Follow our [Google Business Profile optimization checklist](/blog/google-business-profile-optimization-checklist) to cover every field.",
            "**Google Search Console (Free):** Shows the exact non-branded queries bringing impressions and clicks to your website and local landing pages.",
            "**Google Analytics 4 (Free):** Tracks phone clicks, form submissions, and booking actions from organic and local traffic.",
            "**Zyene Free Tools (Free):** Generate a direct customer review link with our [Google review link generator](/tools/review-link-generator) or run a quick audit with our [reputation score checker](/tools/reputation-score-checker).",
        ],
    },
    {
        type: "h2",
        text: "What Should You Look for in Online Local SEO Software?",
    },
    {
        type: "p",
        text: "Modern online local SEO software runs entirely in your browser, so you do not need desktop downloads or spreadsheets to manage your Google Business Profile, citations, and reviews across locations. Because everything syncs in the cloud, your team can log in from any device to check neighborhood rankings, respond to customer feedback, and spot listing errors before they cost you calls.",
    },
    {
        type: "p",
        text: "When comparing browser-based platforms, focus on four practical features:",
    },
    {
        type: "ul",
        items: [
            "**Automated profile and review sync:** Pulls new Google, Facebook, and Yelp reviews into one inbox and alerts you when hours or links break.",
            "**Neighborhood geo-grid tracking:** Checks how your business ranks across local GPS pins rather than a single citywide average.",
            "**Transparent, per-location pricing:** Lets a single-location owner start small without an annual agency contract.",
            "**Built-in review workflows:** Pairs search visibility with SMS, email, and QR review requests so higher rankings turn into booked jobs.",
        ],
    },
    {
        type: "h2",
        text: "AI Search Visibility Tools",
    },
    {
        type: "p",
        text: "As more customers ask AI assistants for local business recommendations, AI systems pull from the same underlying signals: consistent business entity data across directories, clear service descriptions on your website, structured `LocalBusiness` and `FAQPage` schema, and fresh customer reviews. Dedicated AI visibility trackers can check whether your business is mentioned in AI answers for local prompts, though no tool can guarantee AI citations.",
    },
    {
        type: "p",
        text: "Before paying for an AI visibility add-on, make sure your site clearly states your services, service areas, hours, and verified contact details in plain crawlable text—start with our [local SEO audit checklist](/resources/local-seo-checklist) and [Google Maps local SEO playbook](/blog/ranking-higher-on-google-maps-local-seo-playbook).",
    },
    {
        type: "h2",
        text: "How to Choose by Budget",
    },
    {
        type: "ul",
        items: [
            "**$0 Starter Stack:** Google Business Profile + Google Search Console + GA4 + Zyene's free [review link generator](/tools/review-link-generator) and [reputation score checker](/tools/reputation-score-checker). Ideal for brand-new businesses learning the basics.",
            "**Lean Single-Location Stack:** Free Google tools + a dedicated review platform such as Zyene Reviews Starter (**$29.99/month**, as of November 2026) + occasional pay-as-you-go geo-grid spot checks. This covers review generation, AI-assisted reply drafts, and neighborhood visibility without agency overhead.",
            "**Multi-Location or Agency Stack:** An all-in-one reporting suite (such as BrightLocal) paired with dedicated citation cleanup and per-location review workflows. Look for per-location pricing that stays predictable as you add locations.",
        ],
    },
    {
        type: "h2",
        text: "Common Local SEO Tool Mistakes to Avoid",
    },
    {
        type: "ul",
        items: [
            "**Buying overlapping subscriptions:** Don't pay for two platforms that both charge for basic GBP posting or duplicate rank checks.",
            "**Paying for citation tools before fixing GBP:** No directory sync compensates for wrong primary categories, incomplete services, or an unverified Google Business Profile.",
            "**Chasing single-point citywide rankings:** A #1 rank at city hall doesn't mean customers three miles away see you—use neighborhood grid checks instead.",
            "**Auto-posting AI content without review:** Always review AI-drafted replies and service descriptions before publishing so nothing inaccurate goes live.",
        ],
    },
    {
        type: "cta",
        ctaLabel: "Explore Zyene Local SEO & Review Tools →",
        ctaHref: SIGNUP_URL,
    },
];

