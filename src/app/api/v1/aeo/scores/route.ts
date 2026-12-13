import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { selectAllIn, selectAllPaged } from "@/lib/db/select-all-in";
import { authorizeAeoScope, corsPreflight, withCors } from "@/app/api/v1/_lib/auth";
import { computeEngineVisibility, computeOverallVisibility, type SampleFact } from "@/services/aeo/reporting/visibility-metrics";
import type { AnswerEngineId } from "@/services/aeo/engines/engine-types";

export async function OPTIONS() { return corsPreflight(); }

export async function GET(req: NextRequest) {
    const auth = await authorizeAeoScope(req, "scores:read");
    if (!auth.ok) return auth.response;
    const since = new Date();
    since.setDate(since.getDate() - 30);
    const admin = createAdminClient();
    type SampleRow = { id: string; engine_id: string; status: string; model_id: string | null; is_estimated: boolean; answer_storage_path: string | null; sampled_at: string };
    let samples: SampleRow[];
    let named: Set<string>;
    try {
        // Paged: a busy business has far more than 1,000 samples a month. Mentions are read for
        // these samples only, so the window matches.
        samples = await selectAllPaged<SampleRow>("aeo scores samples", (from, to) => admin.from("aeo_samples")
            .select("id, engine_id, status, model_id, is_estimated, answer_storage_path, sampled_at")
            .eq("business_id", auth.businessId).gte("sampled_at", since.toISOString())
            .order("id", { ascending: true }).range(from, to));
        const mentions = await selectAllIn<{ id: string; sample_id: string }>(samples.map((r) => r.id), "aeo scores mentions",
            (ids, from, to) => admin.from("aeo_brand_mentions").select("id, sample_id")
                .eq("business_id", auth.businessId).eq("brand_kind", "own").eq("cited_only", false)
                .in("sample_id", ids).order("id", { ascending: true }).range(from, to));
        named = new Set(mentions.map((row) => row.sample_id));
    } catch {
        return withCors(NextResponse.json({ success: false, error: "Failed to calculate AEO scores" }, { status: 500 }));
    }
    const facts: SampleFact[] = samples.map((row) => ({
        engineId: row.engine_id as AnswerEngineId, status: row.status as SampleFact["status"], modelId: row.model_id,
        ownBrandNamed: named.has(row.id), isEstimated: row.is_estimated,
        hasStoredAnswer: Boolean(row.answer_storage_path), sampledAt: row.sampled_at,
    }));
    return withCors(NextResponse.json({ success: true, data: { windowDays: 30, overall: computeOverallVisibility(facts), engines: computeEngineVisibility(facts) } }));
}
