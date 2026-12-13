import { beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ admin: vi.fn() }));
vi.mock("@/lib/db/supabase/admin", () => ({ createAdminClient: mocks.admin }));
vi.mock("@/lib/logger", () => ({ logger: { warn: vi.fn(), error: vi.fn(), info: vi.fn() } }));
import { POST as trackReview } from "@/app/api/track/review/route";
import { signReviewTracking } from "@/lib/review-requests/tracking-token";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

const BIZ = "30000000-0000-4000-8000-000000000001";
const REQ = "40000000-0000-4000-8000-000000000001";
let db: FakeDb;
const row = () => db.tables.review_requests[0];

const post = (trackData: Record<string, unknown>) => trackReview(new Request("https://x.test/api/track/review", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "update", requestId: REQ, businessId: BIZ, token: signReviewTracking(REQ, BIZ), trackData }),
}));

beforeEach(() => {
    vi.resetAllMocks();
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "synthetic-secret");
    db = createFakeDb({
        businesses: [{ id: BIZ, status: "active" }],
        review_requests: [{ id: REQ, business_id: BIZ, campaign_id: null, status: "clicked", ai_review_text: null }],
    });
    mocks.admin.mockReturnValue(db.client);
});

describe("public tracking cannot spend the AI draft quota", () => {
    it("does not start ai_review_text on a request that never had a server draft", async () => {
        expect((await post({ status: "completed", ai_review_text: "Typed by anyone" })).status).toBe(200);
        expect(row().ai_review_text).toBeNull();
        expect(row().status).toBe("completed");
    });

    it("saves the customer's edited text over an existing server draft", async () => {
        row().ai_review_text = "Server draft";
        expect((await post({ status: "completed", ai_review_text: "Customer edit" })).status).toBe(200);
        expect(row().ai_review_text).toBe("Customer edit");
    });
});
