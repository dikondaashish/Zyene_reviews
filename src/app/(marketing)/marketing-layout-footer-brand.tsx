import Image from "next/image";
import Link from "next/link";
import { ZyeneReviewsLogoMark } from "@/components/brand/zyene-reviews-logo-mark";

export function MarketingLayoutFooterBrand() {
    return (
        <div className="col-span-2 sm:col-span-3 md:col-span-4 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
                <ZyeneReviewsLogoMark size={32} />
                <span className="font-bold text-base text-foreground">
                    <span className="text-primary">Zyene</span> Reviews
                </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                Zyene Reviews is review management software that helps local businesses collect Google reviews, reply with AI, and track their reputation.
            </p>
            <p className="mt-6 text-xs text-muted-foreground/70">
                © {new Date().getFullYear()} Zyene, Inc.
            </p>
            <a
                href="https://zplatform.ai/"
                target="_blank"
                rel="noopener"
                title="Featured on zPlatform.ai"
                className="mt-6 inline-block"
            >
                <Image
                    src="https://zplatform.ai/badges/zplatform-featured.png"
                    alt="Featured on zPlatform"
                    width={250}
                    height={60}
                    loading="lazy"
                    unoptimized
                    className="h-11 w-auto"
                />
            </a>
        </div>
    );
}
