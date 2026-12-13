/** Account and location listing via the Account Management + Business Information APIs. */
import {
    BASE_URL_ACCOUNT,
    BASE_URL_INFO,
    createGoogleApiError,
    fetchWithRetry,
    type GoogleAccount,
    type GoogleLocation,
} from "./business-profile-core";

/** Extended readMask for when you need full location details (address, phone, etc.) */
export const FULL_LOCATION_READ_MASK = "name,title,storeCode,metadata,storefrontAddress,phoneNumbers,categories,websiteUri,profile";

const DEFAULT_LOCATION_READ_MASK = "name,title,storeCode,metadata";

/** Safety caps so a huge agency account cannot turn one picker load into hundreds of calls. */
const MAX_ACCOUNT_PAGES = 5; // 20 per page
const MAX_LOCATION_PAGES = 10; // 100 per page

function listFailure(what: string, response: Response): Error {
    if (response.status === 429) return createGoogleApiError("Google API Rate Limit Exceeded", "RATE_LIMIT");
    return new Error(`Failed to list ${what}: ${response.status} ${response.statusText}`);
}

/** Every account the user can manage (Google returns them a page at a time). */
export async function listAccounts(accessToken: string): Promise<GoogleAccount[]> {
    const all: GoogleAccount[] = [];
    let pageToken: string | undefined;
    for (let page = 0; page < MAX_ACCOUNT_PAGES; page++) {
        const params = new URLSearchParams({ pageSize: "20" });
        if (pageToken) params.set("pageToken", pageToken);
        const response = await fetchWithRetry(`${BASE_URL_ACCOUNT}/accounts?${params}`, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (!response.ok) throw listFailure("accounts", response);
        const data = await response.json();
        all.push(...(data.accounts || []));
        pageToken = data.nextPageToken;
        if (!pageToken) break;
    }
    return all;
}

/** Every location of an account, not just Google's first page. accountName: accounts/{accountId} */
export async function listLocations(accessToken: string, accountName: string, readMask?: string): Promise<GoogleLocation[]> {
    const all: GoogleLocation[] = [];
    let pageToken: string | undefined;
    for (let page = 0; page < MAX_LOCATION_PAGES; page++) {
        const params = new URLSearchParams({ readMask: readMask || DEFAULT_LOCATION_READ_MASK, pageSize: "100" });
        if (pageToken) params.set("pageToken", pageToken);
        const response = await fetchWithRetry(`${BASE_URL_INFO}/${accountName}/locations?${params}`, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (!response.ok) throw listFailure("locations", response);
        const data = await response.json();
        all.push(...(data.locations || []));
        pageToken = data.nextPageToken;
        if (!pageToken) break;
    }
    return all;
}
