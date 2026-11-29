import { describe, expect, it } from "vitest";
import { intParam } from "@/app/api/v1/_lib/int-param";

describe("intParam", () => {
    it("falls back for missing or non-numeric values instead of NaN", () => {
        expect(intParam(null, 30, 1, 365)).toBe(30);
        expect(intParam("", 30, 1, 365)).toBe(30);
        expect(intParam("abc", 30, 1, 365)).toBe(30);
        expect(intParam("1e999", 1, 1, 100)).toBe(1);
    });
    it("clamps and truncates", () => {
        expect(intParam("0", 1, 1, 100)).toBe(1);
        expect(intParam("9999", 20, 1, 100)).toBe(100);
        expect(intParam("2.7", 1, 1, 100)).toBe(2);
    });
});
