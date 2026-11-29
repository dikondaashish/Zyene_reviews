import { describe, expect, it, vi } from "vitest";
import { createFakeDb } from "./helpers/fake-supabase";

vi.mock("@/lib/logger", () => ({ logger: { warn: vi.fn(), error: vi.fn(), info: vi.fn() } }));
import { fulfillNfcCheckout } from "@/services/nfc/fulfill-checkout";

const session = (payment_status: string) => ({
    id: `cs_${payment_status}`, payment_status, amount_total: 4999,
    metadata: { kind: "nfc", organization_id: "o1", business_id: "b1", user_id: "u1", quantity: "2", shipping_id: "standard" },
}) as never;

describe("NFC order fulfilment", () => {
    it("records the order only once the payment is paid", async () => {
        const db = createFakeDb({ nfc_orders: [] });
        await fulfillNfcCheckout(session("unpaid"), db.client as never);
        expect(db.tables.nfc_orders).toHaveLength(0);
        await fulfillNfcCheckout(session("paid"), db.client as never);
        expect(db.tables.nfc_orders).toEqual([expect.objectContaining({ status: "paid", quantity: 2 })]);
    });
});
