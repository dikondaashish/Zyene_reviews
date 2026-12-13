import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ get: vi.fn(), set: vi.fn(), load: vi.fn() }));
vi.mock("@/lib/logger", () => ({ logger: { warn: vi.fn() } }));
vi.mock("@/lib/db/redis", () => ({ redis: { get: m.get, set: m.set } }));
vi.mock("@/app/w/[slug]/load-widget-page-data", () => ({ loadWidgetPageData: m.load }));

import { loadWidgetPageDataCached } from "@/app/w/[slug]/load-widget-page-data-cached";

describe("widget page data cache", () => {
    beforeEach(() => vi.clearAllMocks());

    it("serves a cached copy without touching the database", async () => {
        m.get.mockResolvedValue({ kind: "not-found" });
        expect(await loadWidgetPageDataCached("Acme", "carousel", false)).toEqual({ kind: "not-found" });
        expect(m.get).toHaveBeenCalledWith("widget-page:v1:acme:carousel:0");
        expect(m.load).not.toHaveBeenCalled();
    });

    it("loads and caches for 5 minutes on a miss, and still works when Redis fails", async () => {
        m.get.mockResolvedValue(null);
        m.load.mockResolvedValue({ kind: "subscription", businessName: "Acme" });
        await loadWidgetPageDataCached("acme", "grid", true);
        expect(m.set).toHaveBeenCalledWith("widget-page:v1:acme:grid:1", expect.anything(), { ex: 300 });
        m.get.mockRejectedValue(new Error("down"));
        m.set.mockRejectedValue(new Error("down"));
        expect(await loadWidgetPageDataCached("acme", "grid", true)).toEqual({ kind: "subscription", businessName: "Acme" });
    });
});
