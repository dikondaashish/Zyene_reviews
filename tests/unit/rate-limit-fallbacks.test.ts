import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ global: vi.fn(), widget: vi.fn() }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));
vi.mock("@/lib/auth/rate-limit", () => ({ globalApiRateLimit: { limit: m.global }, widgetRateLimit: { limit: m.widget } }));

import { NextRequest } from "next/server";
import { memoryRateLimit, resetMemoryRateLimit } from "@/lib/auth/memory-rate-limit";
import { handleApiGuards } from "@/lib/routing/proxy-api-guards";
import { widgetRateLimitResponse } from "@/lib/routing/proxy-widget-guard";

const req = (path: string, ip = "1.2.3.4") => new NextRequest(`https://app.x.test${path}`, { headers: { "x-forwarded-for": ip } });

describe("rate limits when Redis is down", () => {
    beforeEach(() => { vi.clearAllMocks(); resetMemoryRateLimit(); });

    it("memory limiter allows up to the limit per window, then refuses", () => {
        const now = 1_000;
        for (let i = 0; i < 3; i++) expect(memoryRateLimit("k", 3, 60_000, now)).toBe(true);
        expect(memoryRateLimit("k", 3, 60_000, now)).toBe(false);
        expect(memoryRateLimit("k", 3, 60_000, now + 60_001)).toBe(true);
    });

    it("the global API limit still applies through the in-memory fallback", async () => {
        m.global.mockRejectedValue(new Error("redis down"));
        let last: Response | null = null;
        for (let i = 0; i < 151; i++) last = await handleApiGuards(req("/api/v1/reviews"), "/api/v1/reviews", "app.x.test");
        expect(last?.status).toBe(429);
    });

    it("limits the public widget per IP, also without Redis", async () => {
        m.widget.mockResolvedValueOnce({ success: false });
        expect((await widgetRateLimitResponse(req("/w/acme")))?.status).toBe(429);
        m.widget.mockRejectedValue(new Error("redis down"));
        expect(await widgetRateLimitResponse(req("/w/acme", "9.9.9.9"))).toBeNull();
    });
});
