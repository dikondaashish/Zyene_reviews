/**
 * Per-server-instance fixed-window limiter, used only when Redis (the shared limiter) is
 * unreachable. Weaker than the shared limit (each instance counts separately) but far better
 * than no limit at all during a Redis outage.
 */
type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();
const MAX_KEYS = 20_000;

export function memoryRateLimit(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
    const bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
        if (buckets.size >= MAX_KEYS) {
            for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
            if (buckets.size >= MAX_KEYS) buckets.clear();
        }
        buckets.set(key, { count: 1, resetAt: now + windowMs });
        return true;
    }
    bucket.count += 1;
    return bucket.count <= limit;
}

/** Test helper. */
export function resetMemoryRateLimit(): void {
    buckets.clear();
}
