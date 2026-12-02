import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { refreshKeywordDemand } from "@/services/aeo/prompts/refresh-keyword-demand";
import { createFakeDb } from "./helpers/fake-supabase";

describe("keyword demand refresh (paid DataForSEO call)", () => {
    beforeEach(() => {
        vi.stubEnv("DATAFORSEO_LOGIN", "l");
        vi.stubEnv("DATAFORSEO_PASSWORD", "p");
    });
    afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

    it("does not call the provider when every prompt was measured in the last 30 days", async () => {
        const fetchSpy = vi.fn();
        vi.stubGlobal("fetch", fetchSpy);
        const db = createFakeDb({
            businesses: [{ id: "b", city: "Austin", state: "TX", country: "US" }],
            aeo_prompts: [{ id: "p1", business_id: "b", prompt_text: "best tacos", is_active: true }],
            aeo_prompt_demand_estimates: [{ business_id: "b", prompt_id: "p1", measured_at: new Date().toISOString() }],
        });
        expect(await refreshKeywordDemand(db.client as never, "b")).toEqual({ skipped: "recently_measured" });
        expect(fetchSpy).not.toHaveBeenCalled();
    });
});
