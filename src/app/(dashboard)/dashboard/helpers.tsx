import { businessPeriods } from "@/lib/dates/business-periods";
import type { NeedsAttentionReview } from "@/components/dashboard/needs-attention";
import type { RawReviewRow } from "./types";

/**
 * Year-to-date vs the same span last year, in the business's timezone. Both values are null
 * when last year has no reviews to compare with (a first-year business is not "+100%").
 */
export function computeYtdReviewTrends(
    rows: Array<{ review_date: string; rating: number }>,
    now: Date,
    timezone?: string | null,
): { totalPct: number | null; ratingDelta: number | null } {
    const p = businessPeriods(now, timezone);
    const at = (r: { review_date: string }) => new Date(r.review_date).getTime();
    const thisYtd = rows.filter((r) => at(r) >= p.startOfThisYear.getTime() && at(r) <= now.getTime());
    const priorYtd = rows.filter((r) => at(r) >= p.startOfLastYear.getTime() && at(r) < p.endOfSameDayLastYear.getTime());
    if (priorYtd.length === 0) return { totalPct: null, ratingDelta: null };

    const totalPct = Math.max(-100, Math.min(1000, Math.round(((thisYtd.length - priorYtd.length) / priorYtd.length) * 100)));
    if (thisYtd.length === 0) return { totalPct, ratingDelta: null };
    const avg = (arr: typeof rows) => arr.reduce((sum, r) => sum + r.rating, 0) / arr.length;
    return { totalPct, ratingDelta: Math.round((avg(thisYtd) - avg(priorYtd)) * 100) / 100 };
}

function attentionReviewIsoDate(value: unknown): string {
    if (typeof value === "string" && value.trim()) return value.trim();
    if (value instanceof Date && !Number.isNaN(value.getTime())) {
        return value.toISOString();
    }
    return new Date().toISOString();
}

export function mapAttentionRows(rows: RawReviewRow[]): NeedsAttentionReview[] {
    return (rows || []).map((r) => ({
        id: String(r.id),
        author: r.author_name || "Anonymous",
        avatarUrl:
            typeof r.author_avatar_url === "string" && r.author_avatar_url.trim()
                ? r.author_avatar_url.trim()
                : null,
        rating: typeof r.rating === "number" ? r.rating : Number(r.rating) || 0,
        urgency: Math.min(10, Math.max(1, Number(r.urgency_score) || 8)),
        date: attentionReviewIsoDate(r.review_date ?? r.created_at),
        text: typeof r.text === "string" ? r.text : "",
        tags: Array.isArray(r.themes) ? r.themes : [],
        platform: typeof r.platform === "string" ? r.platform : "google",
    }));
}
