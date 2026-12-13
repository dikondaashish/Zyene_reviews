import { logger } from "@/lib/logger";
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { verifyReviewTracking } from "@/lib/review-requests/tracking-token";
import { applyReviewTrackUpdate, trackDataSchema } from "@/services/review-flow/track-review-update";
import { z } from "zod";

const updateSchema = z.object({
    action: z.literal("update"),
    requestId: z.string().uuid(),
    businessId: z.string().uuid(),
    token: z.string().min(1),
    trackData: trackDataSchema,
});

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const parsed = updateSchema.safeParse(body);
        if (!parsed.success) {
            return NextResponse.json({ error: "Invalid tracking payload" }, { status: 400 });
        }
        const { requestId, businessId, token, trackData } = parsed.data;

        if (!verifyReviewTracking(requestId, businessId, token)) {
            return NextResponse.json({ error: "Invalid tracking token" }, { status: 403 });
        }

        const result = await applyReviewTrackUpdate(createAdminClient(), requestId, businessId, trackData);
        if (result === "not_found") {
            return NextResponse.json({ error: "Review request not found" }, { status: 404 });
        }

        return NextResponse.json({ success: true });
    } catch (error: unknown) {
        logger.error({ err: error }, "Tracking error:");
        return NextResponse.json({ error: "Failed to track review" }, { status: 500 });
    }
}
