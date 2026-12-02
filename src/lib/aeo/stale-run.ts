/**
 * A geo-grid or website check still "running" after this long was cut off (function timeout,
 * a crash) without recording a failure; it must not block new runs forever.
 */
export const STALE_RUN_MINUTES = 60;

export function isActiveRun(status: string | null | undefined, startedAt: string | null | undefined, now = Date.now()): boolean {
    if (status !== "running") return false;
    if (!startedAt) return false;
    return now - new Date(startedAt).getTime() < STALE_RUN_MINUTES * 60_000;
}
