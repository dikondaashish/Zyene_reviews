import { describe, expect, it } from "vitest";
import { googleRatingRollup } from "@/services/google/sync-service/rating-rollup";
import { createFakeDb } from "./helpers/fake-supabase";

describe("googleRatingRollup", () => {
    it("counts every visible Google review, beyond PostgREST's 1,000-row cap", async () => {
        const reviews = Array.from({ length: 2500 }, (_, i) => ({
            id: `r${String(i).padStart(5, "0")}`, business_id: "b1", platform: "google", is_visible: true, rating: i < 1500 ? 5 : 3,
        }));
        reviews.push({ id: "hidden", business_id: "b1", platform: "google", is_visible: false, rating: 1 });
        const db = createFakeDb({ reviews });
        db.maxRows = 1000;
        expect(await googleRatingRollup(db.client as never, "b1")).toEqual({ total: 2500, average: 4.2 });
    });
});
