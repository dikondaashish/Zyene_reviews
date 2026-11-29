/** Inngest client with typed event schemas for async job orchestration. */
import { Inngest, EventSchemas } from "inngest";

import type {
    AeoAlertCheckRequestedEvent,
    AeoCreditResetRequestedEvent,
    AeoCrawlRequestedEvent,
    AeoDispatchRequestedEvent,
    AeoGeoGridRequestedEvent,
    AeoPageDiagnosticRequestedEvent,
    AeoPhase3RefreshRequestedEvent,
    AeoPromptEnrollmentRequestedEvent,
    AeoReportRequestedEvent,
    AeoRunRequestedEvent,
} from "./aeo/aeo-events";
import { inngestSentryMiddleware } from "./sentry-middleware";
import type { PosDelayedSendData } from "@/services/review-requests/pos-delayed-send";

type CampaignSendEvent = {
    data: {
        campaignId: string;
        businessId: string;
        userId: string;
        /** Set when the contact came from a gradual import (CSV / invoice email). */
        importRowId?: string;
        contact: {
            name?: string;
            phone?: string;
            email?: string;
        };
    };
};

type AnalysisBatchEvent = {
    data: {
        reviewIds: string[];
    };
};

type SyncGoogleReviewsEvent = {
    data: {
        platformId: string;
    };
};

type SyncPlatformEvent = {
    data: {
        platformId: string;
        platformType: "google" | "yelp" | "facebook";
        /** When set (e.g. Pub/Sub review webhook), identifies the GBP location that triggered the sync. */
        googleLocationId?: string;
        /**
         * `pubsub` - worker may wait and retry on Google sync lock conflict (see sync-platform-worker).
         * Omitted for cron/manual fan-out (unchanged behavior).
         */
        triggerSource?: "pubsub";
    };
};

type AeoAlertDigestEvent = {
    data: {
        businessId: string;
    };
};

type WeeklyDigestEvent = {
    data: {
        businessId: string;
    };
};

type FollowUpEvent = {
    data: {
        campaignId: string;
    };
};

type AutoReplyEvent = {
    data: {
        reviewId: string;
    };
};

type CronGooglePerformanceRunEvent = {
    /** Without platformId: list platforms and fan out one event each. With it: sync that one. */
    data: { trigger: "cron-jobs.org" | "manual" | "api" | "fanout"; platformId?: string };
};

type GoogleSeoAeoAiVisibilityRunEvent = {
    data: {
        businessId: string;
        query: string;
    };
};

type GoogleSeoAeoHeatmapRunEvent = {
    data: {
        businessId: string;
        keyword: string;
    };
};

type GoogleSeoAeoSyncRunEvent = {
    data: {
        businessId: string;
        trigger: "manual" | "onboarding";
    };
};

type ScheduledReviewRequestSendEvent = {
    data: {
        reviewRequestId: string;
        /** ISO timestamp when send should happen. */
        sendAt: string;
        /** For debugging/attribution (optional). */
        trigger?: "api" | "supabase-webhook";
    };
};

/** Square / Clover payment or Zapier trigger waiting out `review_request_delay_minutes`. */
type PosDelayedSendEvent = {
    data: PosDelayedSendData;
};

type TrialNurtureStartEvent = {
    data: {
        email: string;
        userName: string;
        dashboardUrl: string;
        userId?: string;
        organizationId?: string;
    };
};

type OnboardingDripStartEvent = {
    data: {
        email: string;
        userName: string;
        dashboardUrl: string;
        billingUrl: string;
        organizationId: string;
    };
};

type WinbackStartEvent = {
    data: {
        email: string;
        userName: string;
        rejoinUrl: string;
        organizationId?: string;
    };
};

type MarketingNurtureStartEvent = {
    data: {
        email: string;
    };
};

type Events = {
    "campaign/send.contact": CampaignSendEvent;
    "review/analyze.batch": AnalysisBatchEvent;
    "google/sync.reviews": SyncGoogleReviewsEvent;
    "review/sync.platform": SyncPlatformEvent;
    "cron/weekly-digest.business": WeeklyDigestEvent;
    "cron/follow-up.campaign": FollowUpEvent;
    "review/auto-reply": AutoReplyEvent;
    "cron/google-performance.run": CronGooglePerformanceRunEvent;
    "google-seo-aeo/ai-visibility.run": GoogleSeoAeoAiVisibilityRunEvent;
    "google-seo-aeo/heatmap.run": GoogleSeoAeoHeatmapRunEvent;
    "google-seo-aeo/sync.run": GoogleSeoAeoSyncRunEvent;
    "review-request/scheduled.send": ScheduledReviewRequestSendEvent;
    "review-request/pos.delayed-send": PosDelayedSendEvent;
    "clover/payment.retry": { data: { merchantId: string; paymentId: string } };
    "growth/trial-nurture.start": TrialNurtureStartEvent;
    "growth/onboarding-drip.start": OnboardingDripStartEvent;
    "growth/winback.start": WinbackStartEvent;
    "growth/marketing-nurture.start": MarketingNurtureStartEvent;
    "aeo/run.requested": AeoRunRequestedEvent;
    "aeo/prompt-enrollment.requested": AeoPromptEnrollmentRequestedEvent;
    "aeo/dispatch.requested": AeoDispatchRequestedEvent;
    "aeo/geo-grid.requested": AeoGeoGridRequestedEvent;
    "aeo/credit-reset.requested": AeoCreditResetRequestedEvent;
    "aeo/crawl.requested": AeoCrawlRequestedEvent;
    "aeo/alert-check.requested": AeoAlertCheckRequestedEvent;
    "aeo/page-diagnostic.requested": AeoPageDiagnosticRequestedEvent;
    "aeo/report.requested": AeoReportRequestedEvent;
    "aeo/phase3.refresh.requested": AeoPhase3RefreshRequestedEvent;
    "cron/aeo-alert-digest.business": AeoAlertDigestEvent;
    "cron/competitor-watch.business": { data: { businessId: string; occurrenceKey: string } };
};

// Create a client to send and receive events
export const inngest = new Inngest({
    id: "zyene-reviews",
    eventKey: process.env.INNGEST_EVENT_KEY,
    // Providing strict types for our events
    schemas: new EventSchemas().fromRecord<Events>(),
    middleware: [inngestSentryMiddleware],
});
