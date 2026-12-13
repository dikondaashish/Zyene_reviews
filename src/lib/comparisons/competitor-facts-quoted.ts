import { ZYENE_FACTS, type CompetitorFactSheet } from "@/lib/comparisons/competitor-fact-types";

/**
 * Birdeye sells by quote. Podium lists Core and Pro prices but sells every plan through its sales team.
 * Read from their own sites on December 9, 2026.
 */
const CHECKED_ON = "December 9, 2026";

export const BIRDEYE_FACTS: CompetitorFactSheet = {
  name: "Birdeye", price: "Custom quote",
  reportedPrice: "Not published. Third parties report roughly $299 to $449 per location a month",
  pricingNote: "No list price. Starter, Growth and Dominate are priced per location per month; the figures show only after you enter a business email.",
  aiReplies: "AI reply agent; posts on its own or holds for approval",
  competitorTracking: "Competitors is listed as an add-on",
  sending: "Not published; set in your quote",
  terms: "Not published", trial: "Not published",
  source: "https://birdeye.com/pricing/",
  bestFor: "Teams buying reviews, listings, messaging, surveys and payments from one vendor.",
  checkedOn: CHECKED_ON,
  differences: [
    {
      topic: "Published pricing",
      competitor: "No list price. Starter, Growth and Dominate are shown per location per month, but the figures appear only after you enter a business email.",
      zyene: ZYENE_FACTS.published,
      source: { label: "Birdeye pricing", href: "https://birdeye.com/pricing/" },
    },
    {
      topic: "Product scope",
      competitor: "Three plans priced per location. Each lists Reviews, AI Search, Listings, Messaging and Chatbot; Dominate adds Social. Surveys, Referrals, Payments and five more are add-ons.",
      zyene: "Reviews only: requests, a review inbox, replies, private feedback, competitor tracking and Google Business Profile insights. No listings, webchat or payments.",
      source: { label: "Birdeye pricing", href: "https://birdeye.com/pricing/" },
    },
    {
      topic: "Reply automation",
      competitor: "AI agents request reviews and write replies. Replies can post on their own or wait for approval.",
      zyene: `${ZYENE_FACTS.replies}. Facebook and Yelp reviews are monitored; you reply on those sites.`,
      source: { label: "Birdeye reviews product", href: "https://birdeye.com/reviews/" },
    },
    {
      topic: "Listings",
      competitor: "Listings management with native integrations for Google, Facebook, Apple, Yelp and Bing.",
      zyene: "Does not edit listings. Shows Google Business Profile insights and the search terms people used to find you.",
      source: { label: "Birdeye listings", href: "https://birdeye.com/listings/" },
    },
    {
      topic: "Integrations",
      competitor: "Lists 3,000+ integrations, such as QuickBooks, Square, Xero and Zoho CRM, each tagged Standard, Premium or Enterprise.",
      zyene: ZYENE_FACTS.triggers,
      source: { label: "Birdeye integrations", href: "https://birdeye.com/integration/" },
    },
  ],
};

export const PODIUM_FACTS: CompetitorFactSheet = {
  name: "Podium", price: "Core $399/month; Pro $599/month",
  pricingNote: "Core $399/month and Pro $599/month; Signature is custom. Every plan is bought through sales, and Podium says pricing varies by industry, volume and carrier fees.",
  aiReplies: "Review management with AI responses on Core; AI Employee is an add-on",
  competitorTracking: "Not listed on the pricing page",
  sending: "Unlimited one-to-one texts; bulk messages 250 credits/month on Core, 500 on Pro",
  terms: "Not published", trial: "Not published",
  source: "https://www.podium.com/pricing",
  bestFor: "Teams that run customer texting, phones and payments in one tool, with reviews as one part of it.",
  checkedOn: CHECKED_ON,
  differences: [
    {
      topic: "Published pricing",
      competitor: "Core $399/month and Pro $599/month are listed; Signature is custom. Every plan's button is Talk to Sales, and pricing can vary by industry, volume and carrier fees.",
      zyene: ZYENE_FACTS.published,
      source: { label: "Podium pricing", href: "https://www.podium.com/pricing" },
    },
    {
      topic: "Product scope",
      competitor: "Inbox, website chat, text marketing, phones and payments, with reviews collected by text.",
      zyene: "Review requests by SMS, email, link and QR code, plus a review inbox. No phone system, webchat or payments.",
      source: { label: "Podium pricing", href: "https://www.podium.com/pricing" },
    },
    {
      topic: "AI",
      competitor: "Core lists review management with AI responses. The AI Employee is an add-on you can attach to any plan.",
      zyene: "AI reply drafts and optional automatic Google replies are included on Starter.",
      source: { label: "Podium pricing", href: "https://www.podium.com/pricing" },
    },
    {
      topic: "Phones and payments",
      competitor: "VoIP phones at $30 per user a month (1 to 4 users) or $25 (5 or more), plus a $500 network optimization fee per location. Payments is a separate product.",
      zyene: "Not offered. Zyene can send a review request after a Square payment (early access) or from your own webhook.",
      source: { label: "Podium pricing", href: "https://www.podium.com/pricing" },
    },
  ],
};
