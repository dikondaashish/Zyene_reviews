import { describe, expect, it, vi } from "vitest";
import { createFakeDb } from "./helpers/fake-supabase";

const recent = new Date().toISOString();
const samples = Array.from({ length: 1200 }, (_, i) => ({
    id: `s${String(i).padStart(5, "0")}`, business_id: "b1", engine_id: "chatgpt", status: "completed",
    model_id: "m", is_estimated: false, answer_storage_path: "x", sampled_at: recent,
}));
const db = createFakeDb({
    aeo_samples: [...samples, { ...samples[0], id: "old", sampled_at: "2020-01-01T00:00:00.000Z" }],
    aeo_brand_mentions: [
        ...samples.slice(0, 600).map((s, i) => ({ id: `m${i}`, sample_id: s.id, business_id: "b1", brand_kind: "own", cited_only: false })),
        { id: "m-old", sample_id: "old", business_id: "b1", brand_kind: "own", cited_only: false },
    ],
});
db.maxRows = 1000;
vi.mock("@/lib/db/supabase/admin", () => ({ createAdminClient: () => db.client }));
vi.mock("@/app/api/v1/_lib/auth", () => ({
    authorizeAeoScope: async () => ({ ok: true, businessId: "b1" }),
    corsPreflight: () => new Response(null), withCors: (r: Response) => r,
}));
const metrics = vi.hoisted(() => ({ overall: vi.fn(() => ({})), engines: vi.fn(() => []) }));
vi.mock("@/services/aeo/reporting/visibility-metrics", () => ({
    computeOverallVisibility: metrics.overall, computeEngineVisibility: metrics.engines,
}));

import { GET } from "@/app/api/v1/aeo/scores/route";

describe("GET /api/v1/aeo/scores", () => {
    it("uses every sample in the 30-day window and only their mentions", async () => {
        const res = await GET(new Request("https://x.test/api/v1/aeo/scores") as never);
        expect(res.status).toBe(200);
        const facts = (metrics.overall.mock.calls as unknown as Array<[Array<{ ownBrandNamed: boolean }>]>)[0][0];
        expect(facts).toHaveLength(1200);
        expect(facts.filter((f) => f.ownBrandNamed)).toHaveLength(600);
    });
});
