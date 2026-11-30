import { LandingHero } from "@/components/marketing/landing-hero";

export function BlogHeroSection() {
    return (
        <LandingHero
            eyebrow="The local business journal"
            title="Review management and local SEO guides for local businesses"
            description="Practical guides for earning trust, responding with care, and growing a local business."
            variant="directory"
            media={{ kind: "none" }}
        />
    );
}
