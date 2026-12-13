import type { BlogPostSource } from "@/lib/content/blog-types";
import { ZYENE_FACTS } from "@/lib/comparisons/competitor-fact-types";
import { BIRDEYE_FACTS } from "@/lib/comparisons/competitor-facts-quoted";

/** Third-party estimate only. Birdeye publishes no figure; keep every use labelled as reported. */
const REPORTED = "roughly $299 to $449 per location per month";
const READ_ON = BIRDEYE_FACTS.checkedOn;

export const birdeyePricingBreakdown2026Post: BlogPostSource = {
  slug: "birdeye-pricing-breakdown-2026",
  title: "Birdeye Pricing 2026: What It Costs per Location",
  excerpt: "Birdeye doesn't publish prices. See what its pricing page shows, what third parties report, which add-ons cost extra and how it compares with published plans.",
  pillar: "competitor-analysis", pillarLabel: "Competitor Analysis",
  publishedAt: "2026-03-24", dateModified: "2026-12-09",
  author: { name: "Zyene Reviews Team", role: "Editorial" },
  metaTitle: "Birdeye Pricing 2026: Cost per Location",
  metaDescription: "Birdeye doesn't publish prices. Third-party trackers report about $299 to $449 per location a month. See what drives the bill, and plans from $29.99/mo.",
  keywords: ["birdeye pricing", "birdeye cost", "how much does birdeye cost", "birdeye pricing 2026", "birdeye plans", "birdeye vs zyene reviews"],
  relatedSlugs: ["birdeye-alternatives-for-local-businesses", "podium-pricing-vs-zyene-reviews"],
  internalLinks: [
    { label: "Zyene Reviews vs Birdeye", href: "/compare/birdeye" },
    { label: "Birdeye alternatives for local businesses", href: "/blog/birdeye-alternatives-for-local-businesses" },
    { label: "Podium pricing: plans, fees and monthly cost", href: "/blog/podium-pricing-vs-zyene-reviews" },
    { label: "Automated review request software", href: "/features/review-requests" },
    { label: "AI replies and automatic publishing", href: "/features/ai-replies" },
    { label: "Zyene plans and trial terms", href: "/pricing" },
  ],
  faqs: [
    { question: "How much does Birdeye cost in 2026?", answer: `Birdeye does not publish its prices. Third-party pricing trackers and user reports put it at ${REPORTED}. These figures are not from Birdeye, so confirm them in a written quote for your plan, add-ons and locations. Pricing page last read: ${READ_ON}.` },
    { question: "Does Birdeye publish its prices?", answer: `No. When we read Birdeye's pricing page on ${READ_ON}, it listed three plans priced per location per month, but the dollar figures appeared only after entering a business email in a pricing configurator.` },
    { question: "What plans does Birdeye offer?", answer: "Birdeye's pricing page lists Starter, Growth and Dominate. All three list Reviews, AI Search, Listings, Messaging and Chatbot, and Dominate adds Social. Marketing Automation, Referrals, Surveys, Insights, Competitors, Ticketing, Mass Texting and Payments are listed as add-ons." },
    { question: "Does Birdeye offer a free trial?", answer: "Birdeye's pricing page does not mention a free trial or a contract length. Ask the sales team about both, and get the minimum term, renewal and cancellation terms in writing before you sign." },
    { question: "Is Zyene cheaper than Birdeye?", answer: "Zyene Starter is $29.99 per month for one location, against a reported $299 to $449 per location for Birdeye. The two do not cover the same work: Birdeye includes listings, messaging and a chatbot, and Zyene covers reviews only. Compare total cost and scope." },
  ],
  body: [
    { type: "summary", text: `Birdeye does not publish prices. Its pricing page lists three plans, Starter, Growth and Dominate, each priced per location per month, and shows the figure only after you enter a business email. Third-party pricing trackers and user reports put it at ${REPORTED}. Those figures are not from Birdeye, so confirm them in a written quote. Pricing page last read: ${READ_ON}.` },
    { type: "h2", text: "How much does Birdeye cost in 2026?" },
    { type: "p", text: `There is no public list price. When we read Birdeye's pricing page on ${READ_ON}, each plan card showed a blank dollar amount followed by "/location/month", and a Pricing Configurator form asked for a business email before any number appeared.` },
    { type: "p", text: `The figures quoted online come from third parties. Pricing trackers and user reports put Birdeye at ${REPORTED}. Treat that as a budgeting range. Your own quote will move with the plan, the add-ons and the number of locations.` },
    { type: "table", table: {
      headers: ["Question", `Answer as of ${READ_ON}`],
      rows: [
        ["Is there a public price?", "No. The pricing page hides the figure behind a business-email form."],
        ["How is it priced?", "Per location, per month, on three plans: Starter, Growth and Dominate."],
        ["What do third parties report?", "Roughly $299 to $449 per location per month. Not confirmed by Birdeye."],
        ["Is there a free trial?", "Not stated on the pricing page."],
        ["What is the contract term?", "Not stated on the pricing page. Ask for it in writing."],
      ],
    } },
    { type: "h2", text: "Birdeye plans: Starter, Growth and Dominate" },
    { type: "p", text: "Birdeye's pricing page lists three plans. This is what each plan card named when we read it." },
    { type: "table", table: {
      headers: ["Plan", "Positioned for", "Products listed on the plan"],
      rows: [
        ["Starter", "Reputation and local search ranking", "Reviews, AI Search, Listings, Messaging, Chatbot"],
        ["Growth", "Engaging and converting customers", "Reviews, AI Search, Listings, Messaging, Chatbot"],
        ["Dominate", "The full set for a local market", "Reviews, AI Search, Listings, Messaging, Chatbot, Social"],
      ],
    } },
    { type: "p", text: "Starter and Growth show the same five product names, so the difference between them sits in the detail behind each product. Ask the sales team to show, feature by feature, what Growth adds before you pay for it." },
    { type: "h2", text: "Add-ons that raise the bill" },
    { type: "p", text: "Eight products are listed as add-ons, outside the three plans:" },
    { type: "ul", items: ["Marketing Automation", "Referrals", "Surveys", "Insights", "Competitors", "Ticketing", "Mass Texting", "Payments"] },
    { type: "p", text: "If your must-have list includes any of these, expect a quote above the base plan price. Competitor tracking is a common example: it is an add-on at Birdeye and [included on Zyene's paid plans](/features/competitor-tracking)." },
    { type: "h2", text: "What drives your Birdeye quote" },
    { type: "ol", items: [
      "Locations. Pricing is per location, so the count multiplies everything else.",
      "Plan. Dominate is the only plan that lists Social.",
      "Add-ons. Surveys, Referrals, Mass Texting, Payments and the rest are priced on top of a plan.",
      "Term and billing period. Neither is published, so get the minimum term, renewal and cancellation notice in writing.",
      "Messaging volume. Ask how texts and emails are metered and what happens when you go over.",
    ] },
    { type: "h2", text: "Birdeye vs Zyene Reviews pricing" },
    { type: "p", text: "Birdeye is a multi-product platform sold by quote. Zyene Reviews does one job, reviews, and publishes its prices." },
    { type: "table", table: {
      headers: ["Compare", "Birdeye", "Zyene Reviews"],
      rows: [
        ["Published price", "No", "Yes: Starter $29.99/month, Professional $59.99/month"],
        ["Cost for one location", "Roughly $299 to $449/month (third-party reports)", "$29.99/month on Starter"],
        ["Pricing unit", "Per location, per month", "Starter covers one location; Professional covers up to three"],
        ["Review requests included", BIRDEYE_FACTS.sending, ZYENE_FACTS.starterAllowance],
        ["AI review replies", BIRDEYE_FACTS.aiReplies, ZYENE_FACTS.replies],
        ["Competitor tracking", "Add-on", "Included on Starter and Professional"],
        ["Listings management", "Listed on every plan", "Not offered"],
        ["Free trial", BIRDEYE_FACTS.trial, ZYENE_FACTS.trial],
        ["Contract", BIRDEYE_FACTS.terms, ZYENE_FACTS.terms],
      ],
    } },
    { type: "p", text: "On the reported range, one Birdeye location costs about $3,588 to $5,388 over twelve months. Zyene Starter billed monthly costs $359.88 over the same period, or $299.99 on the annual plan, before applicable taxes. The two do not cover the same work, so compare scope as well as price." },
    { type: "cta", ctaLabel: "See what Zyene's published plans include", ctaHref: "/pricing", ctaButtonText: "View pricing" },
    { type: "h2", text: "When Birdeye is worth the price" },
    { type: "p", text: "Birdeye makes sense when you will use most of what you pay for: listings management with native connections to Google, Facebook, Apple, Yelp and Bing, messaging, a chatbot, social on Dominate, and an integrations library Birdeye puts at over 3,000 systems. A multi-location team replacing several tools with one may come out ahead." },
    { type: "p", text: "It is harder to justify when reviews are the whole job. If you mainly need [review requests](/features/review-requests), a review inbox, [AI replies](/features/ai-replies) and [review widgets](/features/review-widgets), a review-focused tool covers that for a fraction of the reported price." },
    { type: "h2", text: "Questions to ask before you sign" },
    { type: "ol", items: [
      "What is the per-location price on each plan, and does it drop as locations are added?",
      "Which add-ons are in this quote, and what does each one cost?",
      "What is the minimum term, and how do renewal and cancellation work?",
      "Is there an onboarding or implementation fee?",
      "How many texts and emails are included, and what do overages cost?",
      "Can I export my reviews and contacts if I leave?",
    ] },
    { type: "p", text: `Sources: [Birdeye pricing](https://birdeye.com/pricing/), [Birdeye reviews](https://birdeye.com/reviews/), [Birdeye listings](https://birdeye.com/listings/) and [Birdeye integrations](https://birdeye.com/integration/), read ${READ_ON}. Reported prices come from third-party trackers and user reports, not from Birdeye. Plans and prices change, so confirm with Birdeye before you decide.` },
    { type: "cta", ctaLabel: "Compare Zyene Reviews and Birdeye, feature by feature", ctaHref: "/compare/birdeye", ctaButtonText: "Compare" },
  ],
};
