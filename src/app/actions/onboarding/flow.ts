"use server";
import { logger } from "@/lib/logger";
import { createClient } from "@/lib/db/supabase/server";
import { revalidatePath } from "next/cache";
import { enqueueGooglePostConnectSync } from "./types";
import { consumeAfterOnboardingTarget } from "@/lib/auth/after-onboarding-intent";
import { hasReachedOnboardingEnd, isOnboardingStepId } from "@/lib/onboarding/onboarding-progress";

export async function updateOnboardingStep(
  businessId: string,
  step: number
) {
  try {
    const supabase = await createClient();

    // Get authenticated user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return {
        success: false,
        error: "You are not authenticated.",
      };
    }
    if (!isOnboardingStepId(step)) return { success: false, error: "Invalid step." };

    // Update onboarding step
    const { error } = await supabase
      .from("users")
      .update({ onboarding_step: step } as never) // progress only; completeOnboarding completes
      .eq("id", user.id);

    if (error) {
      logger.error({ err: error }, "Error updating onboarding step:");
      return {
        success: false,
        error: "Failed to save progress. Please try again.",
      };
    }

    revalidatePath("/onboarding");

    return {
      success: true,
    };
  } catch (error: unknown) {
    logger.error({ err: error }, "Unexpected error in updateOnboardingStep:");
    return {
      success: false,
      error: "An unexpected error occurred. Please try again.",
    };
  }
}

export async function completeOnboarding(businessId: string) {
  try {
    const supabase = await createClient();

    // Get authenticated user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return {
        success: false,
        error: "You are not authenticated.",
      };
    }

    if (!(await hasReachedOnboardingEnd(supabase, user.id))) {
      return { success: false, error: "Finish the remaining setup steps first." };
    }
    const { error } = await supabase.from("users")
      .update({ onboarding_step: 5, onboarding_completed: true } as never).eq("id", user.id);

    if (error) {
      logger.error({ err: error }, "Error completing onboarding:");
      return {
        success: false,
        error: "Failed to complete onboarding. Please try again.",
      };
    }

    // Safety net: if Google is connected but we never recorded a successful sync (or row is in error), queue again.
    const { data: googlePlatform } = await supabase
      .from("review_platforms")
      .select("id, last_synced_at, sync_status")
      .eq("business_id", businessId)
      .eq("platform", "google")
      .maybeSingle();

    if (googlePlatform?.id) {
      const status = String(googlePlatform.sync_status ?? "").toLowerCase();
      const stuckError =
        status === "error" ||
        status.startsWith("error_");
      const neverSynced = googlePlatform.last_synced_at == null;
      const notRunning = status !== "running";

      if (notRunning && (neverSynced || stuckError)) {
        const catchUp = await enqueueGooglePostConnectSync(googlePlatform.id);
        if (catchUp.mode === "failed") {
          logger.error({ err: catchUp.error
           }, "[completeOnboarding] Catch-up Google sync failed:");
        }
      }
    }

    revalidatePath("/onboarding");
    revalidatePath("/dashboard");
    // e.g. a new Clover merchant goes straight on to connect Clover.
    return { success: true, redirectTo: await consumeAfterOnboardingTarget() };
  } catch (error: unknown) {
    logger.error({ err: error }, "Unexpected error in completeOnboarding:");
    return {
      success: false,
      error: "An unexpected error occurred. Please try again.",
    };
  }
}
