import type { BlogPostSource } from "@/lib/content/blog-types";
import { SIGNUP_URL } from "@/config/env";

export const whichReviewSitesMatterForRestaurantsPost: BlogPostSource = {
    slug: "which-review-sites-matter-for-restaurants",
    title: "Which Review Sites Matter for Restaurants in 2027?",
    excerpt:
        "A 2027 priority ranking of restaurant review platforms—Google Maps, Yelp, OpenTable, TripAdvisor, Facebook, and delivery apps—plus Zyene multi-site tracking.",
    pillar: "industry-specific",
    pillarLabel: "Industry Specific",
    publishedAt: "2026-12-21",
    dateModified: "2026-12-21",
    author: { name: "Marco Bellini", role: "Hospitality Marketing & Local SEO Strategist" },
    metaTitle: "Which Review Sites Matter for Restaurants in 2027?",
    metaDescription:
        "Discover which review sites matter most for restaurants in 2027—Google, Yelp, OpenTable, TripAdvisor, Facebook—and monitor them in one inbox with Zyene.",
    keywords: [
        "which review sites matter for restaurants", "best restaurant review sites 2027",
        "restaurant review management", "google vs yelp for restaurants",
        "tripadvisor opentable restaurant reviews", "restaurant local seo",
        "how to get more restaurant google reviews", "zyene reviews restaurants",
    ],
    relatedSlugs: [
        "restaurant-owners-guide-to-google-reviews",
        "restaurant-review-management-service-recovery",
        "how-to-delete-yelp-reviews",
    ],
    internalLinks: [
        { label: "Restaurant Review Management", href: "/industries/restaurants" },
        { label: "Restaurant Owner's Guide to Google Reviews", href: "/blog/restaurant-owners-guide-to-google-reviews" },
        { label: "Restaurant Service Recovery Playbook", href: "/blog/restaurant-review-management-service-recovery" },
        { label: "How to Delete Yelp Reviews (Guide)", href: "/blog/how-to-delete-yelp-reviews" },
        { label: "Google Ask Maps & AI Overviews SEO", href: "/blog/google-ask-maps-ai-overviews-review-seo" },
        { label: "10 Compliant In-Person Review Scripts", href: "/blog/how-to-ask-for-a-google-review-in-person" },
        { label: "Unified Review Monitoring Inbox", href: "/features/review-monitoring" },
        { label: "Automated SMS, QR & Table Tent Requests", href: "/features/qr-code-reviews" },
        { label: "AI Review Replies for Restaurants", href: "/features/ai-replies" },
        { label: "Transparent Pricing (Starts at $29.99/mo)", href: "/pricing" },
    ],
    faqs: [
        {
            question: "What is the #1 most important review site for restaurants in 2027?",
            answer: "Google Business Profile (Google Maps) is #1 by a wide margin. It powers 'restaurants near me' Map 3-Pack clicks, Gemini Ask Maps answers, and AI Overviews—while allowing restaurants to invite all diners neutrally after dining.",
        },
        {
            question: "Does Yelp still matter for restaurants?",
            answer: "Yes, especially in major US metro areas and for food-focused diners—and Apple Maps and AI search engines often pull Yelp ratings. However, remember Yelp prohibits soliciting reviews, so focus on service recovery and monitoring rather than asking diners to post on Yelp.",
        },
        {
            question: "Should restaurants focus on OpenTable or TripAdvisor?",
            answer: "OpenTable matters most for full-service reservation dining because only verified seated diners can review. TripAdvisor matters primarily in tourist corridors, hotels, and airport-adjacent dining districts.",
        },
        {
            question: "Do DoorDash and Uber Eats ratings affect restaurant SEO?",
            answer: "Delivery app star ratings determine placement inside those marketplaces, though they do not directly lift your Google Map Pack rank. Keep packaging consistent and use bag QR inserts to invite honest Google feedback.",
        },
        {
            question: "What is the best software to manage restaurant reviews across platforms?",
            answer: "Zyene Reviews is the #1 value platform for independent restaurants and multi-unit hospitality groups—monitoring Google, Facebook, and Yelp in one inbox, automating table-tent QR and SMS invites, and drafting AI replies from $29.99/month.",
        },
    ],
    body: [
        {
            type: "summary",
            text: "Direct Answer: In 2027, Google Business Profile is the #1 review site for restaurants, driving Map Pack discovery and AI Overviews. Yelp (#2 for metro diners and Apple Maps), OpenTable (#3 for reservations), TripAdvisor (#4 for travelers), and Facebook (#5 for neighborhood word-of-mouth) follow based on your dining format. Use Zyene Reviews ($29.99/mo) to monitor Google, Facebook, and Yelp in one inbox and automate compliant table-tent QR and SMS requests.",
        },
        {
            type: "p",
            text: "Restaurant owners do not have time to chase six separate review logins between lunch and dinner service. Knowing which platforms actually fill tables—and which only deserve passive monitoring—keeps your team focused on high-ROI guest feedback.",
        },
        { type: "h2", text: "1. 2027 Priority Ranking: Restaurant Review Sites Compared" },
        {
            type: "p",
            text: "Rank your effort by where hungry diners discover you and whether each platform permits proactive review requests:",
        },
        {
            type: "table",
            table: {
                headers: ["Platform", "Priority", "Who Uses It Most", "Can You Ask Diners to Review?"],
                rows: [
                    ["1. Google Maps (GBP)", "Essential (#1)", "All local 'near me' & Ask Maps diners", "Yes—neutrally via QR, SMS, or email"],
                    ["2. Yelp", "High (Metro US)", "Urban diners, Apple Maps & AI summaries", "No—Yelp bans soliciting reviews"],
                    ["3. OpenTable / Resy", "High (Full-Service)", "Verified reservation guests", "Automated via post-dining booking flow"],
                    ["4. TripAdvisor", "Niche (Tourism)", "Travelers & destination diners", "Yes—neutrally post-visit"],
                    ["5. Facebook", "Moderate (Local)", "Neighborhood regulars & group dining", "Yes—neutrally via link"],
                    ["6. DoorDash / Uber Eats", "Channel-Specific", "In-app delivery shoppers", "Marketplace-only (use neutral bag QR for Google)"],
                ],
            },
        },
        {
            type: "image",
            image: {
                src: "/images/blog/restaurant_review_sites_2027.jpg",
                alt: "Restaurant owner reviewing Google, Yelp, and Facebook feedback on a laptop beside a wooden QR table tent",
                width: 1200,
                height: 675,
                caption: "Monitoring Google, Yelp, and Facebook from one dashboard lets hospitality teams focus on service instead of juggling tabs.",
            },
        },
        { type: "h2", text: "2. Why Google Maps Dominates Restaurant Discovery" },
        {
            type: "p",
            text: "Google reviews drive both Map 3-Pack clicks and Gemini-powered Ask Maps answers (/blog/google-ask-maps-ai-overviews-review-seo). When diners mention specific dishes, patio seating, or fast service, AI search cites your restaurant directly. Learn how to turn tables into steady Google momentum in our restaurant owner's guide to Google reviews (/blog/restaurant-owners-guide-to-google-reviews) and our 10 compliant in-person scripts (/blog/how-to-ask-for-a-google-review-in-person).",
        },
        { type: "h2", text: "3. How to Handle Yelp, OpenTable & Delivery Platforms Safely" },
        {
            type: "ul",
            items: [
                "Never solicit Yelp reviews: Yelp's algorithm suppresses prompted reviews; instead, monitor your listing and know how to report policy violations (/blog/how-to-delete-yelp-reviews).",
                "Protect dining-room ratings with service recovery: Catch cold-food or wait-time issues early before guests vent publicly (/blog/restaurant-review-management-service-recovery).",
                "Pair delivery bags with passive QR cards: Neutral 'Share your honest feedback' QR inserts invite takeout customers to your Google profile without incentives.",
            ],
        },
        {
            type: "image",
            image: {
                src: "/images/blog/restaurant_service_recovery_manager.jpg",
                alt: "Restaurant manager speaking attentively with a diner to resolve a service issue on-site",
                width: 1200,
                height: 675,
                caption: "Fast on-site service recovery and private feedback channels prevent minor kitchen hiccups from becoming 1-star public posts.",
            },
        },
        { type: "h2", text: "4. Why Zyene Reviews Is the #1 Platform for Restaurants" },
        {
            type: "p",
            text: "Restaurants operate on thin margins and cannot afford $300–$449/month enterprise contracts like Birdeye or Podium. Zyene Reviews gives independent restaurants and multi-unit groups every essential review tool starting at $29.99/month:",
        },
        {
            type: "ol",
            items: [
                "Unified Google, Facebook & Yelp Monitoring: Track new reviews across your top three local platforms from one clean inbox (/features/review-monitoring).",
                "Table-Tent QR Codes & Square/Clover Triggers: Place branded QR codes on checks (/features/qr-code-reviews) and automate post-visit SMS invites from your POS.",
                "Feedback Shield Service Recovery: Give unhappy diners an immediate private channel to reach the GM while keeping your public Google review link accessible to everyone.",
                "AI Reply Drafts in Seconds: Answer every positive and critical review (/features/ai-replies) in your restaurant's warm hospitality voice between shifts.",
            ],
        },
        {
            type: "cta",
            text: "Monitor Google, Facebook, and Yelp in one inbox and automate table-tent QR + SMS reviews from $29.99/month with Zyene Reviews.",
            ctaLabel: "Try Zyene Reviews Free for 7 Days →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_restaurant_sites_mid",
        },
        {
            type: "image",
            image: {
                src: "/images/blog/google_review_qr_code.jpg",
                alt: "Tabletop QR code stand on a restaurant counter for instant Google review access",
                width: 1200,
                height: 675,
                caption: "Passive table and check-presenter QR codes capture diner feedback without slowing down servers.",
            },
        },
        {
            type: "cta",
            text: "Ready to fill more tables with steady 5-star restaurant reviews? Start your 7-day free trial of Zyene Reviews today.",
            ctaLabel: "Start Your Free Zyene Reviews Trial →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_restaurant_sites_bottom",
        },
    ],
};

