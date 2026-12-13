import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/inngest/client", () => ({ inngest: { send: vi.fn() } }));
vi.mock("@/services/clover/claim-send", () => ({ claimCloverPaymentSend: vi.fn() }));
vi.mock("@/services/clover/payment-event-store", () => ({
    findCloverPaymentEvent: vi.fn(),
    patchCloverPaymentEvent: vi.fn(),
}));
vi.mock("@/lib/review-requests/send-outbound", () => ({ sendOutboundReviewRequest: vi.fn() }));
vi.mock("@/lib/db/supabase/admin", () => ({ createAdminClient: vi.fn() }));
vi.mock("@/services/clover/config", () => ({ getCloverEnvironment: () => "production" }));
vi.mock("@/lib/review-requests/pos-send-timing", async (orig) => ({
    ...(await orig<typeof import("@/lib/review-requests/pos-send-timing")>()),
    loadPosSendSettings: vi.fn(),
}));

import { inngest } from "@/services/inngest/client";
import { claimCloverPaymentSend } from "@/services/clover/claim-send";
import {
    findCloverPaymentEvent,
    patchCloverPaymentEvent,
} from "@/services/clover/payment-event-store";
import { sendOutboundReviewRequest } from "@/lib/review-requests/send-outbound";
import { loadPosSendSettings } from "@/lib/review-requests/pos-send-timing";
import { dispatchCloverPaymentSend } from "@/services/clover/dispatch-payment-send";
import { extractCloverPaymentAmountCents } from "@/services/clover/payment-amount";
import { runPosDelayedSend } from "@/services/review-requests/pos-delayed-send";

const event = { merchantId: "m1", paymentId: "p1" };
const connection = { business_id: "b1", auto_send_enabled: true, environment: "production" };
const contact = { email: "guest@example.com", phone: null, name: "Guest" };
const admin = {} as never;

function connectionAdmin(row: unknown) {
    const maybeSingle = vi.fn().mockResolvedValue({ data: row });
    const chain: Record<string, unknown> = {};
    chain.select = vi.fn(() => chain);
    chain.eq = vi.fn(() => chain);
    chain.is = vi.fn(() => ({ maybeSingle }));
    return { from: vi.fn(() => chain) } as never;
}

beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(claimCloverPaymentSend).mockResolvedValue(true);
    vi.mocked(sendOutboundReviewRequest).mockResolvedValue({
        success: true,
        requestId: "req-1",
        status: "sent",
        channel: "email",
        reviewLink: "https://x",
        errorMessage: null,
    });
});

describe("extractCloverPaymentAmountCents", () => {
    it("adds the tip to the amount", () => {
        expect(extractCloverPaymentAmountCents({ amount: 1000, tipAmount: 200 })).toBe(1200);
        expect(extractCloverPaymentAmountCents({ amount: 1000 })).toBe(1000);
        expect(extractCloverPaymentAmountCents({})).toBeNull();
    });
});

describe("dispatchCloverPaymentSend", () => {
    it("schedules a delayed clover send instead of sending at payment time", async () => {
        vi.mocked(loadPosSendSettings).mockResolvedValue({ delayMinutes: 120, minAmountCents: 0 });

        await dispatchCloverPaymentSend({ admin, event, connection, contact, amountCents: 5000 });

        expect(sendOutboundReviewRequest).not.toHaveBeenCalled();
        expect(claimCloverPaymentSend).toHaveBeenCalledWith(admin, "m1", "p1");
        const sent = vi.mocked(inngest.send).mock.calls[0]?.[0] as {
            id: string;
            name: string;
            data: { source: string };
        };
        expect(sent.name).toBe("review-request/pos.delayed-send");
        expect(sent.id).toBe("clover-review-request:m1:p1");
        expect(sent.data.source).toBe("clover");
    });

    it("sends immediately when the delay is 0", async () => {
        vi.mocked(loadPosSendSettings).mockResolvedValue({ delayMinutes: 0, minAmountCents: 0 });

        await dispatchCloverPaymentSend({ admin, event, connection, contact, amountCents: 5000 });

        expect(inngest.send).not.toHaveBeenCalled();
        expect(sendOutboundReviewRequest).toHaveBeenCalledWith(
            expect.objectContaining({ businessId: "b1", triggerSource: "pos_clover" }),
        );
        expect(patchCloverPaymentEvent).toHaveBeenCalledWith(admin, event, {
            status: "sent",
            review_request_id: "req-1",
        });
    });

    it("skips payments under the minimum without claiming or sending", async () => {
        vi.mocked(loadPosSendSettings).mockResolvedValue({ delayMinutes: 0, minAmountCents: 1500 });

        await dispatchCloverPaymentSend({ admin, event, connection, contact, amountCents: 999 });

        expect(claimCloverPaymentSend).not.toHaveBeenCalled();
        expect(sendOutboundReviewRequest).not.toHaveBeenCalled();
        expect(patchCloverPaymentEvent).toHaveBeenCalledWith(admin, event, {
            status: "skipped_guard",
            error_message: "Below minimum transaction amount ($15.00).",
        });
    });
});

describe("runPosDelayedSend (clover)", () => {
    const cloverJob = {
        source: "clover" as const,
        businessId: "b1",
        merchantId: "m1",
        paymentId: "p1",
        sendAt: "2026-10-15T14:00:00.000Z",
    };
    const pendingRow = {
        id: "row-1",
        status: "sending",
        customer_email: "guest@example.com",
        customer_phone: null,
        customer_name: "Guest",
        review_request_id: null,
    };

    it("sends once due with the clover trigger source", async () => {
        vi.mocked(findCloverPaymentEvent).mockResolvedValue(pendingRow);

        const status = await runPosDelayedSend(cloverJob, connectionAdmin(connection));

        expect(status).toBe("sent");
        expect(sendOutboundReviewRequest).toHaveBeenCalledWith(
            expect.objectContaining({ customerEmail: "guest@example.com", triggerSource: "pos_clover" }),
        );
    });

    it("does nothing when the row is no longer pending", async () => {
        vi.mocked(findCloverPaymentEvent).mockResolvedValue({ ...pendingRow, status: "sent" });

        await expect(runPosDelayedSend(cloverJob, connectionAdmin(connection))).resolves.toBe("not_pending");
        expect(sendOutboundReviewRequest).not.toHaveBeenCalled();
    });

    it("marks the row skipped when Clover was disconnected during the delay", async () => {
        vi.mocked(findCloverPaymentEvent).mockResolvedValue(pendingRow);

        await expect(runPosDelayedSend(cloverJob, connectionAdmin(null))).resolves.toBe("skipped_disabled");
        expect(patchCloverPaymentEvent).toHaveBeenCalledWith(expect.anything(), event, {
            status: "skipped_disabled",
            error_message: "Clover was disconnected before the delayed send.",
        });
    });
});
