import type Stripe from "stripe";

import { stripe } from "@/services/stripe/client";
import { getPlanByPriceId, isPaidPlanTierDowngrade } from "@/services/stripe/plans";

/**
 * When a paid tier downgrade takes effect: at the end of the period already paid for.
 * Trials have paid nothing yet, so they switch straight away (returns null).
 */
export function paidDowngradeEffectiveAt(subscription: Stripe.Subscription, targetPriceId: string): number | null {
    if (subscription.status !== "active") return null;
    const item = subscription.items.data[0];
    const currentPlan = item?.price?.id ? getPlanByPriceId(item.price.id) : null;
    const targetPlan = getPlanByPriceId(targetPriceId);
    if (!item || !currentPlan || !targetPlan || !isPaidPlanTierDowngrade(currentPlan.id, targetPlan.id)) return null;
    return item.current_period_end ?? null;
}

export function scheduleIdOf(subscription: Stripe.Subscription): string | null {
    const schedule = subscription.schedule;
    if (!schedule) return null;
    return typeof schedule === "string" ? schedule : schedule.id;
}

/** Drops a pending (scheduled) plan change so the subscription can be changed directly again. */
export async function releasePendingPlanChange(subscription: Stripe.Subscription): Promise<void> {
    const scheduleId = scheduleIdOf(subscription);
    if (scheduleId) await stripe.subscriptionSchedules.release(scheduleId);
}

/**
 * Keeps the current price until `effectiveAt`, then moves to `targetPriceId` and hands the
 * subscription back (release), so the customer gets the full period they paid for.
 */
export async function scheduleDowngradeAtPeriodEnd(
    subscription: Stripe.Subscription,
    targetPriceId: string,
    effectiveAt: number,
): Promise<void> {
    const item = subscription.items.data[0];
    const target = await stripe.prices.retrieve(targetPriceId);
    const interval = target.recurring?.interval ?? "month";

    const scheduleId =
        scheduleIdOf(subscription) ??
        (await stripe.subscriptionSchedules.create({ from_subscription: subscription.id })).id;
    const schedule = await stripe.subscriptionSchedules.retrieve(scheduleId);
    const currentStart = schedule.current_phase?.start_date ?? schedule.phases[0]?.start_date ?? "now";

    await stripe.subscriptionSchedules.update(scheduleId, {
        end_behavior: "release",
        proration_behavior: "none",
        phases: [
            {
                items: [{ price: item.price.id, quantity: item.quantity ?? 1 }],
                start_date: currentStart,
                end_date: effectiveAt,
            },
            {
                items: [{ price: targetPriceId, quantity: 1 }],
                duration: { interval, interval_count: target.recurring?.interval_count ?? 1 },
            },
        ],
    });
}

/**
 * How a paid plan change is billed. On an active subscription the difference is invoiced and
 * charged now (the confirm dialog says "charged today"), and a declined card fails the switch
 * instead of leaving an open invoice. Trials and past-due subscriptions keep the old behaviour.
 */
export function planSwitchBilling(
    status: Stripe.Subscription.Status,
    tierDowngrade: boolean,
): { proration_behavior: "none" | "create_prorations" | "always_invoice"; payment_behavior?: "error_if_incomplete" } {
    if (tierDowngrade) return { proration_behavior: "none" };
    if (status === "active") return { proration_behavior: "always_invoice", payment_behavior: "error_if_incomplete" };
    return { proration_behavior: "create_prorations" };
}
