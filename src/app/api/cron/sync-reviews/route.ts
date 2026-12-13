import { logger } from "@/lib/logger";
import { fetchAllReviewRowsPaginated } from "@/lib/reviews/fetch-reviews-paginated";
import { createAdminClient } from "@/lib/db/supabase/admin";
export const dynamic = "force-dynamic";

import { inngest } from "@/services/inngest/client";
import { NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";
import { pingReviewSyncHeartbeat } from "@/lib/monitoring/review-sync-heartbeat";
import { RECURRING_SYNC_ELIGIBLE_STATUSES } from "@/services/google/recurring-sync-eligibility";
import { runCronJob } from "@/lib/cron/run-cron-job";

export async function GET(request: Request) {
    return runCronJob(request, { name: "sync-reviews", cadence: "twelve-hour" }, async ({ occurrenceKey }) => {
        try {
            const admin = createAdminClient();

            // 2. Fetch every connected review platform.
            // `idle` is the state finalizeGoogleSync leaves behind after a SUCCESSFUL sync, so
            // filtering on `active` alone silently evicted each platform the moment it worked.
            // See RECURRING_SYNC_ELIGIBLE_STATUSES. Overlap is prevented downstream by
            // acquire_platform_lock + enforceSyncCooldown, not by this filter.
            // Paged: one select stops at 1,000 rows and the rest would never sync.
            const { data: platforms, error } = await fetchAllReviewRowsPaginated<{ id: string; platform: string }>(1000, (from, to) =>
                admin.from("review_platforms").select("id, platform")
                    .in("sync_status", [...RECURRING_SYNC_ELIGIBLE_STATUSES])
                    .in("platform", ["google", "yelp", "facebook"])
                    .order("id").range(from, to));

            if (error) {
                logger.error({ err: error }, "[Cron] Failed to fetch platforms:");
                Sentry.captureException(error, {
                    tags: { route: "cron-sync-reviews", step: "fetch_platforms" },
                });
                await pingReviewSyncHeartbeat(false);
                return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
            }

            // 3. Dispatch background jobs via Inngest
            if (platforms && platforms.length > 0) {
                try {
                    // Sent in chunks so a large platform list stays within one request's size.
                    for (let i = 0; i < platforms.length; i += 500) await inngest.send(
                        platforms.slice(i, i + 500).map((p) => ({
                            id: `cron:sync-reviews:${occurrenceKey}:${p.id}`,
                            name: "review/sync.platform",
                            data: {
                                platformId: p.id,
                                platformType: p.platform as "google" | "yelp" | "facebook",
                            },
                        })),
                    );
                } catch (inngestError) {
                    logger.error({ err: inngestError }, "[Cron] Inngest dispatch failed:");
                    Sentry.captureException(inngestError, {
                        tags: { route: "cron-sync-reviews", step: "inngest_dispatch" },
                    });
                    await pingReviewSyncHeartbeat(false);
                    throw inngestError;
                }
            }

            // 4. Heartbeat success ping!
            await pingReviewSyncHeartbeat(true);

            return NextResponse.json({
                success: true,
                dispatched: platforms?.length || 0,
                message: "Background synchronization fanned out",
            });
        } catch (error: unknown) {
            logger.error({ err: error }, "[Cron] Unexpected error in sync-reviews:");
            Sentry.captureException(error, {
                tags: { route: "cron-sync-reviews", step: "unexpected" },
            });

            // Final attempt to notify monitoring of failure
            await pingReviewSyncHeartbeat(false);

            // The message is logged and sent to Sentry above; echoing it back to the
            // caller only widens what an unauthenticated prober could learn from a
            // 500, and adds nothing for the scheduler, which just retries.
            return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
        }
    });
}
