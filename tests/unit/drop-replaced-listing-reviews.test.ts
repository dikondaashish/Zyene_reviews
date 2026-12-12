import { describe, expect, it } from "vitest";
import { dropReplacedListingReviews } from "@/services/reviews/drop-replaced-listing-reviews";
import { createFakeDb } from "./helpers/fake-supabase";

function seed() {
    return createFakeDb({
        review_platforms: [{ id: "yp", business_id: "b", platform: "yelp", external_id: "wrong-cafe" }],
        reviews: [
            { id: "r1", business_id: "b", platform: "yelp", platform_id: "yp" },
            { id: "r2", business_id: "b", platform: "google", platform_id: "gp" },
            { id: "r3", business_id: "other", platform: "yelp", platform_id: "yp2" },
        ],
    });
}

describe("pointing a Yelp/Facebook connection at another listing", () => {
    it("removes the reviews imported from the listing being replaced", async () => {
        const db = seed();
        expect(await dropReplacedListingReviews(db.client, { businessId: "b", platform: "yelp", newExternalId: "right-cafe" })).toBe(1);
        expect(db.tables.reviews.map((r) => r.id)).toEqual(["r2", "r3"]);
    });

    it("keeps them when the same listing is confirmed again", async () => {
        const db = seed();
        expect(await dropReplacedListingReviews(db.client, { businessId: "b", platform: "yelp", newExternalId: "wrong-cafe" })).toBe(0);
        expect(db.tables.reviews).toHaveLength(3);
    });
});
