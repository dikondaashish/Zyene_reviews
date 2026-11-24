import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));

import { isOnboardingGateExempt, needsOnboarding } from "@/lib/routing/proxy-context";

describe("onboarding gate", () => {
    it("sends a signed-in user with no profile row to onboarding (setup never finished)", () => {
        expect(needsOnboarding(null)).toBe(true);
        expect(needsOnboarding({ onboarding_completed: false })).toBe(true);
        expect(needsOnboarding({ onboarding_completed: true })).toBe(false);
    });

    it("lets an unfinished user reach the new-password form from a reset link", () => {
        expect(isOnboardingGateExempt("/reset-password")).toBe(true);
        expect(isOnboardingGateExempt("/onboarding")).toBe(true);
        expect(isOnboardingGateExempt("/dashboard")).toBe(false);
    });
});
