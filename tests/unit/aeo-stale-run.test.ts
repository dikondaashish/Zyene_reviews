import { describe, expect, it } from "vitest";
import { isActiveRun } from "@/lib/aeo/stale-run";

describe("blocking a new geo-grid or audit", () => {
    const now = Date.parse("2026-11-28T12:00:00Z");
    it("blocks while a run started recently is still running", () => {
        expect(isActiveRun("running", "2026-11-28T11:30:00Z", now)).toBe(true);
    });
    it("ignores a run stuck in running for over an hour (crash or timeout)", () => {
        expect(isActiveRun("running", "2026-11-28T10:30:00Z", now)).toBe(false);
    });
    it("ignores finished runs", () => {
        expect(isActiveRun("failed", "2026-11-28T11:55:00Z", now)).toBe(false);
    });
});
