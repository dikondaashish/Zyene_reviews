// ─────────────────────────────────────────────────────────────────────────────
// Industry Vertical Data - Phase 3
// Single source of truth for all 8 industry landing pages.
// ─────────────────────────────────────────────────────────────────────────────

export interface PainPoint {
    stat: string;
    title: string;
    description: string;
}

export interface Solution {
    title: string;
    description: string; afterLink?: { prefix: string; label: string; href: string; suffix?: string };
}

export interface UseCase {
    startingPoint: string;
    workflow: string;
    measures: string;
}

export interface IndustryData {
    slug: string;
    name: string;
    nameSingular: string;
    ownerTitle: string;
    heroHeadline: string;
    heroSub: string;
    /**
     * Curated accent token mapped onto the app's `--chart-*` palette.
     * Kept to one hue-family per vertical so cards/hovers stay restrained
     * and the Zyene orange `--primary` remains the dominant action color.
     */
    accentColor: "brand" | "chart1" | "chart2" | "chart3" | "chart4" | "chart5";
    metaTitle: string; socialTitle?: string;
    metaDescription: string;
    targetKeywords: string[];
    painPoints: PainPoint[];
    solutions: Solution[];
    useCase: UseCase;
    ctaJoinCopy: string;
    imagePath: string;
}

