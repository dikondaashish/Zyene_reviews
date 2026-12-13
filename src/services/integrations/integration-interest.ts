import { z } from "zod";
import { logger } from "@/lib/logger";
import { requireUser } from "@/app/api/_shared/auth";
import { ApiRouteError } from "@/app/api/_shared/errors";
import { apiError, apiOk } from "@/app/api/_shared/responses";
import { getActiveBusinessId } from "@/lib/auth/business-context";
import { createAdminClient } from "@/lib/db/supabase/admin";

const interestSchema = z.object({ integration: z.string().trim().min(1).max(60) });

/**
 * "Notify me when available" on a coming-soon integration. It used to show a toast and
 * record nothing; now each request is an `integration.interest` event (once per user and
 * integration), so the team has a real list of who to tell.
 */
export async function handleIntegrationInterest(request: Request) {
    try {
        const parsed = interestSchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return apiError("Invalid integration", { status: 400 });
        const { user } = await requireUser();
        const { businessId, organization } = await getActiveBusinessId();
        if (!businessId || !organization?.id) return apiError("No active business", { status: 400 });

        const admin = createAdminClient();
        const integration = parsed.data.integration;
        const { data: existing } = await admin.from("events").select("id")
            .eq("user_id", user.id).eq("event_type", "integration.interest").eq("entity_id", integration).limit(1);
        if (!existing?.length) {
            const { error } = await admin.from("events").insert({
                organization_id: organization.id, business_id: businessId, user_id: user.id,
                event_type: "integration.interest", entity_type: "integration", entity_id: integration,
                metadata: { integration, email: user.email ?? null },
            });
            if (error) throw error;
        }
        return apiOk({ recorded: true });
    } catch (error) {
        if (error instanceof ApiRouteError) return apiError(error.message, { status: error.status });
        logger.error({ err: error }, "[integrations] interest not recorded");
        return apiError("Could not save your request. Please try again.", { status: 500 });
    }
}
