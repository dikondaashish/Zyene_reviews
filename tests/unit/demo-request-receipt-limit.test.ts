import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ send: vi.fn(), receipt: vi.fn() }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));
vi.mock("@/lib/auth/rate-limit", () => ({
    clientIpFrom: () => "ip", publicFormRateLimit: { limit: async () => ({ success: true }) },
    contactReceiptRateLimit: { limit: m.receipt },
}));
vi.mock("@/lib/enterprise/capture-marketing-lead", () => ({ captureMarketingLead: async () => ({ ok: true }) }));
vi.mock("@/services/resend/send-email", () => ({ sendEmail: m.send }));
vi.mock("botid/server", () => ({ checkBotId: async () => ({ isBot: false }) }));

import { POST } from "@/app/api/marketing/demo-request/route";

const req = (extra: Record<string, unknown> = { elapsedMs: 8000 }) => new Request("https://zyene.test/api/marketing/demo-request", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "someone@example.test", name: "Sam", company: "Acme", ...extra }),
});

describe("demo request receipt", () => {
    beforeEach(() => { vi.clearAllMocks(); m.send.mockResolvedValue({ sent: true }); });

    it("emails the typed address only once per day", async () => {
        m.receipt.mockResolvedValueOnce({ success: true }).mockResolvedValueOnce({ success: false });
        await POST(req());
        await POST(req());
        const toCaller = m.send.mock.calls.filter(([arg]) => arg.to === "someone@example.test");
        expect(toCaller).toHaveLength(1);
    });

    it("sends nothing for a filled honeypot or an instant submit, but still answers ok", async () => {
        for (const extra of [{ website: "spam.example", elapsedMs: 8000 }, { elapsedMs: 200 }]) {
            expect((await POST(req(extra))).status).toBe(200);
        }
        expect(m.send).not.toHaveBeenCalled();
    });

    it("asks a request with no timing (a direct script post) to refresh", async () => {
        expect((await POST(req({}))).status).toBe(400);
        expect(m.send).not.toHaveBeenCalled();
    });
});
