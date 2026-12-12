import { describe, expect, it } from "vitest";
import { removeStalePlaceActionLinks } from "@/services/google/remove-stale-place-action-links";
import { createFakeDb } from "./helpers/fake-supabase";

describe("syncing booking/order links from Google", () => {
    it("removes saved links Google no longer returns for this location only", async () => {
        const db = createFakeDb({
            gbp_place_action_links: [
                { id: "1", review_platform_id: "p", google_link_name: "locations/1/placeActionLinks/keep" },
                { id: "2", review_platform_id: "p", google_link_name: "locations/1/placeActionLinks/gone" },
                { id: "3", review_platform_id: "other", google_link_name: "locations/9/placeActionLinks/x" },
            ],
        });
        const removed = await removeStalePlaceActionLinks(db.client, "p", new Set(["locations/1/placeActionLinks/keep"]));
        expect(removed).toBe(1);
        expect(db.tables.gbp_place_action_links.map((r) => r.id)).toEqual(["1", "3"]);
    });
});
