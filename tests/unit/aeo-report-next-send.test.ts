import { describe, expect, it } from "vitest";
import { nextReportSend } from "@/services/aeo/reporting/report-schedule";

describe("monthly AEO report date", () => {
    it("moves from 31 Jan to the end of February, not into March", () => {
        expect(nextReportSend("monthly", new Date("2027-01-31T09:00:00Z"))).toBe("2027-02-28T09:00:00.000Z");
        expect(nextReportSend("monthly", new Date("2028-01-31T09:00:00Z"))).toBe("2028-02-29T09:00:00.000Z");
    });
    it("keeps the day when the next month has it", () => {
        expect(nextReportSend("monthly", new Date("2027-03-15T09:00:00Z"))).toBe("2027-04-15T09:00:00.000Z");
        expect(nextReportSend("monthly", new Date("2027-12-31T09:00:00Z"))).toBe("2028-01-31T09:00:00.000Z");
    });
});
