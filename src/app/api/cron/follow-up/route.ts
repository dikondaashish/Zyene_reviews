import { logger } from "@/lib/logger";
import { fetchAllReviewRowsPaginated } from "@/lib/reviews/fetch-reviews-paginated";
import { createAdminClient } from "@/lib/db/supabase/admin";
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { inngest } from "@/services/inngest/client";
import { pingFollowUpHeartbeat } from "@/lib/monitoring/follow-up-heartbeat";
import { runCronJob } from "@/lib/cron/run-cron-job";

/**
 * Fan-out follow-up processing for active campaigns with follow-ups enabled.
 * Schedule externally every 15 minutes with `Authorization: Bearer CRON_SECRET`.
 *
 * Heartbeat: pings Better Stack on success even when there are zero campaigns, so quiet days
 * do not look like outages. Set `BETTERSTACK_FOLLOW_UP_HEARTBEAT_URL` and align the monitor interval
 * with how often this route runs.
 */
export async function GET(request: Request) {
    return runCronJob(request, { name: "follow-up", cadence: "fifteen-minute" }, async ({ occurrenceKey }) => {
        try {
            const admin = createAdminClient();

            // 1. Fetch campaigns that have follow-ups enabled
            // Paged: one select stops at 1,000 rows. Only the id is used below.
            const { data: campaigns, error: campaignError } = await fetchAllReviewRowsPaginated<{ id: string }>(1000, (from, to) =>
                admin.from("campaigns").select("id")
                    .eq("status", "active").eq("follow_up_enabled", true)
                    .order("id").range(from, to));

            if (campaignError) throw campaignError;

            if (!campaigns || campaigns.length === 0) {
                // Cron ran successfully; still ping so Better Stack does not treat “no work” as downtime.
                await pingFollowUpHeartbeat(true);
                return NextResponse.json({
                    success: true,
                    processed: 0,
                    message: "No active follow-up campaigns found",
                });
            }

            // 2. Dispatch background jobs via Inngest
            for (let i = 0; i < campaigns.length; i += 500) await inngest.send(
                campaigns.slice(i, i + 500).map((c) => ({
                    id: `cron:follow-up:${occurrenceKey}:${c.id}`,
                    name: "cron/follow-up.campaign",
                    data: { campaignId: c.id },
                })),
            );

            await pingFollowUpHeartbeat(true);

            return NextResponse.json({
                success: true,
                dispatched: campaigns.length,
                message: "Follow-up background jobs fanned out",
            });
        } catch (error: unknown) {
            logger.error({ err: error }, "[Cron] Follow-up job failed:");
            await pingFollowUpHeartbeat(false);
            return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
        }
    });
}
