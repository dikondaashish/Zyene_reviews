/** Calendar periods (this month, this year, same day last year) in the business's own timezone. */
import { resolveTimezone, wallClock, zonedTimeToUtc } from "@/lib/review-requests/quiet-hours";

export type BusinessPeriods = {
    startOfThisMonth: Date;
    startOfThisYear: Date;
    startOfLastYear: Date;
    /** Exclusive end of "this time last year": local midnight after the same date last year. */
    endOfSameDayLastYear: Date;
};

export function businessPeriods(now: Date, timezone: string | null | undefined): BusinessPeriods {
    const timeZone = resolveTimezone(timezone);
    const today = wallClock(now, timeZone);
    const midnight = (year: number, month: number, day: number) => {
        const d = new Date(Date.UTC(year, month - 1, day)); // normalises day overflow (e.g. the 32nd)
        return zonedTimeToUtc({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: 0, minute: 0 }, timeZone);
    };
    return {
        startOfThisMonth: midnight(today.year, today.month, 1),
        startOfThisYear: midnight(today.year, 1, 1),
        startOfLastYear: midnight(today.year - 1, 1, 1),
        endOfSameDayLastYear: midnight(today.year - 1, today.month, today.day + 1),
    };
}
