/**
 * A whole-number query parameter clamped to [min, max]; missing or non-numeric values
 * ("abc", "1e999") fall back instead of reaching the database as NaN or Infinity.
 */
export function intParam(raw: string | null, fallback: number, min: number, max: number): number {
    const n = raw == null || raw.trim() === "" ? NaN : Number(raw);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.trunc(n)));
}
