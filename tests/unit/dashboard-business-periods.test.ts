import { describe, expect, it } from "vitest";
import { businessPeriods } from "@/lib/dates/business-periods";
import { computeYtdReviewTrends } from "@/app/(dashboard)/dashboard/helpers";

describe("dashboard periods in the business timezone", () => {
    it("starts the month at local midnight, not UTC", () => {
        // 2 Dec 03:00 UTC is still 1 Dec evening in Chicago, so the month there is December from 06:00 UTC on 1 Dec.
        const p = businessPeriods(new Date("2026-12-02T03:00:00Z"), "America/Chicago");
        expect(p.startOfThisMonth.toISOString()).toBe("2026-12-01T06:00:00.000Z");
        expect(p.startOfThisYear.toISOString()).toBe("2026-01-01T06:00:00.000Z");
        // 1 Jan 03:00 UTC is still 31 Dec locally: "this year" is the previous one.
        expect(businessPeriods(new Date("2027-01-01T03:00:00Z"), "America/Chicago").startOfThisYear.toISOString())
            .toBe("2026-01-01T06:00:00.000Z");
    });
});

describe("computeYtdReviewTrends", () => {
    const now = new Date("2026-06-15T12:00:00Z");
    it("shows no trend for a business with no reviews this time last year", () => {
        expect(computeYtdReviewTrends([{ review_date: "2026-03-01T00:00:00Z", rating: 5 }], now, "UTC"))
            .toEqual({ totalPct: null, ratingDelta: null });
    });
    it("compares with the same span last year when there is one", () => {
        const rows = [
            { review_date: "2025-02-01T00:00:00Z", rating: 4 },
            { review_date: "2025-12-01T00:00:00Z", rating: 1 }, // after this date last year: not compared
            { review_date: "2026-02-01T00:00:00Z", rating: 5 },
            { review_date: "2026-03-01T00:00:00Z", rating: 5 },
        ];
        expect(computeYtdReviewTrends(rows, now, "UTC")).toEqual({ totalPct: 100, ratingDelta: 1 });
    });
});
