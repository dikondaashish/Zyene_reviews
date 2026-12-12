import { z } from "zod";

import { terminateReviewRequestDrip } from "@/lib/campaigns/terminate-drip";
import { selectedTagsSchema } from "@/lib/review-flow/selected-tags-schema";
import type { createAdminClient } from "@/lib/db/supabase/admin";

type AdminClient = ReturnType<typeof createAdminClient>;

export const trackDataSchema = z
    .object({
        status: z.enum(["rated_positive", "rated_negative", "completed", "feedback_left"]).optional(),
        // Public clients cannot attest that Google published a review.
        rating_given: z.number().int().min(1).max(5).optional(),
        tags_selected: selectedTagsSchema.optional(),
        selected_staff: z.array(z.string().max(120)).max(100).optional(),
        ai_review_text: z.string().max(5000).optional(),
        completed_at: z.string().datetime().optional(),
    })
    .refine((obj) => Object.keys(obj).length > 0, "trackData cannot be empty");

export type TrackData = z.infer<typeof trackDataSchema>;

const STATUS_RANK: Record<string, number> = {
    rated_positive: 1, rated_negative: 1, completed: 2, feedback_left: 2, review_left: 3,
};

export type TrackResult = "ok" | "not_found";

/**
 * Applies a public review-page progress update to an already token-verified request.
 * Statuses only move forward (rated -> finished). Finishing the page means the customer
 * was handed off to Google or left private feedback; it is not proof a review was posted.
 */
export async function applyReviewTrackUpdate(
    supabase: AdminClient,
    requestId: string,
    businessId: string,
    trackData: TrackData,
): Promise<TrackResult> {
    const { data: existing, error: lookupError } = await supabase
        .from("review_requests")
        .select("id, status, campaign_id")
        .eq("id", requestId)
        .eq("business_id", businessId)
        .maybeSingle();
    if (lookupError || !existing) return "not_found";

    const { completed_at: _clientTime, status, ai_review_text: reviewText, ...facts } = trackData;
    void _clientTime;
    const advance = status && STATUS_RANK[status] > (STATUS_RANK[existing.status] ?? 0);
    const finished = status === "completed" || status === "feedback_left";
    const patch = {
        ...facts,
        ...(advance ? { status } : {}),
        ...(finished ? { completed_at: new Date().toISOString() } : {}),
    };

    if (Object.keys(patch).length > 0) {
        const { error } = await supabase
            .from("review_requests")
            .update(patch)
            .eq("id", requestId)
            .eq("business_id", businessId);
        if (error) throw error;
    }

    // A non-null ai_review_text is what counts against the org's monthly AI draft quota, and
    // only the server-side draft generator may start one. The page may save the customer's
    // edited text over an existing draft, never create one.
    if (reviewText !== undefined) {
        const { error } = await supabase
            .from("review_requests")
            .update({ ai_review_text: reviewText })
            .eq("id", requestId)
            .eq("business_id", businessId)
            .not("ai_review_text", "is", null);
        if (error) throw error;
    }

    if (finished) {
        await terminateReviewRequestDrip(supabase, requestId, "clicked");
    }
    return "ok";
}
