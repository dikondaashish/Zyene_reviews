import type { SupabaseClient } from "@supabase/supabase-js";

/** Step ids `users.onboarding_step` may store (see ONBOARDING_STEP in onboarding-types). */
const STEP_IDS = new Set([1, 2, 3, 4, 5, 6, 7]);
/** The "all set" step: the only place onboarding may be completed from. */
export const ONBOARDING_FINAL_STEP = 5;

export function isOnboardingStepId(step: unknown): step is number {
    return typeof step === "number" && STEP_IDS.has(step);
}

/**
 * Completion is allowed only once the saved progress reached the final step (or onboarding
 * is already complete). Saving progress never completes onboarding by itself, so a client
 * can't skip the remaining steps by sending a step number.
 */
export async function hasReachedOnboardingEnd(supabase: SupabaseClient, userId: string): Promise<boolean> {
    const { data, error } = await supabase.from("users")
        .select("onboarding_step, onboarding_completed").eq("id", userId).maybeSingle();
    if (error || !data) return false;
    const row = data as { onboarding_step: number | null; onboarding_completed: boolean | null };
    return Boolean(row.onboarding_completed) || row.onboarding_step === ONBOARDING_FINAL_STEP;
}
