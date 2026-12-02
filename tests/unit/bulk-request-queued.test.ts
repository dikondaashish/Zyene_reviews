import { afterEach, describe, expect, it, vi } from "vitest";
import { executeCustomerBulkAction } from "@/components/customers/customer-bulk-action-request";

describe("bulk review request during quiet hours", () => {
    afterEach(() => vi.unstubAllGlobals());

    it("keeps the queued count the server reports", async () => {
        vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ success: true, sent: 0, queued: 20, failed: 0, skipped: 0 }))));
        const result = await executeCustomerBulkAction({ ids: ["a"], businessId: "b", action: "request" });
        expect(result.queued).toBe(20);
    });
});
