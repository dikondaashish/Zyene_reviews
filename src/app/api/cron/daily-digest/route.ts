import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { pingWeeklyDigestHeartbeat } from "@/lib/monitoring/weekly-digest-heartbeat";
import { runCronJob } from "@/lib/cron/run-cron-job";

export const dynamic = "force-dynamic";

/** A weekly digest that finished within this window counts as healthy (a week plus a day of slack). */
const WEEKLY_DIGEST_MAX_AGE_MS = 8 * 24 * 60 * 60 * 1000;

/**
 * Daily Better Stack heartbeat for the weekly digest monitor (no email fan-out).
 *
 * It used to ping "ok" every day regardless, which kept the monitor green even when the
 * weekly digest never ran. It now reports the weekly job's real state: ok only when a
 * weekly-digest run completed in the last 8 days.
 */
export async function GET(request: Request) {
    return runCronJob(request, { name: "daily-digest", cadence: "daily" }, async () => {
        const since = new Date(Date.now() - WEEKLY_DIGEST_MAX_AGE_MS).toISOString();
        const { data, error } = await createAdminClient().from("cron_job_runs").select("id")
            .eq("job_name", "weekly-digest").eq("status", "completed").gte("completed_at", since).limit(1);
        if (error) return NextResponse.json({ error: "Could not read digest runs" }, { status: 500 });

        const healthy = (data ?? []).length > 0;
        await pingWeeklyDigestHeartbeat(healthy);
        return NextResponse.json({ ok: true, weeklyDigestHealthy: healthy });
    });
}
