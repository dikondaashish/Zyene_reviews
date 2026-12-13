import type { SupabaseClient } from "@supabase/supabase-js";

import { getMonthlyNewsletterEdition } from "@/lib/campaign-content/monthly-newsletter-content";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { logger } from "@/lib/logger";
import { marketingCanonicalUrl } from "@/lib/seo/marketing-site-url";
import {
  loadActiveNewsletterSubscribers,
  type NewsletterSubscriber,
} from "@/services/cron/newsletter-subscribers";
import { sendEmail } from "@/services/resend/send-email";
import { monthlyNewsletterEmail } from "@/services/resend/templates/growth-marketing-emails";
import { claimNewsletterDelivery, updateNewsletterDelivery } from "@/services/cron/newsletter-delivery-store";

type Subscriber = NewsletterSubscriber;
type DeliveryDb = SupabaseClient;

/** Resend allows 10 requests per second per team; stay under it with one batch per second. */
const SEND_BATCH_SIZE = 8;
const SEND_BATCH_INTERVAL_MS = 1000;

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Days of the month the edition goes out on; later days only finish what earlier runs left. */
export const NEWSLETTER_SEND_DAYS = 7;
/** Stop starting new batches well before the function's time limit; the next daily run resumes. */
const RUN_TIME_BUDGET_MS = 240_000;

/** Runs `deliver` over `items` in rate-limited batches, stopping once the time budget is spent. */
async function inRateLimitedBatches<T, R>(
  items: T[],
  deliver: (item: T) => Promise<R>,
  deadline: number,
): Promise<R[]> {
  const results: R[] = [];
  for (let start = 0; start < items.length; start += SEND_BATCH_SIZE) {
    if (Date.now() > deadline) break;
    if (start > 0) await pause(SEND_BATCH_INTERVAL_MS);
    const batch = items.slice(start, start + SEND_BATCH_SIZE);
    results.push(...(await Promise.all(batch.map(deliver))));
  }
  return results;
}

/**
 * Sends one edition at most once per subscriber. The durable delivery row and
 * Resend idempotency key cover a process crash between provider acceptance and
 * recording the provider's message ID.
 */
export async function runMonthlyNewsletter(now = new Date()) {
  // Runs daily during the first week: each run skips subscribers who already got this month's
  // edition (delivery rows), so a run cut short by the time limit or a failed send is finished
  // the next day instead of being lost for the month.
  if (now.getUTCDate() > NEWSLETTER_SEND_DAYS) return { sent: 0, failed: 0, total: 0, remaining: 0 };
  const deadline = Date.now() + RUN_TIME_BUDGET_MS;
  const admin = createAdminClient();
  const subscribers = await loadActiveNewsletterSubscribers(admin);
  if (subscribers.length === 0) return { sent: 0, failed: 0, total: 0, remaining: 0 };

  const editionKey = now.toISOString().slice(0, 7);
  const edition = getMonthlyNewsletterEdition();
  const monthLabel = now.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const caseStudyLink = marketingCanonicalUrl(
    `/case-studies/${edition.caseStudySlug}`,
  );
  const outcomes = await inRateLimitedBatches(subscribers, (subscriber) =>
    deliverMonthlyNewsletter(admin, subscriber, {
      editionKey,
      monthLabel,
      productUpdate: edition.productUpdate,
      tipTitle: edition.tipTitle,
      tipBody: edition.tipBody,
      caseStudyLink,
      caseStudyTitle: edition.caseStudyTitle,
    }),
    deadline,
  );

  const sent = outcomes.filter((outcome) => outcome === "sent").length;
  const failed = outcomes.filter((outcome) => outcome === "failed").length;
  // Failed and not-yet-reached subscribers are picked up by the next daily run.
  return { sent, failed, total: subscribers.length, remaining: subscribers.length - outcomes.length };
}

type NewsletterContent = {
  editionKey: string;
  monthLabel: string;
  productUpdate: string;
  tipTitle: string;
  tipBody: string;
  caseStudyLink: string;
  caseStudyTitle: string;
};

async function deliverMonthlyNewsletter(
  admin: DeliveryDb,
  subscriber: Subscriber,
  content: NewsletterContent,
): Promise<"sent" | "skipped" | "failed"> {
  const delivery = await claimNewsletterDelivery(
    admin,
    content.editionKey,
    subscriber.id,
  );
  if (!delivery) return "skipped";

  const unsubscribeUrl = `${marketingCanonicalUrl("/newsletter/unsubscribe")}?id=${subscriber.id}`;
  const { subject, html } = monthlyNewsletterEmail({
    monthLabel: content.monthLabel,
    productUpdate: content.productUpdate,
    tipTitle: content.tipTitle,
    tipBody: content.tipBody,
    caseStudyLink: content.caseStudyLink,
    caseStudyTitle: content.caseStudyTitle,
    unsubscribeUrl,
  });
  const result = await sendEmail({
    stream: "marketing",
    to: subscriber.email,
    subject,
    html,
    unsubscribeUrl: `${marketingCanonicalUrl("/api/marketing/newsletter/unsubscribe")}?id=${subscriber.id}`,
    idempotencyKey: `monthly-newsletter-${content.editionKey}-${subscriber.id}`,
  });

  if (!result.sent) {
    await updateNewsletterDelivery(admin, delivery.id, { status: "failed" });
    logger.error(
      { subscriberId: subscriber.id, editionKey: content.editionKey },
      "Newsletter delivery failed",
    );
    return "failed";
  }

  await updateNewsletterDelivery(admin, delivery.id, {
    status: "sent",
    ...(result.id ? { resend_email_id: result.id } : {}),
  });
  return "sent";
}
