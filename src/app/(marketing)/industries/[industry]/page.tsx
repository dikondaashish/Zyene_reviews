import type { Metadata } from "next";
import { industryAlternates } from "@/lib/seo/industry-alternates";
import { mergeMarketingSocial } from "@/lib/seo/marketing-page-metadata";
import { INDUSTRY_MAP, INDUSTRY_SLUGS } from "@/lib/industries/industry-data";

export function generateStaticParams() {
    return INDUSTRY_SLUGS.map((slug) => ({ industry: slug }));
}

export async function generateMetadata(
    { params }: { params: Promise<{ industry: string }> }
): Promise<Metadata> {
    const { industry: slug } = await params;
    const data = INDUSTRY_MAP[slug];
    if (!data) return {};
    return mergeMarketingSocial({
        title: data.metaTitle,
        description: data.metaDescription,
        alternates: industryAlternates(slug),
        keywords: data.targetKeywords,
        openGraph: {
            title: data.socialTitle ?? data.metaTitle,
            description: data.metaDescription,
            url: `https://www.zyenereviews.com/industries/${slug}`,
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: data.socialTitle ?? data.metaTitle,
            description: data.metaDescription,
        },
    }, { ownShareImage: true });
}

import PageView from "./page-view";

export default PageView;
