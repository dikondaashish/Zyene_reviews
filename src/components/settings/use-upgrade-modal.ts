"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { PLANS } from "@/services/stripe/plans";

export function useUpgradeModal(onClose: () => void) {
    const [interval, setInterval] = useState<"month" | "year">("year");
    const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
    const router = useRouter();

    const displayPlans = PLANS.filter((p) => p.interval === interval && p.id !== "enterprise");
    const intervalLabel = interval === "month" ? "/mo" : "/yr";
    const monthlyStarterPrice = PLANS.find((p) => p.id === "starter_monthly")?.price ?? 0;
    const yearlyStarterPrice = PLANS.find((p) => p.id === "starter_yearly")?.price ?? 0;
    const yearlySavings =
        monthlyStarterPrice > 0 ? Math.round((1 - yearlyStarterPrice / (monthlyStarterPrice * 12)) * 100) : 0;

    /**
     * Plan changes go through Billing, which shows the price, any charge today and when it takes
     * effect before anything is billed (an existing subscription would otherwise switch on one click).
     */
    function handleSubscribe(priceId: string) {
        const plan = PLANS.find((p) => p.stripePriceId === priceId);
        if (!plan) {
            toast.error("This plan isn't available right now.");
            return;
        }
        setLoadingPlan(priceId);
        onClose();
        router.push(`/settings/billing?change_plan=${encodeURIComponent(plan.id)}`);
    }

    return {
        interval,
        setInterval,
        loadingPlan,
        displayPlans,
        intervalLabel,
        yearlySavings,
        handleSubscribe,
    };
}
