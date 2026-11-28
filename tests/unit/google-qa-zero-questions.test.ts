import { describe, expect, it, vi } from "vitest";
import { createFakeDb } from "./helpers/fake-supabase";

const db = createFakeDb({
    review_platforms: [{ id: "p1", business_id: "b1", platform: "google", google_location_id: "loc", google_qa_unavailable: false }],
    gbp_questions: [],
});
vi.mock("@/lib/db/supabase/admin", () => ({ createAdminClient: () => db.client }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));
vi.mock("@/lib/monitoring/report-error", () => ({ reportError: vi.fn() }));
vi.mock("@/services/google/sync-failure-report", () => ({ reportGoogleSyncFailure: vi.fn() }));
vi.mock("@/services/google/sync-service", () => ({ getValidGoogleToken: async () => ({ accessToken: "t" }) }));
vi.mock("@/services/google/qanda", () => ({ listAllQuestions: async () => [], questionToRow: vi.fn() }));

import { syncGbpQuestionsForPlatform } from "@/services/google/phase2-questions-sync";

describe("Google Q&A sync with no questions yet", () => {
    it("does not mark Q&A unavailable, so a first question is still synced later", async () => {
        expect(await syncGbpQuestionsForPlatform("p1")).toEqual({ success: true, count: 0 });
        expect(db.tables.review_platforms[0].google_qa_unavailable).toBe(false);
        expect(db.tables.review_platforms[0].google_qa_synced_at).toEqual(expect.any(String));
    });
});
