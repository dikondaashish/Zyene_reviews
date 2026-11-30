import type { BlogPostSource } from "@/lib/content/blog-types";
import { EMBED_REVIEWS_BODY_PART_2 } from "./how-to-embed-google-reviews-on-website-sections";

export const howToEmbedGoogleReviewsOnWebsitePost: BlogPostSource = {
    slug: "how-to-embed-google-reviews-on-website",
    title: "How to Embed Google Reviews on Your Website (Free & Fast in 2026)",
    excerpt:
        "Display live 5-star Google reviews on WordPress, Wix, Webflow, or Shopify. Compare widgets, API scripts, and badges to boost conversion rates without hurting page speed.",
    pillar: "google-reviews",
    pillarLabel: "Google Reviews",
    publishedAt: "2026-10-19",
    dateModified: "2026-11-30",
    author: { name: "Karthik", role: "Founder" },
    metaTitle: "How to Embed Google Reviews on Your Website (2026)",
    metaDescription:
        "Learn how to embed Google reviews on WordPress, Wix, Squarespace, or HTML. Compare widgets, API embeds, and static badges to boost website conversion rates.",
    keywords: [
        "how to embed google reviews on website",
        "embed google reviews free",
        "google reviews widget for website",
        "add google reviews to wordpress",
        "google reviews badge html",
        "embed google reviews on webflow wix",
    ],
    relatedSlugs: [
        "why-google-reviews-matter-in-2026",
        "how-to-get-a-google-review-link",
        "how-to-create-a-google-review-qr-code",
        "how-to-respond-to-a-positive-review",
    ],
    internalLinks: [
        { label: "Google Review Widgets", href: "/features/review-widgets" },
        { label: "Embed Review Widgets Guide", href: "/help/integrations/embedding-review-widgets" },
        { label: "Free Google Review Link Generator", href: "/tools/review-link-generator" },
        { label: "Google Review Link Guide", href: "/blog/how-to-get-a-google-review-link" },
        { label: "GBP Verification Guide", href: "/blog/google-business-profile-verification-guide" },
        { label: "Why Google Reviews Aren't Showing Up", href: "/blog/why-are-my-google-reviews-not-showing-up" },
        { label: "Review Collection Features", href: "/features/review-collection" },
        { label: "Positive review response examples", href: "/blog/how-to-respond-to-a-positive-review" },
        { label: "Zyene Reviews Pricing", href: "/pricing" },
    ],
    faqs: [
        {
            question: "Can I embed Google reviews on my website for free?",
            answer: "Yes. You can manually copy review quotes into your HTML, use the Google Places API within your Google Cloud free usage tier, or use reputation software that includes an embeddable widget. Standalone widget plugins typically charge a monthly fee or add branding on free tiers—check current pricing before installing.",
        },
        {
            question: "Does embedding Google reviews slow down website speed?",
            answer: "Heavy JavaScript plugins can hurt Core Web Vitals (INP and LCP). Modern review widgets use asynchronous script loading or lazy-loaded iframes to render testimonials without delaying your main thread.",
        },
        {
            question: "Do embedded reviews update automatically when new reviews come in?",
            answer: "Yes, when using a dynamic widget connected via Google Business Profile sync (like Zyene Reviews). Manual copy-paste HTML blocks or static screenshots never update unless edited by hand.",
        },
        {
            question: "Can I filter out negative reviews from showing on my website widget?",
            answer: "Yes. Reputation platforms allow you to set display rules, such as showing only reviews with 4 or 5 stars, while still letting customers click through to your full public Google Maps listing.",
        },
        {
            question: "Can I add Google reviews to WordPress, Webflow, and Squarespace?",
            answer: "Yes. All modern CMS platforms support embedding custom HTML or script snippets. Simply paste the embed code into an HTML block, custom embed element, or footer script section.",
        },
        {
            question: "Why does the Google Places API only show 5 reviews?",
            answer: "Google's Places API currently returns up to 5 reviews per location by default in Place Details responses, sorted by Google's relevance or newest order. If you want to display more than 5 reviews or filter across your full review history, you will need a Google Business Profile-connected widget or platform that syncs your account directly.",
        },
        {
            question: "Will embedding Google reviews give my site star ratings in Google search results?",
            answer: "Not automatically. Google's current Review Snippet structured-data guidelines restrict self-serving review rich results for LocalBusiness and Organization pages when reviews are syndicated from third-party platforms. Embedded reviews are primarily for on-page visitor trust and conversions rather than SERP star snippets.",
        },
        {
            question: "How do I embed Google reviews on a plain HTML website?",
            answer: "Open your HTML file, place the widget container element where you want reviews to appear inside the <body> tag, and paste the async <script> tag right before the closing </body> tag. Save and upload the file to your host.",
        },
    ],
    body: [
        {
            type: "summary",
            text: "To embed Google reviews on your website: Verify your Google Business Profile and note your Place ID, choose between a dynamic widget, the Google Places API, or static HTML, and paste the embed snippet into WordPress, Wix, Squarespace, Shopify, Webflow, or plain HTML.",
        },
        {
            type: "p",
            text: "Adding live Google reviews to your homepage or service pages helps prospective customers verify your reputation without leaving your site. When visitors see real reviewer names, dates, and star ratings next to your primary call to action, they have fewer unanswered questions before booking or buying. Manual screenshots look dated quickly and cannot be read by screen readers or search engines. Here is how to embed dynamic, auto-updating Google reviews cleanly on any website."
        },
        {
            type: "h2",
            text: "Does Google Have a Built-In \"Embed Reviews\" Button?"
        },
        {
            type: "p",
            text: "No. While Google Maps lets you copy an `<iframe>` to embed a map pin or directions, Google Business Profile does not provide a native, auto-updating review feed you can paste onto a website."
        },
        {
            type: "p",
            text: "To add Google reviews to your website, you have to choose one of three paths: use an auto-syncing [Google review widget](/features/review-widgets), pull up to 5 reviews with the Google Places API, or add static HTML quotes by hand. If you already use Zyene Reviews, you can follow our [widget installation help guide](/help/integrations/embedding-review-widgets) to copy your embed snippet in under two minutes."
        },
        {
            type: "h2",
            text: "3 Methods to Embed Google Reviews (Ranked)"
        },
        {
            type: "ol",
            items: [
                "**Dynamic Review Widgets (Best for most businesses):** A lightweight embed code that syncs with your Google Business Profile. It updates automatically as new reviews arrive, supports star-rating filters, and adapts to your site layout.",
                "**Google Places API (Best for custom developer builds):** Pulls raw review JSON directly from Google Cloud. Requires an API key, billing setup, server-side caching, and currently returns up to 5 reviews per location.",
                "**Manual HTML Block (Zero-JS fallback):** Hardcoding selected review quotes directly in your page markup. Great for zero-JavaScript performance, but requires manual updates whenever new reviews come in."
            ]
        },
        {
            type: "image",
            image: {
                src: "/images/blog/embed_google_reviews.jpg",
                alt: "MacBook Pro displaying a modern website with an embedded five-star Google customer review carousel widget",
                width: 1200,
                height: 675,
                caption: "Live review carousels build immediate buyer trust directly on high-conversion landing pages."
            }
        },
        {
            type: "h2",
            text: "Comparison: Review Embed Options"
        },
        {
            type: "table",
            table: {
                headers: ["Feature", "Zyene Live Widget", "Standalone Widget Plugin", "Google Places API"],
                rows: [
                    ["Setup Complexity", "Low (Paste Embed Code)", "Medium (App or Plugin Install)", "High (API Keys & Backend Code)"],
                    ["Auto-Sync New Reviews", "Yes (Connected Profile Sync)", "Yes (Periodic Sync)", "Yes (Currently 5-Review Limit)"],
                    ["Star Filter (e.g. 4+ Stars)", "Yes", "Usually Paid Tiers", "Manual Code Filter"],
                    ["Core Web Vitals Impact", "Low (Async & Lazy)", "Varies (Watch Heavy Scripts)", "Minimal (When Server-Cached)"],
                    ["Price", "Included in Zyene Plans", "Paid plugins usually charge a monthly fee; check current pricing", "Google Cloud pay-per-request (check current pricing)"]
                ]
            }
        },
        {
            type: "h2",
            text: "Prerequisites: Verified Profile and Google Place ID"
        },
        {
            type: "p",
            text: "Before any widget or API script can pull your reviews, your listing must be verified and publicly visible on Google Search and Google Maps. If your listing is still unverified or pending review, follow our [Google Business Profile verification guide](/blog/google-business-profile-verification-guide) first."
        },
        {
            type: "p",
            text: "Most embed tools and the Google Places API identify your location using your **Google Place ID**—a unique alphanumeric string tied to your business listing. You can look it up in seconds using Google's official Place ID Finder or extract it while setting up your review request URL in our [Google review link guide](/blog/how-to-get-a-google-review-link). If you run a service-area business with a hidden street address, searching by business name in a widget picker can sometimes fail; having your Place ID ready solves that."
        },
        {
            type: "h2",
            text: "How a Copy-Paste HTML Widget Embed Works"
        },
        {
            type: "p",
            text: "If you use a reputation platform or review widget builder, the workflow follows the same pattern across every website builder:"
        },
        {
            type: "ol",
            items: [
                "**Connect your location:** Authorize your Google Business Profile or enter your Place ID so the tool can fetch your public reviews.",
                "**Choose layout and filters:** Pick a carousel, grid, or compact badge, set a minimum star threshold if desired, and match your site's font and background.",
                "**Copy the two-part HTML snippet:** Most lightweight widgets give you a container element (placed where reviews should render) and an asynchronous `<script>` tag."
            ]
        },
        {
            type: "p",
            text: "For illustration only, a standard copy-paste widget embed looks like this generic example (replace with the actual snippet from your widget provider):"
        },
        {
            type: "callout",
            text: "`<div id=\"google-reviews-widget\" data-place-id=\"YOUR_PLACE_ID\"></div>`\n`<script async src=\"https://example.com/widget.js\"></script>`"
        },
        {
            type: "p",
            text: "The `async` attribute tells the browser to download the script in the background without blocking your page text or hero image from rendering."
        },
        {
            type: "h2",
            text: "How to Embed Google Reviews for Free with HTML & CSS (Copy-Paste Template)"
        },
        {
            type: "p",
            text: "If you want a zero-cost, zero-JavaScript way to add Google reviews to your website, you can paste a clean HTML card directly into a Custom HTML block and link back to your public Google Maps listing:"
        },
        {
            type: "callout",
            text: "`<blockquote class=\"google-review-card\">\n  <p>\"Fast service and clear pricing—fixed our issue the same afternoon.\"</p>\n  <footer>— <strong>Alex M.</strong> · 5/5 on <a href=\"YOUR_GOOGLE_MAPS_LINK\" target=\"_blank\" rel=\"noopener noreferrer\">Google</a></footer>\n</blockquote>`"
        },
        {
            type: "p",
            text: "Unlike screenshots, semantic HTML stays sharp on every screen, works with screen readers, and lets search engines read the text. Keep the quote exact and update it periodically as new reviews arrive."
        },
        ...EMBED_REVIEWS_BODY_PART_2
    ]
};