export const INDUSTRIES: IndustryData[] = [
    // ── 1. Restaurants ──────────────────────────────────────────────────────
    {
        slug: "restaurants",
        name: "Restaurants",
        nameSingular: "Restaurant",
        ownerTitle: "restaurant owner",
        heroHeadline: "Review Management Built for Restaurants",
        heroSub: "Restaurant owners use Zyene Reviews to send post-visit requests, respond to Google reviews, and give diners a private way to report service problems.",
        accentColor: "brand",
        metaTitle: "Restaurant Review Management",
        metaDescription:
            "Zyene Reviews helps restaurants get more Google reviews, respond faster with AI, and offer diners a private feedback channel. From $29.99/mo.",
        targetKeywords: ["restaurant review management", "google reviews for restaurants", "restaurant reputation management", "how to get more restaurant reviews"],
        painPoints: [
            {
                stat: "First impressions",
                title: "Reviews shape first impressions",
                description: "Diners can read recent feedback before booking. Respond to service issues with specific, useful information instead of leaving complaints unanswered.",
            },
            {
                stat: "Recent feedback",
                title: "Keep your profile current",
                description: "A steady request process gives diners more recent experiences to read when choosing a restaurant.",
            },
            {
                stat: "Reply backlog",
                title: "Make time for responses",
                description: "Busy service periods can leave reviews unanswered. A shared inbox helps staff see which replies still need attention.",
            },
        ],
        solutions: [
            { title: "Never miss a new review", description: "Get instant SMS or email alerts the moment a new Google, Facebook, or Yelp review arrives, so you can respond before the diner even gets home." },
            { title: "AI replies that sound like you", description: "During the morning rush, let automatic Google replies answer eligible new reviews in a Professional, Friendly, or Concise tone. Review and publish a draft yourself when a guest needs a personal response." },
            { title: "Follow up on low ratings", description: "The Negative Feedback Shield gives unhappy diners a private form to describe the problem and alerts your team. Every diner still gets the same public review link." },
            { title: "Track nearby competitors", description: "See how your star rating and review volume compare with the restaurants around you, and get an alert when a rival's reviews spike." },
        ],
        useCase: {
            startingPoint: "A restaurant group monitors several review platforms separately, responds inconsistently, and cannot compare locations from one view.",
            workflow: "Connect each location, centralize review alerts, create a response workflow, and offer every customer a consistent way to share feedback.",
            measures: "Track request delivery, genuine review volume, rating distribution, response coverage, and response time by location. Results depend on customer volume and experience.",
        },
        ctaJoinCopy: "Get started with Zyene for your restaurant",
        imagePath: "/images/industries/restaurant-guests.webp",
    },

    // ── 2. Dental ────────────────────────────────────────────────────────────
    {
        slug: "dental",
        name: "Dental Practices",
        nameSingular: "Dental Practice",
        ownerTitle: "dental practice",
        heroHeadline: "Review Management Built for Dental Practices",
        heroSub: "Dental practices use Zyene Reviews to attract new patients, respond to reviews professionally, and give patients an optional private way to reach the practice.",
        accentColor: "chart1",
        metaTitle: "Dental Practice Review Management",
        metaDescription:
            "Dental practices get more Google reviews with human-reviewed AI reply drafts, the Negative Feedback Shield, and competitor tracking. From $29.99/mo.",
        targetKeywords: ["dental practice reviews", "dentist reputation management", "dental google reviews", "how to get more dental patient reviews"],
        painPoints: [
            {
                stat: "Patient research",
                title: "Help patients evaluate your practice",
                description: "Prospective patients may read reviews before contacting a dentist. Recent feedback and thoughtful replies help them understand the practice.",
            },
            {
                stat: "1 bad review",
                title: "One unanswered complaint can turn patients away",
                description: "In healthcare, trust is everything. A single unanswered 1-star review about a billing issue or wait time can quietly turn away prospective patients who read it and choose elsewhere.",
            },
            {
                stat: "Reply workflow",
                title: "Build a consistent response routine",
                description: "Give staff a clear process for responding without confirming patient relationships or sharing details of care.",
            },
        ],
        solutions: [
            { title: "Ask every patient after their visit", description: "Send review requests by SMS or email after appointments, triggered via a webhook from your booking or practice software (for example a Zapier step) or the API." },
            { title: "Professional replies with team review", description: "Draft professional responses for your team to review. Keep public replies general and avoid patient details. Automatic Google replies are optional; use individual review when a response needs privacy-sensitive judgment." },
            { title: "Handle billing and wait-time complaints", description: "The Negative Feedback Shield gives patients a private feedback path for billing or wait-time concerns, so your team can review the issue and follow up." },
            { title: "Monitor connected platforms in one inbox", description: "Track reviews from your connected platforms, such as Google and Facebook, in one dashboard so nothing waits for a reply." },
        ],
        useCase: {
            startingPoint: "A dental group has uneven review coverage across locations and no shared process for requests, replies, or billing-related feedback.",
            workflow: "Connect both locations, send requests to consented customers after visits, route feedback to the responsible team, and review AI-assisted drafts before publishing.",
            measures: "Track consented request delivery, new review volume, response time, unresolved feedback, and location-level trends. Do not attribute ranking changes to reviews alone.",
        },
        ctaJoinCopy: "Get started with Zyene for your dental practice",
        imagePath: "/images/industries/dental-candid-v2.webp",
    },

    // ── 3. Auto Repair ───────────────────────────────────────────────────────
    {
        slug: "auto-repair",
        name: "Auto Repair Shops",
        nameSingular: "Auto Repair Shop",
        ownerTitle: "shop owner",
        heroHeadline: "Review Management Built for Auto Repair Shops",
        heroSub: "Auto repair shops use Zyene Reviews to build trust with new customers, respond to reviews professionally, and protect their reputation online.",
        accentColor: "chart3",
        metaTitle: "Auto Repair Review Management",
        metaDescription:
            "Auto repair shops build trust with more Google reviews, AI replies, and the Negative Feedback Shield. Built for independent mechanics from $29.99/mo.",
        targetKeywords: ["auto repair google reviews", "mechanic reputation management", "auto shop reviews", "car repair reputation management"],
        painPoints: [
            {
                stat: "Trust before booking",
                title: "Make your service visible",
                description: "Vehicle owners may compare recent reviews before requesting an estimate. Explain how customers can resolve concerns with your team.",
            },
            {
                stat: "Estimate disputes",
                title: "Estimate surprises turn into 1-star reviews",
                description: "Customers may raise unexpected charges or changed estimates in auto repair feedback. Without a direct line to the shop, owners often hear about these concerns late, with no chance to make it right.",
            },
            {
                stat: "Repeat business",
                title: "Keep customer relationships active",
                description: "Feedback from returning customers helps you identify service problems and understand what keeps people coming back.",
            },
        ],
        solutions: [
            { title: "Build trust before the first call", description: "Proactively grow your 5-star review count using our proven methods for [Google reviews for auto repair shops](/blog/how-to-get-google-reviews-auto-repair-shops) so new customers feel confident before calling." },
            { title: "AI replies that sound like a real shop owner", description: "Keep up with feedback while your team works on the next vehicle. Automatically reply to eligible new Google reviews in your chosen tone, or edit an AI draft for a specific customer concern." },
            { title: "Follow up on estimate disputes", description: "When a customer is upset about their bill, the Negative Feedback Shield gives them a private way to explain the problem and alerts your team to follow up." },
            { title: "See how you compare to the shop down the street", description: "Track the shops you compete with. Compare star rating and review volume over time, and get an alert when a competitor's rating jumps or reviews spike." },
        ],
        useCase: {
            startingPoint: "An independent shop has a smaller public review footprint than nearby chains and handles estimate disputes without a consistent follow-up process.",
            workflow: "Send the same honest review request after completed repairs, centralize alerts, respond to feedback, and monitor public competitor rating and volume changes.",
            measures: "Track delivery, response coverage, review volume, rating distribution, and issue-resolution time. Local position must be measured separately and is not a promised outcome.",
        },
        ctaJoinCopy: "Get started with Zyene for your auto repair shop",
        imagePath: "/images/industries/auto-repair-candid-v2.webp",
    },

    // ── 4. Salons & Spas ─────────────────────────────────────────────────────
    {
        slug: "salons",
        name: "Salons & Spas",
        nameSingular: "Salon or Spa",
        ownerTitle: "salon owner",
        heroHeadline: "Review Management Built for Salons & Spas",
        heroSub: "Salon and spa owners use Zyene Reviews to grow their 5-star review count, respond to clients professionally, and give clients an optional private way to reach the owner.",
        accentColor: "chart4",
        metaTitle: "Salon & Spa Review Management",
        metaDescription:
            "Salons and spas grow Google reviews with automated requests, AI replies, and the Negative Feedback Shield. Built for beauty businesses from $29.99/mo.",
        targetKeywords: ["salon review management", "spa google reviews", "hair salon reputation management", "beauty salon reviews"],
        painPoints: [
            {
                stat: "Choosing a salon",
                title: "Show what clients experience",
                description: "Recent feedback can help new clients understand your salon’s service and atmosphere before making an appointment.",
            },
            {
                stat: "1 bad color job",
                title: "One disappointed client can go viral",
                description: "In the beauty industry, a bad haircut or coloring experience shared on social media or in a Google review can shape how prospective clients see your salon.",
            },
            {
                stat: "Booking platforms",
                title: "Clients trust Google more than booking apps",
                description: "Vagaro and StyleSeat have their own review systems, but Google Reviews also appear in local search. Compare your review volume, rating, and recent activity with nearby salons instead of treating 100 reviews as a universal ranking threshold.",
            },
        ],
        solutions: [
            { title: "Requests after every appointment", description: "Send a branded review request by SMS or email after appointments, triggered via a webhook from your booking software (for example a Zapier step) or the API." },
            { title: "AI replies that sound personal, not generic", description: "Keep your salon’s voice in the conversation. Choose a tone and star threshold for automatic Google replies, while handling appointment concerns with a draft you review yourself." },
            { title: "Follow up on disappointed clients", description: "When a client isn't happy with their cut or color, the Negative Feedback Shield gives them a private way to explain what went wrong and alerts your team." },
            { title: "Stay ahead of nearby salons", description: "The competitor tracker monitors nearby salons and spas. Know when a competitor is getting more reviews than you, and respond before it affects your bookings." },
        ],
        useCase: {
            startingPoint: "A salon relies on occasional organic reviews and has no consistent workflow for appointment follow-up or service-recovery feedback.",
            workflow: "Send consented follow-ups after appointments, centralize new-review alerts, and give staff a clear process for editing and approving reply drafts.",
            measures: "Track request delivery, new review volume, response time, rebooking, and feedback resolution. Booking or rating lift must be measured from the salon's own data.",
        },
        ctaJoinCopy: "Get started with Zyene for your salon or spa",
        imagePath: "/images/industries/salons-candid-v2.webp",
    },

    // ── 5. Home Services ─────────────────────────────────────────────────────
    {
        slug: "home-services",
        name: "Home Services",
        nameSingular: "Home Services Business",
        ownerTitle: "home services professional",
        heroHeadline: "Review Management Built for Home Services",
        heroSub: "Plumbers, HVAC technicians, electricians, and other home services professionals use Zyene Reviews to build trust online and win more jobs.",
        accentColor: "chart2",
        metaTitle: "Home Services Review Management",
        metaDescription:
            "Plumbers, HVAC, and electricians win more jobs with review requests, AI replies, and an optional private feedback channel. From $29.99/mo.",
        targetKeywords: ["plumber reviews", "HVAC reputation management", "home services google reviews", "electrician review management", "contractor reputation management"],
        painPoints: [
            {
                stat: "Trust at home",
                title: "Help homeowners choose confidently",
                description: "Homeowners need confidence in the people entering their property. Recent reviews and clear responses give them more information before a call.",
            },
            {
                stat: "Seasonal spikes",
                title: "Your busiest seasons need the freshest reviews",
                description: "HVAC businesses need strong reviews before summer and winter. Plumbers need them before the holiday season. Recent reviews give customers a more current picture of the service they can expect.",
            },
            {
                stat: "Pricing disputes",
                title: "Price surprises are your biggest review risk",
                description: "Customers may raise unexpected charges, scope changes and billing issues in home services feedback. Without a direct line to the office, owners often hear about these concerns late.",
            },
        ],
        solutions: [
            { title: "Request reviews when the job is done", description: "Send an SMS or email review request after a completed job via a webhook from your booking or job software (for example a Zapier step) or the API." },
            { title: "AI replies that sound like a real professional", description: "Let automatic Google replies handle eligible new reviews while you are on the next job. Set a tone and star threshold for each business, and review complex service concerns yourself." },
            { title: "Follow up on pricing disputes", description: "The Negative Feedback Shield gives unhappy homeowners a private way to explain a pricing problem and alerts your team to follow up." },
            { title: "Get ready before peak season", description: "Track competitor review volume and freshness across your service area. Stay ahead before peak season hits by proactively collecting reviews during quieter months." },
        ],
        useCase: {
            startingPoint: "A home-services team completes many jobs but asks for reviews inconsistently and has no consistent way to hear pricing concerns directly.",
            workflow: "Connect job software through a webhook or the API, send consented follow-ups, centralize feedback, and compare public review trends with nearby providers before peak season.",
            measures: "Track request delivery, review volume, rating distribution, response time, and resolved service issues. Maps position depends on relevance, distance, and broader prominence signals.",
        },
        ctaJoinCopy: "Get started with Zyene for your home services business",
        imagePath: "/images/industries/window-installation.webp",
    },

    // ── 6. Medical / Healthcare ──────────────────────────────────────────────
    {
        slug: "medical",
        name: "Medical & Healthcare",
        nameSingular: "Medical Practice",
        ownerTitle: "healthcare provider",
        heroHeadline: "Review Management Built for Medical Practices",
        heroSub: "Doctors, clinics, and healthcare providers use Zyene Reviews to attract new patients, respond professionally to reviews, and protect their practice's reputation.",
        accentColor: "chart1",
        metaTitle: "Medical Practice Review Management",
        metaDescription:
            "Medical practices attract patients with ethical review requests, human-reviewed AI reply drafts, and the Negative Feedback Shield. From $29.99/mo.",
        targetKeywords: ["doctor review management", "clinic reputation management", "medical practice reviews", "healthcare reputation management", "physician google reviews"],
        painPoints: [
            {
                stat: "Finding care",
                title: "Support informed patient choices",
                description: "Online feedback can be part of a patient’s research. Keep public replies general and move individual care discussions to an appropriate private channel.",
            },
            {
                stat: "Wait times",
                title: "Wait time complaints are your biggest review risk",
                description: "Wait times and front-desk experience are common themes in patient feedback, often more than clinical outcomes. Many can be addressed when patients have an easy way to reach the practice.",
            },
            {
                stat: "Multiple platforms",
                title: "Keep a manageable review routine",
                description: "Check which platforms your practice uses and which connections support monitoring or replies. Assign someone to follow up on each channel.",
            },
        ],
        solutions: [
            { title: "Automate review requests after each visit", description: "Send a review request via email or SMS after each appointment, timed to arrive when patient satisfaction is highest and the visit is still fresh." },
            { title: "Professional, empathetic AI replies", description: "Draft empathetic responses and review them before publishing. Keep patient-specific information out of public replies. Automatic Google replies are optional and do not replace your practice’s review process." },
            { title: "Hear front-desk and wait-time concerns directly", description: "Every patient gets the same public review link. The Negative Feedback Shield adds an optional private form so patients can also reach your team directly about wait times or billing." },
            { title: "Monitor all platforms from one dashboard", description: "Track your Google, Facebook, and Yelp reviews from one inbox. Set up instant alerts so your team can respond within hours, not days." },
        ],
        useCase: {
            startingPoint: "A medical group has inconsistent location-level review monitoring and no reliable handoff for wait-time or front-desk feedback.",
            workflow: "Use consented post-visit requests, centralize alerts, route operational feedback internally, and require staff review of privacy-aware reply drafts.",
            measures: "Track request delivery, response coverage, time to resolution, and location trends without exposing patient information or promising appointment growth.",
        },
        ctaJoinCopy: "Get started with Zyene for your medical practice",
        imagePath: "/images/industries/medical-candid-v2.webp",
    },

    // ── 7. Hotels & Hospitality ──────────────────────────────────────────────
    {
        slug: "hotels",
        name: "Hotels & Hospitality",
        nameSingular: "Hotel",
        ownerTitle: "hotel owner",
        heroHeadline: "Review Management Built for Hotels & Hospitality",
        heroSub: "Hotels and hospitality businesses use Zyene Reviews to respond to guests faster, protect their reputation, and strengthen their Google Maps presence.",
        accentColor: "chart5",
        metaTitle: "Hotel Review Management",
        metaDescription:
            "Hotels respond faster with AI replies, collect post-stay reviews, and offer guests a private feedback channel. From $29.99/mo.",
        targetKeywords: ["hotel review management", "hospitality reviews", "hotel reputation management", "hotel google reviews", "hotel response management"],
        painPoints: [
            {
                stat: "Before booking",
                title: "Help guests understand the stay",
                description: "Travelers may compare recent feedback on rooms, cleanliness and service. Keep those conversations visible to the team that can act on them.",
            },
            {
                stat: "Guest responses",
                title: "Respond with useful information",
                description: "Prospective guests can read how you handle problems. A specific response explains the next step without promising a booking increase.",
            },
            {
                stat: "Room complaints",
                title: "Room quality complaints are your biggest review risk",
                description: "Hotel feedback may cover noise, cleanliness and the check-in experience. Without a direct line to the front desk, managers often hear about these issues late.",
            },
        ],
        solutions: [
            { title: "AI drafts and automatic Google replies", description: "Automatically reply to eligible new Google reviews after a stay, using your selected tone and star threshold. Keep individual service issues in a manual draft-and-review workflow." },
            { title: "A private channel for room issues", description: "Every guest gets the same public review link. The Negative Feedback Shield also gives guests an optional private channel to report an issue so your team can follow up quickly." },
            { title: "Post-checkout review requests", description: "Send a branded review request by email or SMS after checkout via a webhook from your booking or property software (for example a Zapier step) or the API." },
            { title: "Track your competitive set", description: "Monitor the review volume and rating of nearby hotels in the same class. Use the comparison to decide where to improve; Google Maps position depends on more than reviews." },
        ],
        useCase: {
            startingPoint: "A hotel team responds inconsistently across review channels and lacks a shared process for post-stay requests and room complaints.",
            workflow: "Centralize alerts, send consented post-checkout follow-ups, assign complaints, and review AI-assisted responses before they are published.",
            measures: "Track response coverage, response time, genuine review volume, issue resolution, and direct bookings in separate systems. No booking lift is assumed.",
        },
        ctaJoinCopy: "Get started with Zyene for your hotel",
        imagePath: "/images/industries/hotels-candid-v2.webp",
    },

    // ── 8. Fitness ───────────────────────────────────────────────────────────
    {
        slug: "fitness",
        name: "Fitness & Gyms",
        nameSingular: "Fitness Business",
        ownerTitle: "gym or studio owner",
        heroHeadline: "Review Management Built for Fitness & Gyms",
        heroSub: "Gyms, fitness studios, and personal trainers use Zyene Reviews to attract new members, retain existing ones, and protect their reputation online.",
        accentColor: "chart2",
        metaTitle: "Gym & Fitness Review Management",
        metaDescription:
            "Gyms and studios attract members with automated review requests, AI replies, and the Negative Feedback Shield. Built for fitness from $29.99/mo.",
        targetKeywords: ["gym reviews", "fitness studio reputation management", "personal trainer reviews", "gym google reviews", "fitness center reputation"],
        painPoints: [
            {
                stat: "New year surge",
                title: "January brings your biggest acquisition window and most scrutiny",
                description: "Fitness businesses see their highest new member inquiries in January. Prospective members compare gyms on Google before visiting. Stale or low review counts lose sign-ups to newer, more active competitors.",
            },
            {
                stat: "Cancellation reviews",
                title: "Cancellation friction leads to angry 1-star reviews",
                description: "Gym feedback may cover cancellation processes and membership billing disputes. Without a direct line to the studio, owners often hear about these concerns late.",
            },
            {
                stat: "Equipment & cleanliness",
                title: "Facility experience drives review content",
                description: "Equipment quality, cleanliness, and staff attitude are the most-mentioned topics in gym reviews. Knowing what customers are saying, and responding to it, directly impacts new member decisions.",
            },
        ],
        solutions: [
            { title: "Build review momentum before January", description: "Proactively collect reviews during quieter months so you enter January with recent reviews for new members to read." },
            { title: "AI replies that sound like a real community", description: "Choose a Friendly, Professional, or Concise tone for automatic replies to eligible new Google reviews. Give membership concerns personal attention with drafts your team reviews." },
            { title: "Hear cancellation and billing concerns directly", description: "Every member gets the same public review link. The Negative Feedback Shield adds an optional private channel for cancellation or billing concerns so you can follow up." },
            { title: "Track competitor gyms in your area", description: "See how nearby gyms compare on review volume and rating. Know when a competitor is gaining on you and stay ahead with a proactive review collection strategy." },
        ],
        useCase: {
            startingPoint: "A fitness studio competes with a larger franchise and has no consistent process for first-visit feedback, replies, or cancellation issues.",
            workflow: "Send the same honest follow-up after eligible visits, centralize alerts, offer a private channel for billing concerns, and monitor public competitor review trends.",
            measures: "Track request delivery, response coverage, genuine review volume, cancellations resolved, and local position independently. No ranking or retention result is promised.",
        },
        ctaJoinCopy: "Get started with Zyene for your gym or studio",
        imagePath: "/images/industries/fitness-candid-v2.webp",
    },

    // ── 9. HVAC ───────────────────────────────────────────────────────────
    {
        slug: "hvac",
        name: "HVAC Companies",
        nameSingular: "HVAC Company",
        ownerTitle: "HVAC business owner",
        heroHeadline: "Review & Reputation Management for HVAC Companies",
        heroSub: "HVAC companies use Zyene Reviews to automate post-job review requests, respond with AI, and win more seasonal jobs through a stronger local reputation.",
        accentColor: "chart1",
        metaTitle: "HVAC Reputation Management & Review Software",
        metaDescription:
            "HVAC review management: automate post-job review requests, AI-drafted Google replies, and a private feedback option. From $29.99/mo.",
        targetKeywords: [
            "hvac reputation management",
            "hvac review management",
            "hvac reputation management software",
            "hvac customer review management software",
            "hvac online reputation management",
            "reputation management for hvac companies",
        ],
        painPoints: [
            {
                stat: "Seasonal demand",
                title: "Win the summer & winter service rush",
                description:
                    "Homeowners compare HVAC companies on Google before calling during A/C and heating season. A fresh, high-volume review profile decides who gets the call.",
            },
            {
                stat: "Pricing disputes",
                title: "Quote changes turn into 1-star reviews",
                description:
                    "HVAC feedback may cover scope changes and unexpected charges. Without a direct line to the office, owners often hear about these concerns late.",
            },
            {
                stat: "Techs in the field",
                title: "No time to chase reviews between jobs",
                description:
                    "Techs finish the job and drive to the next call. Manual review requests never get sent, so your best work goes uncredited on Google.",
            },
        ],
        solutions: [
            { title: "Request a review when the job closes", description: "Send an SMS or email review request after each completed job via a webhook from your booking or job software (for example a Zapier step) or the API." },
            { title: "AI replies while you're on the next call", description: "Auto-draft professional replies to eligible new Google reviews in your chosen tone. Handle a tricky pricing concern with a draft you review yourself." },
            { title: "A private channel for pricing concerns", description: "Every homeowner gets the same public review link. The Negative Feedback Shield adds an optional private form to explain a billing issue and alerts your office." },
            { title: "Beat nearby HVAC competitors", description: "Track review volume and rating against other HVAC companies in your service area before peak season hits." },
        ],
        useCase: {
            startingPoint: "An HVAC company completes dozens of installs and repairs monthly but asks for reviews inconsistently and has no consistent way to hear pricing concerns directly.",
            workflow: "Connect job software through a webhook or the API, send consented follow-ups, centralize new-review alerts, and compare review trends with nearby HVAC providers before peak season.",
            measures: "Track request delivery, review volume, rating distribution, response time, and resolved billing issues. Maps position depends on relevance, distance, and prominence, not reviews alone.",
        },
        ctaJoinCopy: "Get started with Zyene for your HVAC company",
        imagePath: "/images/industries/hvac-candid-v2.webp",
    },

    // ── 10. Plumbing ───────────────────────────────────────────────────────
    {
        slug: "plumbing",
        name: "Plumbing Companies",
        nameSingular: "Plumbing Company",
        ownerTitle: "plumbing business owner",
        heroHeadline: "Review & Reputation Management for Plumbers",
        heroSub: "Plumbers use Zyene Reviews to turn every completed job into a Google review, respond with AI, and give customers a private way to raise pricing concerns.",
        accentColor: "chart2",
        metaTitle: "Plumber Review & Reputation Management Software",
        metaDescription:
            "Plumbing reputation management: automate post-job Google review requests via SMS, draft AI replies, and resolve billing complaints privately. From $29.99/mo.",
        targetKeywords: [
            "plumbing reputation management",
            "plumber reputation management",
            "plumbing review management",
            "reputation management for plumbers",
            "plumber reviews",
            "review management for plumbing company",
        ],
        painPoints: [
            {
                stat: "Emergency calls",
                title: "Homeowners pick the plumber with the freshest reviews",
                description:
                    "During a leak or burst pipe, homeowners call the top-rated plumber near them. A stale or thin review profile sends that emergency work to a competitor.",
            },
            {
                stat: "Price surprises",
                title: "Estimate changes are your biggest review risk",
                description:
                    "Plumbing feedback may cover unexpected charges and changed quotes. Without a direct line to the office, owners often hear about these concerns late.",
            },
            {
                stat: "Hands-on work",
                title: "You're on a job, not on Google",
                description:
                    "Plumbing is hands-on. Manual review requests and reply drafts don't happen, so your reputation lags behind your workmanship.",
            },
        ],
        solutions: [
            { title: "Post-job review requests", description: "Send a branded SMS or email review request after each completed job via a webhook from your booking or job software (for example a Zapier step) or the API." },
            { title: "AI replies in your shop's voice", description: "Auto-draft replies to eligible new Google reviews in a Professional, Friendly, or Concise tone. Edit a draft personally when a customer needs individual attention." },
            { title: "Hear billing concerns directly", description: "Every customer gets the same public review link. The Negative Feedback Shield adds an optional private form for price disputes and alerts your office so you can follow up." },
            { title: "Track other plumbers in your area", description: "Monitor competitor review volume and rating across your service area to stay the obvious choice when homeowners search." },
        ],
        useCase: {
            startingPoint: "A plumbing company finishes many jobs weekly but rarely asks for reviews and has no consistent way to hear billing concerns directly.",
            workflow: "Send the same honest request after completed jobs, centralize alerts, respond with AI-assisted drafts, and offer an optional private feedback form for billing issues.",
            measures: "Track request delivery, review volume, rating distribution, response coverage, and resolved issues. Ranking is not a promised outcome.",
        },
        ctaJoinCopy: "Get started with Zyene for your plumbing company",
        imagePath: "/images/industries/plumbing-candid-v2.webp",
    },

    // ── 11. Electricians ───────────────────────────────────────────────────
    {
        slug: "electricians",
        name: "Electricians",
        nameSingular: "Electrician",
        ownerTitle: "electrical business owner",
        heroHeadline: "Review Management Software for Electricians",
        heroSub: "Electricians use Zyene Reviews to automate review requests after each job, respond with AI, and keep a steady stream of recent reviews.",
        accentColor: "chart4",
        metaTitle: "Electrician Review Management Software", socialTitle: "Electrician Review Management Software | Zyene Reviews",
        metaDescription:
            "Electrician reputation management: automate Google review requests after each job, AI-drafted replies, and an optional private feedback channel. From $29.99/mo.",
        targetKeywords: [
            "electrician reputation management",
            "electrical reputation management",
            "local electrician reputation management",
            "electrical company reputation management services",
            "electrician online reputation management",
            "review management service for electrician",
        ],
        painPoints: [
            {
                stat: "Safety & trust",
                title: "Homeowners vet electricians carefully",
                description:
                    "Electrical work is high-stakes and licensed. Homeowners compare Google ratings before letting anyone into their panel. A thin review profile loses the job.",
            },
            {
                stat: "Quote disputes",
                title: "Scope changes become public complaints",
                description:
                    "Hidden-condition discoveries change the price mid-job. Without a direct line to the office, owners often hear about the frustration late.",
            },
            {
                stat: "Solo & small crews",
                title: "No marketing team to manage reviews",
                description:
                    "Most electrical contractors are lean. Review requests and replies compete with dispatch, quotes, and the work itself, so they rarely happen.",
            },
        ],
        solutions: [
            { title: "Ask after every finished job", description: "Send an SMS or email request after each closed job via a webhook from your booking or job software (for example a Zapier step) or the API." },
            { title: "AI replies while you're on site", description: "Auto-draft replies to eligible new Google reviews in your chosen tone. Handle a tricky concern yourself from a pre-written draft." },
            { title: "A private channel for unhappy customers", description: "Every customer gets the same public review link. The Negative Feedback Shield adds an optional private channel and alerts you so you can follow up." },
            { title: "Know where you stand locally", description: "Track review volume and rating against other electricians in your service area so you stay the obvious, trusted choice.", afterLink: { prefix: "To see how your reviews shape your Google Maps rankings, read our guide to ", label: "electrician reputation management", href: "/blog/electrician-reputation-management-local-seo", suffix: "." } },
        ],
        useCase: {
            startingPoint: "An electrical contractor does high-quality work but has far fewer Google reviews than nearby competitors and no consistent reply process.",
            workflow: "Send the same honest request after eligible jobs, centralize alerts, respond with AI-assisted drafts, and offer an optional private feedback channel.",
            measures: "Track request delivery, review volume, response coverage, and rating distribution. Local position depends on factors beyond reviews.",
        },
        ctaJoinCopy: "Get started with Zyene for your electrical business",
        imagePath: "/images/industries/electricians-candid-v2.webp",
    },
];

/** Lookup map keyed by slug. */
export const INDUSTRY_MAP: Record<string, IndustryData> = Object.fromEntries(
    INDUSTRIES.map((i) => [i.slug, i])
);

/** All valid industry slugs for generateStaticParams. */
export const INDUSTRY_SLUGS = INDUSTRIES.map((i) => i.slug);
