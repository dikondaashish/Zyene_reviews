import type { SupabaseClient } from "@supabase/supabase-js";

/** One row per (edition, subscriber): the durable record that an edition went out once. */
type Delivery = {
  id: string;
  status: "pending" | "sending" | "sent" | "failed";
  attempt_count: number;
};
type DeliveryDb = SupabaseClient;

export async function claimNewsletterDelivery(
  admin: DeliveryDb,
  editionKey: string,
  subscriberId: string,
): Promise<Delivery | null> {
  const insert = (await admin
    .from("marketing_newsletter_deliveries" as never)
    .upsert(
      { edition_key: editionKey, subscriber_id: subscriberId },
      { onConflict: "edition_key,subscriber_id", ignoreDuplicates: true },
    )) as unknown as { error: { message?: string } | null };
  if (insert.error) throw new Error("Unable to create newsletter delivery");

  const selected = (await admin
    .from("marketing_newsletter_deliveries" as never)
    .select("id, status, attempt_count" as never)
    .eq("edition_key" as never, editionKey as never)
    .eq("subscriber_id" as never, subscriberId as never)
    .maybeSingle()) as unknown as {
    data: Delivery | null;
    error: { message?: string } | null;
  };
  if (selected.error || !selected.data)
    throw new Error("Unable to load newsletter delivery");
  if (selected.data.status === "sent") return null;

  const claimed = (await admin
    .from("marketing_newsletter_deliveries" as never)
    .update({
      status: "sending",
      attempt_count: selected.data.attempt_count + 1,
      updated_at: new Date().toISOString(),
    } as never)
    .eq("id" as never, selected.data.id as never)
    .neq("status" as never, "sent" as never)
    .select("id, status, attempt_count" as never)
    .maybeSingle()) as unknown as {
    data: Delivery | null;
    error: { message?: string } | null;
  };
  if (claimed.error) throw new Error("Unable to claim newsletter delivery");
  return claimed.data;
}

export async function updateNewsletterDelivery(
  admin: DeliveryDb,
  deliveryId: string,
  updates: { status: "sent" | "failed"; resend_email_id?: string },
): Promise<void> {
  const result = (await admin
    .from("marketing_newsletter_deliveries" as never)
    .update({ ...updates, updated_at: new Date().toISOString() } as never)
    .eq("id" as never, deliveryId as never)) as unknown as {
    error: { message?: string } | null;
  };
  if (result.error) throw new Error("Unable to update newsletter delivery");
}
