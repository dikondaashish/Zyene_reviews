import type { ReactElement } from "react";
import type { User } from "@supabase/supabase-js";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { WelcomeTourData } from "@/components/dashboard/welcome-tour/welcome-tour-types";
import type {
  BusinessContextBusiness,
  BusinessContextOrganization,
} from "@/types/business-context";

export interface RawReviewRow {
  id: string | number;
  author_name?: string | null;
  author_avatar_url?: string | null;
  rating: number | string;
  urgency_score?: number | null;
  review_date?: string | null;
  created_at?: string | null;
  text?: string | null;
  themes?: string[] | null;
  platform?: string | null;
  response_status?: string | null;
  sentiment?: string | null;
}

export interface ReviewPlatformRow {
  platform: string;
  last_synced_at?: string | null;
  google_qa_unavailable?: boolean | null;
  google_lodging_health_score?: number | null;
  google_lodging_available?: boolean | null;
  google_performance_synced_at?: string | null;
  google_profile_health_score?: number | null;
}

export interface BusinessExtended {
  id: string;
  name: string;
  slug: string;
  status?: string;
  total_reviews: number;
  average_rating: number;
  review_request_frequency_cap_days?: number;
  category?: string;
  logo_url?: string | null;
  brand_color?: string | null;
  review_page_background_color?: string | null;
  review_platforms?: ReviewPlatformRow[];
  timezone?: string | null;
}

export interface DashboardCachedStats {
  responseRate: number;
  pendingCount: number;
  recentReviews: RawReviewRow[];
  attentionReviews: RawReviewRow[];
  trendData: Array<{ day: string; count: number }>;
  ratingData: Array<{ rating: number; count: number }>;
  totalReviewsTrend: number | null;
  averageRatingTrend: number | null;
  positivePercent: number;
  negativePercent: number;
  hasSentimentData: boolean;
  engagementRate: number;
  hasEngagementData: boolean;
  requestsThisMonth: number;
  newReviews30d: number;
}

export interface DashboardViewProps {
  canConfigureNotifications?: boolean;
  /** Set only on the first visit after onboarding (`?welcome=1`). */
  welcome?: WelcomeTourData | null;
  user: User;
  dict: Dictionary;
  business: BusinessExtended;
  organization: BusinessContextOrganization | null;
  useDemoData: boolean;
  isGoogleConnected: boolean;
  customerCount: number;
  notificationsConfigured: boolean;
  requestsThisMonth: number;
  displayTotalReviews: number;
  displayAverageRating: number;
  responseRate: number;
  pendingCount: number;
  totalReviewsTrend: number | null;
  averageRatingTrend: number | null;
  brokenPlaceLinksCount: number;
  hasEngagementData: boolean;
  maxRequestsPerMonth: number;
  /** Org-wide use of the allowance in maxRequestsPerMonth (not this location's sends). */
  requestsUsedThisMonth: number;
  isPaidPlan: boolean;
  newReviews30d: number;
  recentReviews: RawReviewRow[];
  attentionReviews: RawReviewRow[];
  /** Every unanswered 1–2★ review, not just the few in `attentionReviews`. */
  unhappyUnansweredCount: number;
  planAllowsAiReplies: boolean;
}

export type LoadDashboardPageDataResult =
  | { errorElement: ReactElement }
  | { data: DashboardViewProps };

export type { BusinessContextBusiness, BusinessContextOrganization };
