import { LandingHero } from "@/components/marketing/landing-hero";

export function EnterpriseHeroSection() {
    return (
        <LandingHero
            eyebrow="Zyene for enterprise"
            title="Review management for multi-location businesses"
            description="Set a clear standard for review requests, thoughtful responses, private feedback follow-up, and reporting. Then tailor an Enterprise plan around your organization."
            image={{ src: "/marketing/about/team-collaboration-candid-v2.webp", alt: "A team planning work across business locations" }}
            primary={{ label: "Book a demo", href: "/demo" }}
            secondary={{ label: "Start 7-day free trial", href: "/signup" }}
        />
    );
}
