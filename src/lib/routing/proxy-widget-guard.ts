import { NextResponse, type NextRequest } from "next/server";
import { widgetRateLimit } from "@/lib/auth/rate-limit";
import { memoryRateLimit } from "@/lib/auth/memory-rate-limit";

const WIDGET_LIMIT_PER_MIN = 120;

/**
 * Per-IP limit for the public review widget. Embeds load once per page view, so this only
 * stops scripted hammering. Falls back to a per-instance limit when Redis is down.
 */
export async function widgetRateLimitResponse(request: NextRequest): Promise<NextResponse | null> {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
        || request.headers.get("x-real-ip") || "anonymous";
    let allowed: boolean;
    try {
        allowed = (await widgetRateLimit.limit(ip)).success;
    } catch {
        allowed = memoryRateLimit(`widget:${ip}`, WIDGET_LIMIT_PER_MIN, 60_000);
    }
    return allowed ? null : new NextResponse("Too many requests", { status: 429, headers: { "Retry-After": "60" } });
}
