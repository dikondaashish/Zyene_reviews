"use server";

import { logger } from "@/lib/logger";
import { createClient } from "@/lib/db/supabase/server";
import { revalidatePath } from "next/cache";
import { canManageCompetitors } from "@/lib/competitors/watch-access";

export async function deleteCompetitor(
    id: string,
    businessId: string
): Promise<{ success: boolean; error?: string }> {
    try {
        const supabase = await createClient();

        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            return {
                success: false,
                error: "You are not authenticated.",
            };
        }

        // Check business membership
        const { data: member, error: memberError } = await supabase
            .from("business_members")
            .select("role")
            .eq("business_id", businessId)
            .eq("user_id", user.id)
            .single();

        if (memberError || !member) {
            return {
                success: false,
                error: "You don't have access to this business.",
            };
        }

        if (!canManageCompetitors(member.role)) {
            return {
                success: false,
                error: "You don't have permission to remove competitors.",
            };
        }

        const { data: businessRow } = await supabase
            .from("businesses")
            .select("organization_id")
            .eq("id", businessId)
            .maybeSingle();
        const organizationId = businessRow?.organization_id ?? null;

        const { data: deleted, error } = await supabase
            .from("competitors")
            .delete()
            .eq("id", id)
            .eq("business_id", businessId)
            .select("id");

        if (error) {
            logger.error({ err: error }, "Database error deleting competitor:");
            return {
                success: false,
                error: "Failed to remove competitor. Please try again.",
            };
        }
        if (!deleted?.length) {
            return { success: false, error: "Competitor not found or you don't have permission to remove it." };
        }

        // Recorded only once the competitor is really gone.
        try {
            if (organizationId) {
                await supabase.from("events").insert({
                    organization_id: organizationId,
                    business_id: businessId,
                    user_id: user.id,
                    event_type: "competitor.removed",
                    entity_type: "competitor",
                    entity_id: id,
                    metadata: {},
                });
            }
        } catch (eventError) {
            logger.error({ err: eventError }, "Failed to write competitor removal audit event:");
        }

        revalidatePath("/competitors");
        return { success: true };
    } catch (error: unknown) {
        logger.error({ err: error }, "Unexpected error deleting competitor:");
        return {
            success: false,
            error: "An unexpected error occurred. Please try again.",
        };
    }
}
