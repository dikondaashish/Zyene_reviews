import { logger } from "@/lib/logger";
import { getActiveBusinessId } from "@/lib/auth/business-context";
import { createClient } from "@/lib/db/supabase/server";
import { CustomerManagement } from "@/components/customers/customer-management";
import { BusinessContextEmptyState } from "@/components/dashboard/business-context-empty-state";
import { DashboardFetchError } from "@/components/dashboard/dashboard-fetch-error";
import { UsersRound } from "lucide-react";
import { enrichCustomersWithReviewLinkage } from "@/lib/customers/review-linkage";
import { dedupeCustomersByIdentity } from "@/lib/customers/dedupe-by-identity";
import { fetchAllCustomerRows } from "@/lib/customers/fetch-all-customers";

export const metadata = {
    title: "Customers",
    description: "Everyone you can ask for a review.",
};

export default async function CustomersPage() {
    const { businessId, businesses } = await getActiveBusinessId();

    if (!businessId || businesses.length === 0) {
        return (
            <BusinessContextEmptyState
                icon={UsersRound}
                title="Add a business to manage customers"
                description="Customer lists and imports are scoped to a business location. Create one to get started, or open an existing business from the header."
            />
        );
    }

    const supabase = await createClient();
    
    // Paged read (one select stops at 1,000); the table shows the newest 5,000 like the API.
    let initialCustomers;
    try {
        const rows = await fetchAllCustomerRows(supabase, businessId);
        initialCustomers = dedupeCustomersByIdentity(
            await enrichCustomersWithReviewLinkage(supabase, businessId, rows),
        ).slice(0, 5000);
    } catch (error) {
        logger.error({ err: error }, "Error fetching initial customers:");
        return (
            <div className="max-w-[1200px] mx-auto px-4 py-8 sm:px-6">
                <DashboardFetchError
                    message="We couldn&apos;t load customers for this business. Check your connection and try again."
                    retryHref="/customers"
                />
            </div>
        );
    }

    return (
        <div className="mx-auto min-w-0 max-w-[1200px] overflow-x-hidden px-4 py-4 sm:px-5 sm:py-6 lg:px-6">
            <CustomerManagement businessId={businessId as string} initialCustomers={initialCustomers} />
        </div>
    );
}
