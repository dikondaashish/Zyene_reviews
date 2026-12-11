import type { FaqItem } from "@/components/seo/json-ld";

/** 50-70 word GEO opening summary for /compare hub. */
export const COMPARE_HUB_OPENING_SUMMARY =
    "Choose Zyene Reviews when you want a review-alert-driven, AI-assisted stack for local reputation - private feedback, competitor tracking, Google Business Profile insights, and public pricing from $29.99/mo. Choose Birdeye, Podium, NiceJob, GatherUp, or Prosperly when you need broader CX, messaging and payments, social-proof marketing, surveys, or a law- and insurance-focused workflow. This hub compares the tradeoffs honestly.";

export const COMPARE_HUB_BUYER_GUIDES: { title: string; body: string; pick?: string }[] = [
    {
        title: "Solo / small local business",
        body: "You need fast review alerts, simple campaigns, and help replying - not a company-wide CX rollout. Favor tools with self-serve setup and month-to-month billing.",
        pick: "Zyene Reviews, NiceJob, or GatherUp depending on whether you want review-first ops vs marketing/survey depth.",
    },
    {
        title: "Growing multi-location business",
        body: "You need consistent monitoring across sites, but may not have enterprise IT. Compare per-location fees, contract terms, and whether AI replies and private feedback options are included on standard tiers.",
        pick: "Zyene Reviews for review-first ops; Birdeye or Podium if you also standardize messaging or payments everywhere.",
    },
    {
        title: "Enterprise / multi-department team",
        body: "You likely need webchat, ticketing, surveys, CRM integrations, and vendor success managers - not just Google review workflows.",
        pick: "Birdeye or Podium; treat Zyene Reviews as a focused review layer unless you are standardizing on a lighter stack.",
    },
    {
        title: "Review-focused buyer",
        body: "Your KPI is Google rating, response rate, and review velocity - not inbox payments. Prioritize review monitoring, our AI review response generator, review collection software, and optional private feedback capture.",
        pick: "Zyene Reviews; our Negative Feedback Shield guide on the blog explains how the optional private feedback channel works.",
    },
    {
        title: "Messaging / payment-focused buyer",
        body: "You measure success by conversations converted and payments collected. Review features are secondary to texting, webchat, and checkout flows.",
        pick: "Podium; pair with a review specialist only if your team still struggles with Google reputation.",
    },
    {
        title: "Law firm / insurance buyer",
        body: "You want a review workflow designed around a legal or insurance practice, with automated follow-ups and a customer-referral program in the same vendor story.",
        pick: "Prosperly; compare its Core and Ultimate plans with Zyene Reviews if broader local review monitoring, widgets, API access, or competitor tracking matter too.",
    },
];

export const COMPARE_HUB_RESOURCE_LINKS: { label: string; href: string }[] = [
    { label: "Zyene vs Birdeye", href: "/compare/birdeye" },
    { label: "Zyene vs Podium", href: "/compare/podium" },
    { label: "Zyene vs NiceJob", href: "/compare/nicejob" },
    { label: "Zyene vs GatherUp", href: "/compare/gatherup" },
    { label: "Zyene vs Prosperly", href: "/compare/prosperly" },
    { label: "Review collection software", href: "/features/review-collection" },
    { label: "AI review response generator", href: "/features/ai-replies" },
    { label: "Birdeye pricing breakdown (2026)", href: "/blog/birdeye-pricing-breakdown-2026" },
    { label: "Negative Feedback Shield guide", href: "/blog/negative-feedback-shield" },
    { label: "Zyene Reviews pricing", href: "/pricing" },
    { label: "Start free trial", href: "/signup" },
];

export const COMPARE_HUB_FAQS: FaqItem[] = [
    {
        question: "Which Birdeye alternative is best for small businesses?",
        answer:
            "For review-first owner-operators, Zyene Reviews is built for small local businesses: alerts, AI-assisted replies, Negative Feedback Shield, and competitor tracking on paid plans with public pricing from $29.99/mo. NiceJob fits marketing-heavy SMBs; GatherUp fits survey-heavy programs. Birdeye and Podium are usually more than a one-location shop needs unless you want full CX or messaging suites.",
    },
    {
        question: "Is Zyene Reviews cheaper than Birdeye or Podium?",
        answer:
            "Zyene Reviews publishes plans from $29.99/mo month-to-month. Birdeye sells by custom quote. Podium lists Core at $399/mo and Pro at $599/mo and sells through its sales team (checked December 9, 2026). Our Birdeye pricing breakdown on the blog covers its plans, add-ons and reported costs, not a guaranteed price.",
    },
    {
        question: "Does Zyene replace Podium?",
        answer:
            "No. Podium is stronger for texting, webchat, and payments. Zyene Reviews replaces the review-management slice - monitoring, requests, AI replies, Shield, and competitor tracking - without being a full communications and payments platform.",
    },
    {
        question: "What is the simplest review management option?",
        answer:
            "For a straightforward Google-review workflow (connect GBP, send requests, get alerts, draft replies), Zyene Reviews is designed to be self-serve and review-focused. NiceJob is simpler on the marketing side; Birdeye and Podium typically need more onboarding and budget.",
    },
    {
        question: "Which tool is best if I only care about Google reviews?",
        answer:
            "Zyene Reviews centers on Google (plus Facebook and Yelp monitoring), AI-assisted replies, review campaigns, and a private feedback path for service recovery. Compare feature-level detail on our individual comparison pages for Birdeye, Podium, NiceJob, GatherUp, and Prosperly before you switch.",
    },
    {
        question: "Is Prosperly a good fit for law firms and insurance agencies?",
        answer:
            "Prosperly positions its review workflow for law firms and insurance agencies, with published automated follow-ups, a customer-referral program, and Ultimate-tier surveys, onboarding, and account management. Zyene Reviews is a broader local-business review platform with Google, Facebook, and Yelp sync, AI replies, competitor tracking, GBP insights, widgets, and API access. Compare both workflows and current pricing before choosing.",
    },
    {
        question: "How do NiceJob and Birdeye differ for local businesses?",
        answer:
            "NiceJob is a published-pricing reputation marketing tool starting at $95/mo (Starter) or $135/mo (Pro) designed for home-service contractors on Jobber or Housecall Pro. Birdeye is an enterprise customer experience suite sold by custom quote (third parties report ~$299 to $449/mo per location) that bundles reviews with directory listings sync across Apple, Bing, and Yelp, webchat, and surveys.",
    },
    {
        question: "How does Podium compare with NiceJob for local business messaging?",
        answer:
            "Podium is an all-in-one conversational messaging platform that unifies two-way SMS, website chat, VoIP business phones, and text payments, sending review requests during customer conversations. NiceJob uses SMS and email primarily for automated post-job review request sequences and social sharing, and its published plans do not list phone systems, webchat, or payment processing.",
    },
];
