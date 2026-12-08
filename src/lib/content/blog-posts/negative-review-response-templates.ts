import type { BlogPostSource, ContentSection } from "@/lib/content/blog-types";
import { SIGNUP_URL } from "@/config/env";

const T2: readonly [string, string][] = [
    ["1. Long wait time", "Hi [Name], thank you for telling us about your visit, and I'm sorry you waited so long. That isn't the experience we want for anyone. We've looked at our scheduling for [day/time] and are adding cover at busy times. If you'd give us another chance, please reach me directly at [phone/email]. – [Manager name], [Business]"],
    ["2. Wrong or incomplete order", "Hi [Name], I'm sorry your order arrived without [item]. That's a mistake on our side, and we've reminded the team to double-check orders before they go out. Please contact me at [phone/email] so I can put this right. – [Manager name]"],
    ["3. Rude or unhelpful staff", "Hi [Name], thank you for letting us know. Every customer should be treated with respect, and I'm sorry that didn't happen on your visit. I've shared your feedback with the team and would like to hear more about what happened. You can reach me at [phone/email]. – [Manager name], [Business]"],
    ["4. Product or service didn't meet expectations", "Hi [Name], I'm sorry [product/service] didn't live up to what you expected. Your feedback about [specific issue] is useful and we're reviewing it with the team. I'd like to understand what went wrong and see what we can do. Please get in touch at [phone/email]. – [Manager name]"],
    ["5. Cleanliness complaint", "Hi [Name], thank you for raising this, and I'm sorry the [area] wasn't clean when you visited. That's not our standard. We've updated our cleaning checklist and I'm checking it personally this week. I hope you'll give us another try. – [Manager name], [Business]"],
    ["6. Price felt too high", "Hi [Name], thanks for your honest feedback on our pricing. We work hard to keep prices fair for [what's included], but I understand it didn't feel like good value this time. I'd be glad to talk through what happened at [phone/email]. – [Manager name]"],
    ["7. Problem not resolved on the day", "Hi [Name], I'm sorry your issue wasn't sorted out when you raised it with us. You shouldn't have to ask twice. I've followed up with the team, and I'd like to resolve it with you directly. Please call or email me at [phone/email]. – [Manager name], [Business]"],
];

const T3: readonly [string, string][] = [
    ["8. Good product, slow service", "Hi [Name], thank you for the kind words about [product] and for being honest about the wait. We're glad you enjoyed it, and we're working on getting orders out faster at busy times. We hope to see you again soon. – [Manager name], [Business]"],
    ["9. Average experience, no details given", "Hi [Name], thanks for taking the time to rate us. We'd really like to know what would have made your visit a 5-star one. If you have a minute, please share your thoughts at [phone/email]; it helps us improve. – [Manager name]"],
    ["10. Friendly staff, but the product was off", "Hi [Name], thank you for mentioning [staff/team]; we'll pass that on. I'm sorry [product] wasn't up to standard. We've checked [what you checked] with the team. Next time, please let us know on the spot and we'll fix it right away. – [Manager name]"],
    ["11. Booking or appointment problems", "Hi [Name], thanks for your feedback. I'm sorry booking your appointment was harder than it should have been. We're reviewing how [online/phone booking] works so it's quicker next time. If you need help with a future booking, contact me at [phone/email]. – [Manager name]"],
    ["12. Value for money", "Hi [Name], thank you for your review. We're glad you liked [positive point] and we hear you on value. We regularly review our [menu/services] and your feedback is part of that. I hope we can show you better value on your next visit. – [Manager name]"],
    ["13. Noise, parking or location issues", "Hi [Name], thanks for visiting and for the feedback. [Parking/noise] can be a challenge at busy times. A tip for next time: [practical advice, e.g. quieter hours or nearby parking]. We hope that makes your next visit easier. – [Manager name]"],
    ["14. Communication or follow-up was poor", "Hi [Name], thank you for the honest review. You're right that we should have kept you updated on [job/order], and I'm sorry we didn't. We're changing how we send updates so customers aren't left waiting. Please reach me at [phone/email] if anything is still open. – [Manager name]"],
];

const T4: readonly [string, string][] = [
    ["15. Great experience, one small issue", "Hi [Name], thank you so much for the great review! We're really glad you enjoyed [positive point]. Thanks too for mentioning [small issue]; we've already passed it on to the team. We look forward to seeing you again. – [Manager name], [Business]"],
    ["16. Loved it, but it was busy", "Hi [Name], thanks for the kind words! We're sorry it was so busy when you came in. If you'd like a quieter visit, [day/time] is usually calmer. Hope to see you again soon. – [Manager name], [Business]"],
    ["17. Four stars with no comment", "Hi [Name], thank you for the 4-star rating! We're glad you had a good experience. If there's anything that would have made it even better, we'd love to hear it at [phone/email]. – [Manager name], [Business]"],
    ["18. Praise for a staff member, minor complaint", "Hi [Name], thank you! We'll make sure [staff member] sees your kind words. We also hear you about [issue] and are looking at how to improve it. Thanks for helping us get better. – [Manager name], [Business]"],
    ["19. Repeat customer noticing a change", "Hi [Name], thank you for being a regular and for telling us what you've noticed about [change]. Feedback from customers who know us well matters a lot. We're looking at it, and I'd be happy to chat at [phone/email]. – [Manager name]"],
    ["20. Service business: good job, slow start", "Hi [Name], thank you for choosing [Business] and for the review! We're glad you're happy with the finished [job]. Sorry it took a while to get started; we're working on shorter lead times for new bookings. Thanks again for your patience. – [Manager name], [Business]"],
];

