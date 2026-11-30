import { LandingHero } from "@/components/marketing/landing-hero";

export function SecurityHeroSection() {
    return (
        <LandingHero
            eyebrow="Security & trust"
            title="Security and trust at Zyene Reviews"
            description="Learn how Zyene Reviews protects business data, manages access, and connects securely to your review platforms."
            variant="reading"
            media={{ kind: "none" }}
            primary={{ label: "Data retention policy", href: "/data-retention" }}
            secondary={{ label: "Privacy policy", href: "/privacy" }} />
    );
}
