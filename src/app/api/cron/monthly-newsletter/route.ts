export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { runCronJob } from "@/lib/cron/run-cron-job";
import { runMonthlyNewsletter } from "@/services/cron/monthly-newsletter-run";

/**
 * Monthly marketing newsletter to blog/partners subscribers.
 * Schedule: days 1-7 of each month, 10:00 - GET with Authorization: Bearer CRON_SECRET
 * (cron-jobs.org: "0 10 1-7 * *"). Day 1 sends; later days finish anyone a cut-short or failed
 * run missed, and send nothing twice.
 */
export const maxDuration = 300;

export async function GET(request: Request) {
    return runCronJob(request, { name: "monthly-newsletter", cadence: "daily", leaseSeconds: 1800 }, async () => {
        const result = await runMonthlyNewsletter();
        return NextResponse.json({ success: result.failed === 0, ...result }, { status: result.failed === 0 ? 200 : 502 });
    });
}
