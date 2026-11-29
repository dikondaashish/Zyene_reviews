import { describe, expect, it } from "vitest";
import { afterOnboardingTarget } from "@/lib/auth/after-onboarding-intent";

describe("afterOnboardingTarget", () => {
    it("resumes the Clover connect route, with or without a business", () => {
        expect(afterOnboardingTarget("/api/integrations/clover/connect")).toBe("/api/integrations/clover/connect");
        expect(afterOnboardingTarget("/api/integrations/clover/connect?businessId=abc"))
            .toBe("/api/integrations/clover/connect?businessId=abc");
    });

    it("ignores anything else, including external and look-alike paths", () => {
        expect(afterOnboardingTarget(null)).toBeNull();
        expect(afterOnboardingTarget("")).toBeNull();
        expect(afterOnboardingTarget("/settings/billing")).toBeNull();
        expect(afterOnboardingTarget("/api/integrations/clover/connect-evil")).toBeNull();
        expect(afterOnboardingTarget("//evil.test/api/integrations/clover/connect")).toBeNull();
        expect(afterOnboardingTarget("https://evil.test/api/integrations/clover/connect")).toBeNull();
    });
});
