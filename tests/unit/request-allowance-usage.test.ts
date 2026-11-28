import { describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ limits: {} as Record<string, { current: number; max: number }> }));
vi.mock("@/lib/stripe/check-limits", () => ({
    checkLimit: async (_org: string, type: string) => ({ allowed: true, remaining: 0, ...m.limits[type] }),
}));

import { loadRequestAllowanceUsage } from "@/lib/dashboard/request-allowance-usage";

describe("dashboard request usage warning", () => {
    it("reports the enforced allowance closest to running out", async () => {
        m.limits = { sms_requests: { current: 9, max: 10 }, email_requests: { current: 40, max: 500 } };
        expect(await loadRequestAllowanceUsage("org")).toEqual({ used: 9, max: 10 });
    });

    it("ignores unlimited channels", async () => {
        m.limits = { sms_requests: { current: 0, max: -1 }, email_requests: { current: 450, max: 500 } };
        expect(await loadRequestAllowanceUsage("org")).toEqual({ used: 450, max: 500 });
    });
});
