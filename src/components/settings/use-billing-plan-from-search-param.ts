"use client";

import { useEffect, useRef } from "react";
import type { ReadonlyURLSearchParams } from "next/navigation";
import type { Plan } from "@/services/stripe/plans";

/**
 * `/settings/billing?change_plan=<planId>` (sent by the upgrade modal) opens the same confirm step
 * as clicking the plan here, so a plan change always shows its price and timing before anything is charged.
 */
export function useBillingPlanFromSearchParam(
    searchParams: ReadonlyURLSearchParams,
    plans: Plan[],
    requestPlanChange: (plan: Plan) => void,
    router: { replace: (href: string) => void },
) {
    const handled = useRef<string | null>(null);
    useEffect(() => {
        const planId = searchParams.get("change_plan");
        if (!planId) {
            handled.current = null;
            return;
        }
        if (handled.current === planId) return;
        handled.current = planId;
        router.replace("/settings/billing");
        const plan = plans.find((p) => p.id === planId);
        if (plan) requestPlanChange(plan);
    }, [searchParams, plans, requestPlanChange, router]);
}
