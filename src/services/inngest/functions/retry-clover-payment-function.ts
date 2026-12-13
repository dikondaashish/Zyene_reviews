import { z } from "zod";
import { logger } from "@/lib/logger";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { inngest } from "../client";
import { CLOVER_PAYMENT_RETRY_EVENT, retryCloverPayment } from "@/services/clover/retry-payment";

const retrySchema = z.object({ merchantId: z.string().min(1), paymentId: z.string().min(1) });

/** Retries a Clover payment that failed with a temporary error (backoff via Inngest retries). */
export const retryCloverPaymentJob = inngest.createFunction(
    { id: "retry-clover-payment", name: "Retry Clover Payment", concurrency: { limit: 5 }, retries: 4 },
    { event: CLOVER_PAYMENT_RETRY_EVENT },
    async ({ event, step }) => {
        const parsed = retrySchema.safeParse(event.data);
        if (!parsed.success) {
            logger.warn({ issues: parsed.error.issues }, "[clover-retry] invalid event payload");
            return { status: "invalid_payload" };
        }
        await step.sleep("wait-before-retry", "5m");
        const status = await step.run("retry-payment", () => retryCloverPayment(createAdminClient(), parsed.data));
        return { status };
    },
);
