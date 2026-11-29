import { createClient } from "@/lib/db/supabase/server";
import { redirect } from "next/navigation";
import { getActiveBusinessId } from "@/lib/auth/business-context";
import { fetchVisibleReviewRollupsByBusinessIds } from "@/lib/reviews/visible-review-rollups";
import { BusinessesPageHeader } from "@/app/(dashboard)/businesses/businesses-page-header";
import { BusinessesCardsSection } from "@/app/(dashboard)/businesses/businesses-cards-section";

import { BusinessPlanUsage } from "@/components/businesses/business-plan-usage";

export default async function BusinessesPage({ searchParams }: { searchParams?: Promise<{ add_business?: string }> }) {
    const addFailed = (await searchParams)?.add_business === "failed";
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { businesses, organization, businessId: activeBusinessId } = await getActiveBusinessId();
    const maxLocations = organization?.max_businesses || 1;
    const atLimit = businesses.length >= maxLocations;

    const visibleReviewStats = await fetchVisibleReviewRollupsByBusinessIds(
        supabase,
        businesses.map((b) => b.id)
    );

    return (
        <div className="flex min-w-0 flex-col gap-7">
            <BusinessesPageHeader atLimit={atLimit} organizationName={organization?.name} />
            {addFailed && (
                <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                    We couldn&apos;t add that business. Nothing was charged or changed; please try again.
                </p>
            )}
            <BusinessesCardsSection
                businesses={businesses}
                activeBusinessId={activeBusinessId}
                visibleReviewStats={visibleReviewStats}
            />
            <BusinessPlanUsage count={businesses.length} limit={maxLocations} />
        </div>
    );
}
