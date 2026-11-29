import { beforeEach, describe, expect, it, vi } from "vitest";
import { createFakeDb, type FakeDb } from "./helpers/fake-supabase";

const m = vi.hoisted(() => ({ db: null as unknown as FakeDb }));
vi.mock("@/lib/db/supabase/server", () => ({
    createClient: async () => Object.assign(m.db.client, { auth: { getUser: async () => ({ data: { user: { id: "u1" } } }) } }),
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/logger", () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));
vi.mock("@/lib/auth/after-onboarding-intent", () => ({ consumeAfterOnboardingTarget: async () => null }));
vi.mock("@/app/actions/onboarding/types", () => ({ enqueueGooglePostConnectSync: vi.fn() }));

import { completeOnboarding, updateOnboardingStep } from "@/app/actions/onboarding/flow";

const user = () => m.db.tables.users[0];

describe("onboarding completion", () => {
    beforeEach(() => {
        m.db = createFakeDb({ users: [{ id: "u1", onboarding_step: 2, onboarding_completed: false }], review_platforms: [] });
    });

    it("saving a step never completes onboarding, and unknown steps are refused", async () => {
        expect(await updateOnboardingStep("b1", 5)).toMatchObject({ success: true });
        expect(user()).toMatchObject({ onboarding_step: 5, onboarding_completed: false });
        expect(await updateOnboardingStep("b1", 99)).toMatchObject({ success: false });
    });

    it("completes only from the final step", async () => {
        expect(await completeOnboarding("b1")).toMatchObject({ success: false });
        expect(user().onboarding_completed).toBe(false);
        user().onboarding_step = 5;
        expect(await completeOnboarding("b1")).toMatchObject({ success: true });
        expect(user().onboarding_completed).toBe(true);
    });
});
