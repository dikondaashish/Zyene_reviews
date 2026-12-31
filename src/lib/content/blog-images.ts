import type { ContentImage } from "./blog-types";

const BLOG_IMAGE_BASE = "/images/blog/covers";

/**
 * One editorial image per post. Keep these concept-specific so a post's
 * visual reinforces its search intent instead of repeating a generic hero.
 */
export const BLOG_IMAGES: Record<string, ContentImage> = {
    "how-to-get-50-google-reviews-in-30-days": {
        src: `${BLOG_IMAGE_BASE}/google-review-request-playbook-candid-v2.webp`,
        alt: "Cafe owner sending a follow-up message from a smartphone",
        width: 1672, height: 941, caption: "A timely, personal review request fits naturally into a local business follow-up routine.",
    },
    "why-google-reviews-matter-in-2026": {
        src: `${BLOG_IMAGE_BASE}/why-google-reviews-matter-candid-v2.webp`,
        alt: "Customer checking a smartphone outside a neighborhood bakery",
        width: 1672, height: 941, caption: "Customers often check recent reviews before deciding which local business to visit.",
    },
    "birdeye-pricing-breakdown-2026": {
        src: `${BLOG_IMAGE_BASE}/review-software-pricing-comparison-candid-v2.webp`,
        alt: "Shop owner comparing costs using paperwork, a notebook, and a laptop",
        width: 1672, height: 941, caption: "A practical software comparison starts with locations, limits, and the work your team actually needs.",
    },
    "birdeye-alternatives-for-local-businesses": {
        src: `${BLOG_IMAGE_BASE}/birdeye-alternatives-cost-comparison-candid-v2.webp`,
        alt: "Business manager checking paperwork and software costs beside a laptop",
        width: 1672, height: 941, caption: "Local teams can compare reputation tools by fit and total cost, not headline features alone.",
    },
    "how-to-respond-to-a-1-star-review": {
        src: `${BLOG_IMAGE_BASE}/responding-to-one-star-review-candid-v2.webp`,
        alt: "Takeaway restaurant owner drafting a customer response on a laptop",
        width: 1672, height: 941, caption: "A calm, specific response gives a business a chance to show how it handles a difficult experience.",
    },
    "ai-reply-mistakes-to-avoid": {
        src: `${BLOG_IMAGE_BASE}/ai-review-reply-oversight-candid-v2.webp`,
        alt: "Shop owner checking a draft on a laptop beside an order notebook",
        width: 1672, height: 941, caption: "AI can speed up drafting, but a person should check every reply for accuracy and tone.",
    },
    "google-business-profile-optimization-checklist": {
        src: `${BLOG_IMAGE_BASE}/google-business-profile-audit-candid-v2.webp`,
        alt: "Bakery owner checking a printed list beside a laptop in a bread preparation area",
        width: 1672, height: 941, caption: "Accurate hours, services, and contact details make a local listing easier for customers to trust.",
    },
    "how-reviews-impact-local-map-pack-ranking": {
        src: `${BLOG_IMAGE_BASE}/local-map-pack-visibility-candid-v2.webp`,
        alt: "Customer checking a smartphone on a neighborhood shopping street",
        width: 1672, height: 941, caption: "Local search visibility is best evaluated alongside relevance, distance, prominence, and customer experience.",
    },
    "restaurant-owners-guide-to-google-reviews": {
        src: `${BLOG_IMAGE_BASE}/restaurant-review-management-candid-v2.webp`,
        alt: "Restaurant owner listening to a guest at a table during service",
        width: 1672, height: 941, caption: "Restaurants can make review follow-up part of the same rhythm as service recovery and guest care.",
    },
    "dental-practice-reputation-management-2026": {
        src: `${BLOG_IMAGE_BASE}/dental-practice-reputation-candid-v2.webp`,
        alt: "Dental practice administrator reviewing notes beside a laptop in reception",
        width: 1672, height: 941, caption: "Healthcare reputation work should pair attentive feedback handling with careful privacy practices.",
    },
    "true-cost-of-bad-online-reputation": {
        src: `${BLOG_IMAGE_BASE}/online-reputation-business-impact-candid-v2.webp`,
        alt: "Restaurant owner reading customer feedback on a smartphone",
        width: 1672, height: 941, caption: "Online reputation can shape the trust and foot traffic a local business works to earn every day.",
    },
    "how-to-handle-fake-google-reviews": {
        src: `${BLOG_IMAGE_BASE}/fake-review-evidence-candid-v2.webp`,
        alt: "Hardware shop owner organizing receipts and recording dates beside a laptop",
        width: 1672, height: 941, caption: "Documenting dates, customer records, and other context helps a business make a factual platform report.",
    },
    "negative-feedback-shield": {
        src: `${BLOG_IMAGE_BASE}/private-feedback-service-recovery-candid-v2.webp`,
        alt: "Cafe owner listening to a customer during a quiet conversation",
        width: 1672, height: 941, caption: "Private feedback gives a team a focused place to listen, respond, and work toward service recovery.",
    },
    "ai-visibility-audit-local-businesses": {
        src: `${BLOG_IMAGE_BASE}/ai-visibility-audit-candid-v2.webp`,
        alt: "Business owner comparing a phone and laptop while taking notes at a cafe",
        width: 1672, height: 941, caption: "An AI visibility audit checks whether assistants can find and describe a local business accurately.",
    },
    "how-to-respond-to-a-positive-review": {
        src: `${BLOG_IMAGE_BASE}/positive-google-review-response-candid-v2.webp`, alt: "Cafe owner writing a customer response on a smartphone",
        width: 1672, height: 941, caption: "A specific thank-you helps turn a positive review into a genuine customer relationship moment.",
    },
    "how-to-get-a-google-review-link": {
        src: "/images/blog/google_review_link-candid-v2.webp", alt: "Customer using a smartphone beside a laptop and coffee at a cafe table",
        width: 1672, height: 941, caption: "A direct review link gives customers a straightforward starting point for sharing feedback.",
    },
    "can-you-delete-a-google-review": {
        src: `${BLOG_IMAGE_BASE}/delete-google-review-hero-candid-v2.webp`, alt: "Cafe owner reviewing customer feedback on a laptop at the counter",
        width: 1672, height: 941, caption: "Understanding Google's review policies is the first step toward protecting your business reputation.",
    },
    "hvac-home-services-reputation-management": {
        src: `${BLOG_IMAGE_BASE}/hvac-technician-customer-handshake-candid-v2.webp`, alt: "Service technician shaking hands with a homeowner after a visit",
        width: 1672, height: 941, caption: "The moment after a successful service call is the best time to earn a genuine customer review.",
    },
    "podium-pricing-vs-zyene-reviews": {
        src: `${BLOG_IMAGE_BASE}/podium-pricing-comparison-desk-candid-v2.webp`, alt: "Business owner checking an invoice with a calculator beside a laptop",
        width: 1672, height: 941, caption: "Compare software costs with the work and limits your business needs.",
    },
    "why-are-my-google-reviews-not-showing-up": {
        src: `${BLOG_IMAGE_BASE}/missing-google-reviews-laptop-candid-v2.webp`, alt: "Business owner checking customer feedback on a laptop",
        width: 1672, height: 941, caption: "Check review visibility carefully before deciding what needs follow-up.",
    },
    "how-to-ask-customers-for-reviews-sms-email-templates": {
        src: `${BLOG_IMAGE_BASE}/how-to-ask-for-reviews-hero-candid-v2.webp`, alt: "Bakery owner using a smartphone behind the counter",
        width: 1672, height: 941, caption: "A short, respectful follow-up can make sharing feedback part of the customer experience.",
    },
    "how-to-get-hvac-leads-from-google-maps": { src: `${BLOG_IMAGE_BASE}/hvac-google-maps-leads-hero-candid-v2.webp`, alt: "Contractor and dispatcher reviewing work together on a laptop in a service office", width: 1672, height: 941, caption: "Keep business details, customer feedback, and local visibility on the team's regular checklist." },
    "how-to-create-a-google-review-qr-code": { src: "/images/blog/google_review_qr_code.jpg", alt: "Clear acrylic countertop stand displaying a Google review QR code with five gold stars at a clinic reception desk", width: 800, height: 600, caption: "Countertop acrylic QR stands capture feedback at checkout while customer delight is highest." },
    "how-to-embed-google-reviews-on-website": {
        src: "/images/blog/embed_google_reviews.jpg", alt: "MacBook Pro displaying a modern website with an embedded five-star Google customer review carousel widget",
        width: 1200, height: 675, caption: "Live review carousels build immediate buyer trust directly on high-conversion landing pages.",
    },
    "how-to-get-google-reviews-auto-repair-shops": {
        src: "/images/blog/auto_repair_google_reviews.jpg", alt: "Service advisor handing car keys to a satisfied customer over the counter next to a Google review QR code stand",
        width: 1200, height: 675, caption: "In-person checkout interactions paired with countertop QR stands capture reviews at peak customer relief.",
    },
    "best-review-response-generator-tools": {
        src: "/images/blog/review_response_generator_dashboard.jpg", alt: "Desktop monitor displaying an AI review response generator dashboard with sentiment tags and one-click Google sync",
        width: 1200, height: 675, caption: "AI review response generators draft on-brand replies to Google reviews with human approval control.",
    },
    "mastering-dental-reputation-management-for-patient-trust": { src: `${BLOG_IMAGE_BASE}/dental-practice-reputation-candid-v2.webp`, alt: "Dental practice administrator reviewing notes beside a laptop in reception", width: 1672, height: 941, caption: "Proactive dental reputation management turns patient trust and high review volume into sustained practice growth." },
    "how-to-get-more-google-reviews": { src: "/images/blog/nfc_google_review_tap_stand.jpg", alt: "Customer tapping smartphone on an NFC Google review stand at checkout counter", width: 1200, height: 675, caption: "NFC tap stands and automated POS triggers capture customer reviews at peak satisfaction." },
    "restaurant-review-management-service-recovery": {
        src: "/images/blog/restaurant_service_recovery_manager.jpg", alt: "Restaurant general manager reviewing guest feedback and sentiment on a laptop before dinner service",
        width: 1200, height: 675, caption: "Prompt review monitoring and structured service recovery turn critical diner feedback into loyal return guests.",
    },
    "how-do-you-remove-google-reviews": {
        src: "/images/blog/google_review_management_tool_appeal.jpg", alt: "Desktop monitor displaying Google Review Management Tool dashboard with appeal status tracking",
        width: 1200, height: 675, caption: "Google's official Review Management Tool allows owners to track report status and submit secondary appeals.",
    },
    "how-to-delete-yelp-reviews": {
        src: "/images/blog/reporting_yelp_review_dashboard.jpg", alt: "Business owner reporting a policy-violating review through Yelp for Business moderation dashboard",
        width: 1200, height: 675, caption: "Reporting a review in the Yelp for Business dashboard flags the content for manual moderator review.",
    },
    "best-local-seo-dental-practices": {
        src: "/images/blog/dental_local_seo_reception_checkin.jpg", alt: "Dental clinic front desk administrator using modern computer and NFC Google review stand at reception",
        width: 1200, height: 675, caption: "Reception NFC stands and automated checkout triggers capture patient feedback at peak clinical relief.",
    },
    "electrician-reputation-management-local-seo": {
        src: "/images/blog/electrician_service_van_panel_review_nfc.jpg", alt: "Professional electrician attaching an NFC tap-to-review QR code sticker onto a modern residential electrical panel",
        width: 1200, height: 675, caption: "Panel-mounted NFC stickers capture homeowner appreciation at the moment of peak relief.",
    },
    "best-local-seo-tools-small-business": {
        src: "/images/blog/small_business_local_seo_tools_dashboard.jpg", alt: "Small business owner analyzing local SEO software dashboard with geo-grid ranking heatmap and review velocity metrics",
        width: 1200, height: 675, caption: "Modern local SEO software provides neighborhood-level ranking visualization and automated review tracking.",
    },
    "ai-visibility-audit-multi-location-services": {
        src: "/images/blog/multi_location_ai_visibility_audit_dashboard.jpg", alt: "Marketing analyst examining enterprise AI visibility audit dashboard tracking LLM mention equity across multi-location service branches",
        width: 1200, height: 675, caption: "Centralized AI visibility dashboards track regional mention rates and sentiment across major LLMs.",
    },
    "best-nicejob-alternatives": {
        src: "/images/blog/nicejob_alternative_review_management_software.jpg", alt: "Service business owner reviewing NiceJob alternative reputation software dashboard showing automated review sequences and private recovery tickets",
        width: 1200, height: 675, caption: "Modern reputation platforms pair review generation with private service recovery channels.",
    },
    "how-to-fix-suspended-google-business-profile": { src: "/images/blog/google_business_profile_suspended_dashboard.jpg", alt: "Business owner viewing a suspended Google Business Profile dashboard with red policy alert and appeal submission button", width: 1200, height: 675, caption: "Google Business Profile suspensions require a calm, evidence-based audit before submitting an appeal." },
    "how-do-you-reply-to-a-google-review": { src: "/images/blog/replying_to_google_review_laptop_dashboard.jpg", alt: "Storefront business owner typing an owner response to a customer review in Google Business Profile manager on a laptop", width: 1200, height: 675, caption: "Replying directly through your Google Business Profile dashboard demonstrates attentive customer care." },
    "review-recency-why-new-reviews-matter": { src: "/images/blog/review_recency_velocity_2027.jpg", alt: "Business owner tracking steady weekly Google review velocity and recent 5-star timestamps on a laptop", width: 1200, height: 675, caption: "Consistent weekly review velocity signals active trust to both local shoppers and AI discovery engines." },
    "google-business-profile-verification-guide": { src: "/images/blog/google_business_profile_verification_dashboard.jpg", alt: "Laptop screen displaying Google Business Profile verification methods dashboard with video recording highlighted", width: 1200, height: 675, caption: "Google dynamically assigns verification options based on industry risk score and physical footprint." },
    "auto-repair-shop-seo-playbook": { src: "/images/blog/auto_repair_google_reviews.jpg", alt: "Service advisor handing car keys to satisfied customer over counter next to Google review QR code stand", width: 1200, height: 675, caption: "In-person checkout interactions paired with countertop QR and NFC stands capture reviews at peak satisfaction." },
    "is-sms-or-email-better-for-review-requests": { src: "/images/blog/sms_vs_email_review_requests.jpg", alt: "Small business desk comparing an SMS review request on a smartphone against an email review request on a laptop", width: 1200, height: 675, caption: "SMS reaches customers immediately on mobile, while email provides space for branded context and longer B2B follow-ups." },
    "best-google-review-management-tools": { src: "/images/blog/google_review_management_tools_2026.jpg", alt: "Business manager comparing Google review management tools and AI reply dashboards on a laptop", width: 1200, height: 675, caption: "Modern Google review management platforms unify SMS requests, AI reply drafting, and Map Pack analytics in one inbox." },
    "google-business-profile-appeal-tool-guide": { src: "/images/blog/gbp_appeal_tool_workflow_2026.jpg", alt: "Business owner preparing official license documents and digital evidence checklist before submitting a Google Business Profile appeal", width: 1200, height: 675, caption: "Organize every registration document and utility bill before starting Google's 60-minute appeal upload timer." },
    "birdeye-vs-podium": { src: "/images/blog/birdeye_vs_podium_comparison_2026.jpg", alt: "Business owner comparing Birdeye, Podium, and Zyene Reviews pricing and features on a laptop", width: 1200, height: 675, caption: "Comparing quote-based enterprise suites against transparent review platforms reveals major savings for local teams." },
    "google-ask-maps-ai-overviews-review-seo": { src: "/images/blog/google_ask_maps_ai_overviews_2026.jpg", alt: "Customer viewing an AI-powered Google Ask Maps local recommendation card grounded in 5-star reviews", width: 1200, height: 675, caption: "Ask Maps and AI Overviews synthesize recent customer reviews to answer specific local buyer questions before a click." },
    "google-review-policy-update-2026": { src: "/images/blog/local_business_owner_approving_review.jpg", alt: "Storefront business owner reviewing a 2026 Google review policy compliance checklist beside a neutral review card stand", width: 1200, height: 675, caption: "Neutral, post-visit review invitations replace coached staff prompts and on-site tablet kiosks in 2026." },
    "holiday-review-requests-december-google-reviews": { src: "/images/blog/holiday_review_requests_december.jpg", alt: "Customer smiling in a warmly lit local shop in December while tapping a Google review link on their smartphone", width: 1200, height: 675, caption: "Timely, low-friction mobile requests turn busy December foot traffic into lasting Google Map Pack social proof." },
    "negative-review-response-templates": { src: "/images/blog/negative_review_response_templates_2026.jpg", alt: "Local business manager calmly writing a thoughtful reply to a 3-star Google review on a laptop", width: 1200, height: 675, caption: "Calm, specific replies to 2-, 3-, and 4-star reviews win back undecided customers and build trust with future readers." },
    "podium-alternatives": { src: "/images/blog/podium_alternatives_2027.jpg", alt: "Business owner comparing Podium alternatives and pricing plans on a laptop", width: 1200, height: 675, caption: "Comparing Podium alternatives side by side helps local owners avoid paying for bundled phone or payment tools they do not use." },
    "how-to-ask-for-a-google-review-in-person": { src: "/images/blog/ask_google_review_in_person_2026.jpg", alt: "Friendly staff member at a local checkout counter beside an NFC review stand and QR code card", width: 1200, height: 675, caption: "A relaxed counter ask paired with a passive QR or NFC stand keeps in-person review requests natural and compliant." },
    "how-to-get-more-google-reviews-hair-salon": { src: "/images/blog/hair_salon_google_reviews_2027.jpg", alt: "Smiling hairstylist and happy client at a sunlit salon reception desk beside an NFC review stand", width: 1200, height: 675, caption: "Asking warmly at reception while offering a tap-to-review stand or post-visit text keeps salon requests natural." },
    "gatherup-alternatives": { src: "/images/blog/nicejob_alternative_review_management_software.jpg", alt: "Business manager comparing GatherUp alternatives and pricing plans on a laptop", width: 1200, height: 675, caption: "Comparing GatherUp alternatives side by side helps local businesses match SMS allowances and AI features to their real budget." },
    "birdeye-vs-nicejob": { src: "/images/blog/birdeye_vs_nicejob_2027.jpg", alt: "Small business owner comparing Birdeye, NiceJob, and Zyene Reviews pricing and features on a laptop", width: 1200, height: 675, caption: "Comparing Birdeye's quote-gated enterprise pricing against NiceJob and Zyene Reviews helps small teams avoid overpaying." },
    "plumber-reputation-management-google-reviews": { src: "/images/blog/plumber_google_reviews_2027.jpg", alt: "Licensed plumber by a service van as a satisfied homeowner taps a Google review link on their smartphone", width: 1200, height: 675, caption: "Automated post-job SMS links capture homeowner relief right after a plumbing repair is completed." },
    "how-to-spot-report-fake-competitor-reviews": { src: "/images/blog/spot_report_fake_competitor_reviews_2027.jpg", alt: "Business owner inspecting suspicious competitor review spikes and bot account patterns on a laptop", width: 1200, height: 675, caption: "Sorting rival profiles by newest reviews and checking reviewer histories quickly exposes coordinated bursts." },
    "which-review-sites-matter-for-restaurants": { src: "/images/blog/restaurant_review_sites_2027.jpg", alt: "Restaurant owner reviewing Google, Yelp, and Facebook feedback on a laptop beside a wooden QR table tent", width: 1200, height: 675, caption: "Monitoring Google, Yelp, and Facebook from one dashboard lets hospitality teams focus on service instead of juggling tabs." },
    "google-business-profile-multiple-locations-guide": { src: "/images/blog/small_business_local_seo_tools_dashboard.jpg", alt: "Operations manager reviewing multiple Google Business Profile branch locations and unified reviews on a laptop", width: 1200, height: 675, caption: "A unified Location Group plus unique store codes keeps multi-branch hours, URLs, and reviews synchronized." },
    "what-is-a-review-gap-competitor-comparison": { src: "/images/blog/review_gap_competitor_benchmark_2027.jpg", alt: "Business owner comparing Google review count, star rating, and weekly velocity against local competitors on a laptop", width: 1200, height: 675, caption: "Benchmarking total count, rating, and 30-day velocity reveals exactly where your profile trails local 3-Pack leaders." },
    "franchise-review-management-brand-vs-local-replies": { src: "/images/blog/franchise_review_management_2027.jpg", alt: "Franchise operations director and local store manager reviewing multi-location Google review replies on a laptop", width: 1200, height: 675, caption: "Combining corporate tone guardrails with local manager context keeps every franchise branch on-brand and personal." },
    "local-seo-checklist-2027": { src: "/images/blog/small_business_local_seo_tools_dashboard.jpg", alt: "Local business owner reviewing a 2027 Local SEO checklist beside a laptop showing Map Pack rankings", width: 1200, height: 675, caption: "A 90-minute December audit ensures your Google Business Profile, website schema, and review engine enter January firing on all cylinders." },
    "tree-service-landscaping-google-reviews": { src: "/images/blog/tree_service_landscaping_reviews_2027.jpg", alt: "Landscaping crew leader and satisfied homeowner in a sunlit front yard beside a service truck", width: 1200, height: 675, caption: "Automated SMS invites sent right after yard cleanup capture homeowner excitement the moment they see the finished property." },
    "year-end-reputation-audit-2026": { src: "/images/blog/small_business_local_seo_tools_dashboard.jpg", alt: "Business owner reviewing a 2026 annual reputation audit dashboard showing rating growth and sentiment highlights", width: 1200, height: 675, caption: "Reviewing 12 months of velocity, star ratings, and sentiment themes turns 2026 feedback into a concrete 2027 growth plan." },
    "private-feedback-vs-public-reviews": { src: "/images/blog/private_feedback_vs_public_reviews_2027.jpg", alt: "Business owner comparing a private customer recovery ticket and a public 5-star Google review on a laptop", width: 1200, height: 675, caption: "Pairing an easy private manager message path with open public review access protects both customer trust and compliance." },
    "how-chatgpt-google-ai-recommend-local-businesses-2027": { src: "/images/blog/ai_local_search_2027_chatgpt_google.jpg", alt: "Consumer viewing a 2027 conversational AI shortlist recommending 3 local businesses grounded in 5-star reviews", width: 1200, height: 675, caption: "AI search shortlists reward businesses with recent, descriptive reviews and consistent cross-web trust." },
    "ranking-higher-on-google-maps-local-seo-playbook": { src: `${BLOG_IMAGE_BASE}/reputation-dashboard-local-business-candid-v2.webp`, alt: "Local business owner tracking Google Maps rankings, proximity radius, and review velocity", width: 1672, height: 941, caption: "Securing a top-three Google Map Pack ranking requires balancing proximity, relevance, and automated review prominence." },
};

export function getBlogImage(slug: string): ContentImage {
    return BLOG_IMAGES[slug] ?? {
        src: "/images/blog/covers/why-google-reviews-matter-candid-v2.webp",
        alt: "Customer checking a smartphone outside a neighborhood bakery",
        width: 1672, height: 941, caption: "Customer feedback is part of a local business's day-to-day reputation work.",
    };
}
