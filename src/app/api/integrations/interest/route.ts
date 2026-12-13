import { handleIntegrationInterest } from "@/services/integrations/integration-interest";

/** POST { integration } — record a "notify me when available" request. */
export async function POST(request: Request) {
    return handleIntegrationInterest(request);
}
