export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { selectAllIn, selectAllPaged } from "@/lib/db/select-all-in";
import { logger } from "@/lib/logger";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { inngest } from "@/services/inngest/client";
import { runCronJob } from "@/lib/cron/run-cron-job";
import { PLAN_CREDIT_GRANTS_MICRO_USD } from "@/services/aeo/billing/billing-constants";

const AEO_ELIGIBLE_PLAN_IDS = Object.keys(PLAN_CREDIT_GRANTS_MICRO_USD);

/**
 * F8 detection fan-out - daily, every AEO-eligible business, no per-business
 * slot. Unlike E-10 (sampling) and E-3 (crawling), detection is pure reads
 * against data that already exists; there is no external call to spread
 * load against, so there is nothing E-10's slot mechanism would protect.
 *
 * Registered daily at 09:00 UTC - after the 1-8 UTC sampling window closes,
 * so detection reads the night's fresh samples rather than racing them. The
 * digest runs an hour later, at 10:00, giving detection room to finish before
 * anything is emailed.
 *
 * AEO_LIVE_ALERTING remains the separate gate, checked inside the alert
 * worker: with it unset this cron fans out events that create no alerts and
 * send no email.
 */
export async function GET(request: Request) {
    return runCronJob(request, { name: "aeo-alert-scheduler", cadence: "daily" }, async ({ occurrenceKey }) => {
        try {
            const admin = createAdminClient();
            // Paged (and chunked): one select stops at 1,000 rows and later businesses got no check.
            const orgs = await selectAllPaged<{ id: string }>("aeo-alert-scheduler orgs", (from, to) => admin
                .from("organizations").select("id")
                .in("plan", AEO_ELIGIBLE_PLAN_IDS).in("plan_status", ["active", "trialing"])
                .order("id").range(from, to));
            const businesses = await selectAllIn<{ id: string; organization_id: string }>(orgs.map((o) => o.id),
                "aeo-alert-scheduler businesses", (chunk, from, to) => admin
                    .from("businesses").select("id, organization_id")
                    .in("organization_id", chunk).order("id").range(from, to));
            if (businesses.length === 0) {
                return NextResponse.json({ success: true, dispatched: 0 });
            }

            for (let i = 0; i < businesses.length; i += 500) await inngest.send(
                businesses.slice(i, i + 500).map((b) => ({
                    id: `cron:aeo-alert-scheduler:${occurrenceKey}:${b.id}`,
                    name: "aeo/alert-check.requested" as const,
                    data: { businessId: b.id, organizationId: b.organization_id },
                })),
            );

            return NextResponse.json({
                success: true,
                dispatched: businesses.length,
            });
        } catch (error: unknown) {
            logger.error({ err: error }, "[cron/aeo-alert-scheduler] fan-out failed:");
            return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
        }
    });
}
