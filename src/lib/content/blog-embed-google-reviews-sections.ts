import type { BlogPostSource } from "@/lib/content/blog-types";
import { SIGNUP_URL } from "@/config/env";

export const EMBED_REVIEWS_BODY_PART_2: BlogPostSource["body"] = [
    {
        type: "h2",
        text: "Embedding via the Google Places API (For Developers)"
    },
    {
        type: "p",
        text: "If you prefer full control over markup and styling without third-party scripts, you can fetch reviews using Google's official [Places API Place Details documentation](https://developers.google.com/maps/documentation/places/web-service/place-details). Keep four practical constraints in mind before choosing the API route:"
    },
    {
        type: "ul",
        items: [
            "**API key & Google Cloud billing:** You must create a project in Google Cloud Console, enable the Places API, attach a billing account, and restrict your API key so unauthorized sites cannot consume your quota.",
            "**Current 5-review limit:** Google's Places API currently returns up to 5 reviews per Place Details request. It does not paginate through your entire review history—for that, you need an authenticated Google Business Profile API integration.",
            "**Server-side caching is essential:** Never call the Places API directly from client-side JavaScript on every visitor page load. Fetch the JSON on your server or via a scheduled job, cache it (for example, once every 12 to 24 hours), and render the cached reviews as native HTML.",
            "**Required attribution:** Google Maps Platform terms require displaying the reviewer's name and Google attribution alongside API-sourced content."
        ]
    },
    {
        type: "h2",
        text: "Step-by-Step: Embedding on Your CMS"
    },
    {
        type: "p",
        text: "Once you have your widget code or cached HTML snippet, here is where to paste it on the most common website platforms."
    },
    {
        type: "h3",
        text: "WordPress (Gutenberg, Elementor, and Classic Editor)"
    },
    {
        type: "ul",
        items: [
            "**Gutenberg (Block Editor):** Click the **+** icon where you want reviews to appear, search for **Custom HTML**, paste your embed code, and click **Preview** to confirm it renders.",
            "**Elementor:** Drag the **HTML** widget from the left panel into your section, paste the snippet into the HTML Code box, and update the page.",
            "**Classic Editor:** Switch from the **Visual** tab to the **Text** tab before pasting. Pasting `<script>` tags into Visual mode escapes the brackets and displays raw code on the page."
        ]
    },
    {
        type: "h3",
        text: "Wix"
    },
    {
        type: "p",
        text: "In the Wix Editor, click **Add Elements (+) → Embed Code → Popular Embeds → Embed HTML**. Paste your snippet into the code box and click **Apply**. Resize the HTML container generously in both desktop and mobile views so star ratings and long reviews are not clipped inside a tight scrollbar."
    },
    {
        type: "h3",
        text: "Squarespace"
    },
    {
        type: "p",
        text: "Edit the page section, click **Add Block**, and select **Code** (set the type to HTML and leave **Display Source** unchecked). Note that Squarespace restricts custom `<script>` execution on some plans; if a script-based widget does not render on your live site, check your plan's custom code support or use an iframe-compatible embed if your provider offers one."
    },
    {
        type: "h3",
        text: "Shopify, Webflow, and Plain HTML"
    },
    {
        type: "ul",
        items: [
            "**Shopify:** Go to **Online Store → Themes → Customize**, click **Add section → Custom Liquid**, and paste your embed code. For a site-wide footer badge, you can add the script to `theme.liquid`.",
            "**Webflow:** Open the **Add Elements** panel, drag a **Code Embed** component onto your canvas inside a styled container `div`, paste your snippet, and publish to your staging or custom domain (custom scripts often do not execute inside the Designer preview).",
            "**Plain HTML:** Open your `.html` file, place the widget container `<div>` inside your `<body>` where the reviews belong, and paste the `<script async ...>` tag just before the closing `</body>` tag."
        ]
    },
    {
        type: "tip",
        text: "Place your review carousel or summary badge near your primary call-to-action button (such as 'Book Now' or 'Request an Estimate') on service and landing pages so visitors see social proof right before taking action."
    },
    {
        type: "h2",
        text: "Iframe vs. JavaScript Widget: Which Embed Type Should You Use?"
    },
    {
        type: "ul",
        items: [
            "**Async `<script>` widget (Recommended for most sites):** Inherits your site container cleanly, adapts height automatically without inner scrollbars, and stays lightweight when deferred.",
            "**`<iframe>` embed (Best fallback for restricted CMS plans):** Works on builders or Content Security Policy (CSP) setups that strip custom `<script>` tags. Use `loading=\"lazy\"` and set a generous height so review cards are not clipped."
        ]
    },
    {
        type: "h2",
        text: "Where to Place Google Reviews on Your Website for Higher Conversions"
    },
    {
        type: "p",
        text: "Adding Google reviews to a buried \"Testimonials\" page rarely moves conversion rates. Place your embedded reviews where visitors make a decision:"
    },
    {
        type: "ul",
        items: [
            "**Homepage (below the hero or services overview):** A compact carousel or rating badge builds immediate trust before visitors scroll away.",
            "**Service and location pages:** Filter your widget by rating or keyword so visitors on a specific service page see reviews that match what they are about to book.",
            "**Booking, quote, and contact pages:** Place a 3-card grid or floating rating badge right beside your \"Book Now\" or \"Request an Estimate\" button to reduce last-second hesitation.",
            "**Site-wide footer:** A lightweight floating or inline badge keeps your overall Google star rating visible on every page without cluttering the layout."
        ]
    },
    {
        type: "p",
        text: "If you want to send website visitors or recent customers straight to your Google review form too, pair your widget with a direct link from our [free Google review link generator](/tools/review-link-generator)."
    },
    {
        type: "h2",
        text: "Static Badges and Screenshots: What You Trade Off"
    },
    {
        type: "p",
        text: "Some businesses take screenshots of 5-star Google reviews and upload them as PNGs or JPEGs. While quick, screenshots carry real downsides: they cannot be read by screen readers, text inside images looks blurry on high-DPI screens, search engines cannot index the review copy, and dates quickly look outdated."
    },
    {
        type: "p",
        text: "If you want zero third-party JavaScript, hand-coded HTML testimonial blocks are a better static alternative than screenshots. Just remember that you are responsible for updating them manually whenever new reviews arrive, and you should link back to your Google profile so visitors know the quotes are real."
    },
    {
        type: "h2",
        text: "Google's Rules for Displaying Reviews on Your Site"
    },
    {
        type: "p",
        text: "When displaying Google reviews outside of Google Maps, follow Google's [Maps Platform Policies](https://developers.google.com/maps/documentation/places/web-service/policies) and basic trust practices:"
    },
    {
        type: "ul",
        items: [
            "**Keep review text intact:** Do not edit, rewrite, or alter a customer's wording to change its meaning.",
            "**Show proper attribution:** Include the Google attribution/logo and the reviewer's name as provided.",
            "**Link to your public profile:** Give visitors a clear link to read your full review history on Google Maps rather than presenting a closed, unverified list."
        ]
    },
    {
        type: "h2",
        text: "Do Embedded Google Reviews Help SEO? (Schema & Search Rules Explained)"
    },
    {
        type: "p",
        text: "Embedding Google reviews helps your site indirectly by keeping visitors on the page longer and improving conversion rates on key service pages. However, under Google's current [Review Snippet structured-data guidelines](https://developers.google.com/search/docs/appearance/structured-data/review-snippet), `LocalBusiness` and `Organization` pages are generally not eligible for star rich results in Google Search using self-serving or third-party syndicated reviews. Embed reviews for on-page buyer trust—not to chase SERP star snippets."
    },
    {
        type: "h2",
        text: "Protecting Page Speed & Core Web Vitals"
    },
    {
        type: "p",
        text: "Third-party review widgets are notorious for dragging down Google PageSpeed scores when they load bulky libraries or uncompressed avatars. Zyene Reviews widgets use asynchronous scripts and CSS-contained cards that help keep your Core Web Vitals green."
    },
    {
        type: "p",
        text: "Whether you use Zyene or another provider, apply three safeguards to protect **LCP**, **INP**, and **CLS**:"
    },
    {
        type: "ul",
        items: [
            "**Reserve space with `min-height`:** Set a minimum height on your widget wrapper in CSS so surrounding page sections do not jump downward when reviews finish loading (preventing Cumulative Layout Shift).",
            "**Defer below-the-fold widgets:** If your reviews sit halfway down the page, use `async` scripts or `loading=\"lazy\"` on iframes so they never compete with your hero image or headline.",
            "**Understand SEO and structured-data rules:** Under Google's current [Review Snippet structured-data guidelines](https://developers.google.com/search/docs/appearance/structured-data/review-snippet), `LocalBusiness` and `Organization` pages are generally not eligible for star rich results in Google Search using self-serving or third-party syndicated reviews. Embed reviews for on-page conversion and buyer trust—not to chase SERP stars."
        ]
    },
    {
        type: "h2",
        text: "Troubleshooting Common Embed Issues"
    },
    {
        type: "ul",
        items: [
            "**Raw HTML appears on the page:** You pasted the snippet into a visual/rich-text block instead of a Custom HTML or Code block.",
            "**Blank space where the widget should be:** Check whether your CMS plan blocks custom `<script>` tags, whether an ad blocker or strict Content Security Policy (CSP) is blocking the script domain, or whether you are viewing an unpublished editor preview.",
            "**Wrong location or no reviews loading:** Double-check that you used the exact Place ID for your verified profile.",
            "**New Google reviews are missing:** Dynamic widgets sync on a schedule, so allow time for the cache to refresh. If a review is missing on Google itself, see our guide on [why Google reviews are not showing up](/blog/why-are-my-google-reviews-not-showing-up)."
        ]
    },
    {
        type: "h2",
        text: "Showcase Your 5-Star Reputation in Minutes"
    },
    {
        type: "p",
        text: "Stop leaving your hard-earned Google reviews buried on Google Maps. With Zyene's [Google review widgets](/features/review-widgets), you can pick from 20 ready-made carousels, grids, review walls, and floating badges, filter to 4- and 5-star reviews, and embed them on any site with one async snippet—included on all [Zyene Reviews plans](/pricing) starting at $29.99/month."
    },
    {
        type: "p",
        text: "Want a steady stream of new reviews feeding your widget automatically? See how [automated review collection](/features/review-collection) works, and use our [positive review response examples](/blog/how-to-respond-to-a-positive-review) to reply to every customer who leaves feedback."
    },
    {
        type: "cta",
        ctaLabel: "Create Your Free Google Review Widget →",
        ctaHref: SIGNUP_URL
    }
];