const toSections = (rows: readonly [string, string][]): ContentSection[] =>
    rows.flatMap(([h, text]) => [{ type: "h3", text: h }, { type: "p", text }]);

export const negativeReviewResponseTemplatesPost: BlogPostSource = {
    slug: "negative-review-response-templates",
    title: "Negative Review Response Templates: 20 Examples (2–4 Stars)",
    excerpt:
        "20 copy-and-paste negative review response templates for 2-, 3-, and 4-star Google reviews—plus the 4-part reply formula, 7 mistakes to avoid, and AI reply tips.",
    pillar: "responding-to-reviews",
    pillarLabel: "Responding to Reviews",
    publishedAt: "2026-12-08",
    dateModified: "2026-12-08",
    author: { name: "Karthik", role: "Founder" },
    metaTitle: "Negative Review Response Templates: 20 Examples (2–4 Stars)",
    metaDescription:
        "Copy-and-paste replies for 2-, 3- and 4-star reviews. 20 templates for slow service, wrong orders, pricing and mixed praise, plus what not to say.",
    keywords: [
        "negative review response templates", "how to respond to a negative review",
        "responding to negative reviews examples", "3-star review response",
        "how to respond to a 4-star review", "how to reply to a 2-star review",
        "google review reply examples", "mixed review response",
    ],
    relatedSlugs: [
        "how-to-respond-to-a-1-star-review",
        "how-to-respond-to-a-positive-review",
        "google-review-policy-update-2026",
    ],
    internalLinks: [
        { label: "5 One-Star Review Response Templates", href: "/blog/how-to-respond-to-a-1-star-review" },
        { label: "15 Positive Review Response Templates", href: "/blog/how-to-respond-to-a-positive-review" },
        { label: "Google Review Policy Update 2026", href: "/blog/google-review-policy-update-2026" },
        { label: "How to Handle Fake Google Reviews", href: "/blog/how-to-handle-fake-google-reviews" },
        { label: "AI Reply Mistakes to Avoid", href: "/blog/ai-reply-mistakes-to-avoid" },
        { label: "AI Review Replies with Tone Settings", href: "/features/ai-replies" },
        { label: "Automatic Review Replies", href: "/features/automatic-review-replies" },
        { label: "Transparent Pricing (Starts at $29.99/mo)", href: "/pricing" },
    ],
    faqs: [
        {
            question: "Should I respond to every 3-star review?",
            answer: "Yes. A 3-star reviewer is undecided, and a thoughtful reply is often what brings them back. Future customers also read how you handle middle-of-the-road feedback, so an unanswered 3-star review is a missed chance to show you listen.",
        },
        {
            question: "How long should a reply to a negative review be?",
            answer: "Aim for 40 to 80 words. That's enough to thank the customer, acknowledge the specific issue, explain your fix and offer a direct contact. Longer replies tend to sound defensive.",
        },
        {
            question: "Can I ask a customer to change their review?",
            answer: "You can fix the problem and let them decide for themselves. Don't offer refunds, discounts or gifts in exchange for an edited or deleted review, as that goes against Google's review policy.",
        },
        {
            question: "How quickly should I reply to a 2-star review?",
            answer: "As soon as you can give a calm, specific answer, ideally within a day or two. A fast reply shows the customer and future readers that you take feedback seriously.",
        },
        {
            question: "What should I do if the review is fake?",
            answer: "Don't reply with accusations. Flag the review in Google Business Profile and, if it stays up, post a short, polite reply saying you can't find a record of the visit and inviting the person to contact you.",
        },
    ],
    body: [
        {
            type: "summary",
            text: "Quick answer: How do you respond to a 2-, 3- or 4-star review? Thank the customer by name, acknowledge the specific problem they mentioned, say briefly what you are doing about it, and invite them to contact you directly to put it right. Keep it under 80 words, sign it with a real name, and never argue or ask them to change their rating. With Zyene Reviews, AI replies draft tone-matched responses in seconds.",
        },
        {
            type: "p",
            text: "A 1-star review is easy to spot and most owners have a reply ready for it. The 2-, 3- and 4-star reviews are harder. The customer liked some things, disliked others, and is still deciding whether to come back. How you reply decides which way they go, and every future customer reading your Google profile sees it too. Already dealing with a 1-star review? Use our 1-star review response templates (/blog/how-to-respond-to-a-1-star-review). For happy customers, see our 15 positive review response templates (/blog/how-to-respond-to-a-positive-review).",
        },
        { type: "h2", text: "How to reply to a mixed review: the 4-part formula" },
        {
            type: "ol",
            items: [
                "Thank and name. Use the reviewer's first name and thank them for the feedback, not just for the visit.",
                "Acknowledge the specific issue. Repeat what went wrong in your own words ('the 40-minute wait', 'the cold fries'). A generic 'sorry for any inconvenience' tells readers you didn't read the review.",
                "Say what you are doing. One sentence on the fix: a conversation with the team, a process change, a follow-up. Only promise what you will actually do.",
                "Take it offline. Give a named person and a direct phone number or email so the customer can reach someone who can help.",
            ],
        },
        {
            type: "table",
            table: {
                headers: ["Star rating", "What the customer is telling you", "Tone to use"],
                rows: [
                    ["2 stars", "Mostly disappointed, one or two things went OK", "Apologetic, action-focused"],
                    ["3 stars", "Neutral: some good, some bad", "Appreciative, curious about what to improve"],
                    ["4 stars", "Happy overall, one thing held back the fifth star", "Warm, thankful, address the one issue"],
                ],
            },
        },
        {
            type: "image",
            image: {
                src: "/images/blog/negative_review_response_templates_2026.jpg",
                alt: "Local business manager calmly writing a thoughtful reply to a 3-star Google review on a laptop",
                width: 1200,
                height: 675,
                caption: "Calm, specific replies to 2-, 3-, and 4-star reviews win back undecided customers and build trust with future readers.",
            },
        },
        { type: "h2", text: "2-star review response templates (7 examples)" },
        { type: "p", text: "A 2-star reviewer is close to leaving for good. Lead with a clear apology and a concrete next step." },
        ...toSections(T2),
        { type: "h2", text: "3-star review response templates (7 examples)" },
        { type: "p", text: "A 3-star review is a neutral verdict. Thank them for the good parts, take the criticism seriously, and show you want to earn a better score next time." },
        ...toSections(T3),
        {
            type: "image",
            image: {
                src: "/images/blog/replying_to_google_review_laptop_dashboard.jpg",
                alt: "Business owner customizing a Google review response template inside the dashboard",
                width: 1200,
                height: 675,
                caption: "Tailoring the first two lines to each customer's exact feedback prevents copy-paste fatigue.",
            },
        },
        { type: "h2", text: "4-star review response templates (6 examples)" },
        { type: "p", text: "A 4-star review is a happy customer with one small reservation. Many owners skip these replies, which means missing an easy chance to win the fifth star." },
        ...toSections(T4),
        { type: "h2", text: "7 mistakes to avoid when replying to negative reviews" },
        {
            type: "ul",
            items: [
                "Copy-pasting the same reply everywhere. Readers notice identical replies. Change at least the first two lines to match the review.",
                "Arguing or correcting the customer in public. Even if they're wrong, a defensive reply looks worse than the review. Take the details offline.",
                "Offering something in exchange for a better rating. Asking a customer to update or remove a review in return for a refund, discount or freebie breaks Google's rules—see our Google Review Policy Update 2026 (/blog/google-review-policy-update-2026).",
                "Sharing personal details. Don't mention order numbers, appointment details or anything that identifies the customer—especially in healthcare, legal and financial services.",
                "Over-apologising with no action. 'We're so sorry' three times without a fix reads as empty. One apology plus one concrete step is enough.",
                "Leaving 4-star reviews unanswered. These are your easiest wins and future customers read them too.",
                "Writing replies Google won't publish. Links, promotional language or offensive wording can stop your reply from appearing.",
            ],
        },
        {
            type: "image",
            image: {
                src: "/images/blog/review_response_generator_dashboard.jpg",
                alt: "Zyene Reviews AI reply assistant drafting a tone-matched owner response in seconds",
                width: 1200,
                height: 675,
                caption: "Zyene Reviews drafts tailored replies with your chosen tone settings so you can review and post in seconds.",
            },
        },
        { type: "h2", text: "Reply to every review in minutes with Zyene Reviews" },
        {
            type: "p",
            text: "Writing a fresh, specific reply for every 2-, 3- and 4-star review takes time. Zyene Reviews is the best-value platform for busy local teams—drafting a response for each new review in your chosen tone so you can check it, edit it, and post it in a couple of clicks starting at $29.99/month.",
        },
        {
            type: "cta",
            text: "Start your free trial of Zyene Reviews and clear your 2-, 3-, and 4-star review backlog this week with AI replies and custom tone settings.",
            ctaLabel: "Try Zyene AI Replies Free for 7 Days →",
            ctaHref: SIGNUP_URL,
            ctaTrackLocation: "blog_negative_templates_bottom",
        },
    ],
};

