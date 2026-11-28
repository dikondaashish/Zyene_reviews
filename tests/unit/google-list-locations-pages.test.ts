import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ fetch: vi.fn() }));
vi.mock("@/services/google/business-profile-core", () => ({
    BASE_URL_ACCOUNT: "https://acct", BASE_URL_INFO: "https://info",
    createGoogleApiError: (msg: string) => new Error(msg),
    fetchWithRetry: m.fetch,
}));

import { listAccounts, listLocations } from "@/services/google/business-profile-accounts";

const page = (body: unknown) => ({ ok: true, json: async () => body });

describe("Google account and location listing", () => {
    beforeEach(() => vi.clearAllMocks());

    it("follows nextPageToken so locations past the first page can be chosen", async () => {
        m.fetch
            .mockResolvedValueOnce(page({ locations: [{ name: "locations/1" }], nextPageToken: "t2" }))
            .mockResolvedValueOnce(page({ locations: [{ name: "locations/2" }] }));
        const locations = await listLocations("tok", "accounts/9");
        expect(locations.map((l) => l.name)).toEqual(["locations/1", "locations/2"]);
        expect(String(m.fetch.mock.calls[1][0])).toContain("pageToken=t2");
    });

    it("lists every account page", async () => {
        m.fetch
            .mockResolvedValueOnce(page({ accounts: [{ name: "accounts/1" }], nextPageToken: "n" }))
            .mockResolvedValueOnce(page({ accounts: [{ name: "accounts/2" }] }));
        expect((await listAccounts("tok")).map((a) => a.name)).toEqual(["accounts/1", "accounts/2"]);
    });
});
