import { describe, expect, it } from "vitest";
import { selectAllIn, selectAllPaged } from "@/lib/db/select-all-in";
import { createFakeDb } from "./helpers/fake-supabase";

describe("reading past the 1,000-row cap", () => {
    it("pages a plain query", async () => {
        const db = createFakeDb({ orgs: Array.from({ length: 2500 }, (_, i) => ({ id: `o${String(i).padStart(5, "0")}` })) });
        db.maxRows = 1000;
        const rows = await selectAllPaged<{ id: string }>("orgs", (from, to) => db.client.from("orgs").select("id").order("id").range(from, to));
        expect(rows).toHaveLength(2500);
    });

    it("chunks a long id list and pages each chunk", async () => {
        const ids = Array.from({ length: 450 }, (_, i) => `org${i}`);
        const db = createFakeDb({ businesses: ids.flatMap((id) => [0, 1, 2].map((n) => ({ id: `${id}-${n}`, organization_id: id }))) });
        db.maxRows = 1000;
        const rows = await selectAllIn<{ id: string }>(ids, "businesses", (chunk, from, to) =>
            db.client.from("businesses").select("id").in("organization_id", chunk).order("id").range(from, to));
        expect(rows).toHaveLength(1350);
    });

    it("throws on a query error instead of returning nothing", async () => {
        await expect(selectAllPaged("x", async () => ({ data: null, error: { message: "boom" } }))).rejects.toThrow("x query failed: boom");
    });
});
