import type { Logger } from "pino";

import { apiError, apiOk } from "@/app/api/_shared/responses";
import type { PlanSwitchResult } from "@/services/stripe/checkout-plan-switch";

/** Turns an in-place plan switch into the checkout route's response; null means start a new Checkout. */
export function planSwitchResponse(
  outcome: PlanSwitchResult,
  ctx: {
    dashboardUrl: string;
    billingSuccessUrl: string;
    source: "onboarding" | "billing" | undefined;
    requestId: string;
    logger: Logger;
    organizationId: string;
  },
) {
  if (outcome.kind === "failed") {
    return apiError(outcome.message, { status: outcome.status, code: outcome.code, details: ctx.requestId });
  }
  if (outcome.kind === "scheduled") {
    ctx.logger.info(
      { organizationId: ctx.organizationId, effectiveAt: outcome.effectiveAt },
      "Stripe plan downgrade scheduled for period end",
    );
    const url = `${ctx.dashboardUrl}/settings/billing?downgrade_scheduled=${outcome.effectiveAt}`;
    return apiOk({ url, switched: true, scheduled: true, effectiveAt: outcome.effectiveAt, requestId: ctx.requestId });
  }
  if (outcome.kind === "switched") {
    const url =
      ctx.source === "onboarding"
        ? `${ctx.dashboardUrl}/onboarding?checkout_success=1&plan_switched=1`
        : ctx.billingSuccessUrl;
    ctx.logger.info({ organizationId: ctx.organizationId, switched: true }, "Stripe subscription switched in-place");
    return apiOk({ url, switched: true, requestId: ctx.requestId });
  }
  return null;
}
