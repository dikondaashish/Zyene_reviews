/**
 * Blog post registry. One file per post, named by its URL slug.
 * Add a new post: create `<slug>.ts`, then append it here in publish order.
 */

import type { BlogPostSource } from "@/lib/content/blog-types";
import { howToGet50GoogleReviewsIn30DaysPost } from "./how-to-get-50-google-reviews-in-30-days";
import { whyGoogleReviewsMatterIn2026Post } from "./why-google-reviews-matter-in-2026";
import { birdeyePricingBreakdown2026Post } from "./birdeye-pricing-breakdown-2026";
import { birdeyeAlternativesForLocalBusinessesPost } from "./birdeye-alternatives-for-local-businesses";
import { howToRespondToA1StarReviewPost } from "./how-to-respond-to-a-1-star-review";
import { aiReplyMistakesToAvoidPost } from "./ai-reply-mistakes-to-avoid";
import { googleBusinessProfileOptimizationChecklistPost } from "./google-business-profile-optimization-checklist";
import { howReviewsImpactLocalMapPackRankingPost } from "./how-reviews-impact-local-map-pack-ranking";
import { restaurantOwnersGuideToGoogleReviewsPost } from "./restaurant-owners-guide-to-google-reviews";
import { dentalPracticeReputationManagement2026Post } from "./dental-practice-reputation-management-2026";
import { trueCostOfBadOnlineReputationPost } from "./true-cost-of-bad-online-reputation";
import { howToHandleFakeGoogleReviewsPost } from "./how-to-handle-fake-google-reviews";
import { negativeFeedbackShieldPost } from "./negative-feedback-shield";
import { aiVisibilityAuditLocalBusinessesPost } from "./ai-visibility-audit-local-businesses";
import { howToRespondToAPositiveReviewPost } from "./how-to-respond-to-a-positive-review";
import { howToGetAGoogleReviewLinkPost } from "./how-to-get-a-google-review-link";
import { canYouDeleteAGoogleReviewPost } from "./can-you-delete-a-google-review";
import { hvacHomeServicesReputationManagementPost } from "./hvac-home-services-reputation-management";
import { podiumPricingVsZyeneReviewsPost } from "./podium-pricing-vs-zyene-reviews";
import { whyAreMyGoogleReviewsNotShowingUpPost } from "./why-are-my-google-reviews-not-showing-up";
import { howToAskCustomersForReviewsSmsEmailTemplatesPost } from "./how-to-ask-customers-for-reviews-sms-email-templates";
import { howToGetHvacLeadsFromGoogleMapsPost } from "./how-to-get-hvac-leads-from-google-maps";
import { howToCreateAGoogleReviewQrCodePost } from "./how-to-create-a-google-review-qr-code";
import { howToEmbedGoogleReviewsOnWebsitePost } from "./how-to-embed-google-reviews-on-website";
import { howToGetGoogleReviewsAutoRepairShopsPost } from "./how-to-get-google-reviews-auto-repair-shops";
import { bestReviewResponseGeneratorToolsPost } from "./best-review-response-generator-tools";
import { masteringDentalReputationManagementForPatientTrustPost } from "./mastering-dental-reputation-management-for-patient-trust";
import { howToGetMoreGoogleReviewsPost } from "./how-to-get-more-google-reviews";
import { restaurantReviewManagementServiceRecoveryPost } from "./restaurant-review-management-service-recovery";
import { rankingHigherOnGoogleMapsLocalSeoPlaybookPost } from "./ranking-higher-on-google-maps-local-seo-playbook";
import { howDoYouRemoveGoogleReviewsPost } from "./how-do-you-remove-google-reviews";
import { howToDeleteYelpReviewsPost } from "./how-to-delete-yelp-reviews";
import { bestLocalSeoDentalPracticesPost } from "./best-local-seo-dental-practices";
import { electricianReputationManagementLocalSeoPost } from "./electrician-reputation-management-local-seo";
import { bestLocalSeoToolsSmallBusinessPost } from "./best-local-seo-tools-small-business";
import { aiVisibilityAuditMultiLocationServicesPost } from "./ai-visibility-audit-multi-location-services";
import { bestNiceJobAlternativesPost } from "./best-nicejob-alternatives";
import { howToFixSuspendedGoogleBusinessProfilePost } from "./how-to-fix-suspended-google-business-profile";
import { howDoYouReplyToAGoogleReviewPost } from "./how-do-you-reply-to-a-google-review";
import { googleBusinessProfileVerificationGuidePost } from "./google-business-profile-verification-guide";
import { autoRepairShopSeoPlaybookPost } from "./auto-repair-shop-seo-playbook";
import { isSmsOrEmailBetterForReviewRequestsPost } from "./is-sms-or-email-better-for-review-requests";
import { bestGoogleReviewManagementToolsPost } from "./best-google-review-management-tools";
import { googleBusinessProfileAppealToolGuidePost } from "./google-business-profile-appeal-tool-guide";
import { birdeyeVsPodiumPost } from "./birdeye-vs-podium";
import { googleAskMapsAiOverviewsReviewSeoPost } from "./google-ask-maps-ai-overviews-review-seo";
import { googleReviewPolicyUpdate2026Post } from "./google-review-policy-update-2026";
import { holidayReviewRequestsDecemberGoogleReviewsPost } from "./holiday-review-requests-december-google-reviews";
import { negativeReviewResponseTemplatesPost } from "./negative-review-response-templates";
import { podiumAlternativesPost } from "./podium-alternatives";
import { howToAskForAGoogleReviewInPersonPost } from "./how-to-ask-for-a-google-review-in-person";
import { howToGetMoreGoogleReviewsHairSalonPost } from "./how-to-get-more-google-reviews-hair-salon";
import { gatherupAlternativesPost } from "./gatherup-alternatives";
import { reviewRecencyWhyNewReviewsMatterPost } from "./review-recency-why-new-reviews-matter";
import { birdeyeVsNiceJobPost } from "./birdeye-vs-nicejob";
import { plumberReputationManagementGoogleReviewsPost } from "./plumber-reputation-management-google-reviews";
import { howToSpotReportFakeCompetitorReviewsPost } from "./how-to-spot-report-fake-competitor-reviews";
import { whichReviewSitesMatterForRestaurantsPost } from "./which-review-sites-matter-for-restaurants";
import { googleBusinessProfileMultipleLocationsGuidePost } from "./google-business-profile-multiple-locations-guide";
import { whatIsAReviewGapCompetitorComparisonPost } from "./what-is-a-review-gap-competitor-comparison";
import { franchiseReviewManagementBrandVsLocalRepliesPost } from "./franchise-review-management-brand-vs-local-replies";
import { localSeoChecklist2027Post } from "./local-seo-checklist-2027";
import { treeServiceLandscapingGoogleReviewsPost } from "./tree-service-landscaping-google-reviews";
import { yearEndReputationAudit2026Post } from "./year-end-reputation-audit-2026";
import { privateFeedbackVsPublicReviewsPost } from "./private-feedback-vs-public-reviews";
import { howChatgptGoogleAiRecommendLocalBusinesses2027Post } from "./how-chatgpt-google-ai-recommend-local-businesses-2027";

export const BLOG_POST_SOURCES: BlogPostSource[] = [
    howToGet50GoogleReviewsIn30DaysPost,
    whyGoogleReviewsMatterIn2026Post,
    birdeyePricingBreakdown2026Post,
    birdeyeAlternativesForLocalBusinessesPost,
    howToRespondToA1StarReviewPost,
    aiReplyMistakesToAvoidPost,
    googleBusinessProfileOptimizationChecklistPost,
    howReviewsImpactLocalMapPackRankingPost,
    restaurantOwnersGuideToGoogleReviewsPost,
    dentalPracticeReputationManagement2026Post,
    trueCostOfBadOnlineReputationPost,
    howToHandleFakeGoogleReviewsPost,
    negativeFeedbackShieldPost,
    aiVisibilityAuditLocalBusinessesPost,
    howToRespondToAPositiveReviewPost,
    howToGetAGoogleReviewLinkPost,
    canYouDeleteAGoogleReviewPost,
    hvacHomeServicesReputationManagementPost,
    podiumPricingVsZyeneReviewsPost,
    whyAreMyGoogleReviewsNotShowingUpPost,
    howToAskCustomersForReviewsSmsEmailTemplatesPost,
    howToGetHvacLeadsFromGoogleMapsPost,
    howToCreateAGoogleReviewQrCodePost,
    howToEmbedGoogleReviewsOnWebsitePost,
    howToGetGoogleReviewsAutoRepairShopsPost,
    bestReviewResponseGeneratorToolsPost,
    masteringDentalReputationManagementForPatientTrustPost,
    howToGetMoreGoogleReviewsPost,
    restaurantReviewManagementServiceRecoveryPost,
    rankingHigherOnGoogleMapsLocalSeoPlaybookPost,
    howDoYouRemoveGoogleReviewsPost,
    howToDeleteYelpReviewsPost,
    bestLocalSeoDentalPracticesPost,
    electricianReputationManagementLocalSeoPost,
    bestLocalSeoToolsSmallBusinessPost,
    aiVisibilityAuditMultiLocationServicesPost,
    bestNiceJobAlternativesPost,
    howToFixSuspendedGoogleBusinessProfilePost,
    howDoYouReplyToAGoogleReviewPost,
    googleBusinessProfileVerificationGuidePost,
    autoRepairShopSeoPlaybookPost,
    isSmsOrEmailBetterForReviewRequestsPost,
    bestGoogleReviewManagementToolsPost,
    googleBusinessProfileAppealToolGuidePost,
    birdeyeVsPodiumPost,
    googleAskMapsAiOverviewsReviewSeoPost,
    googleReviewPolicyUpdate2026Post,
    holidayReviewRequestsDecemberGoogleReviewsPost,
    negativeReviewResponseTemplatesPost,
    podiumAlternativesPost,
    howToAskForAGoogleReviewInPersonPost,
    howToGetMoreGoogleReviewsHairSalonPost,
    gatherupAlternativesPost,
    reviewRecencyWhyNewReviewsMatterPost,
    birdeyeVsNiceJobPost,
    plumberReputationManagementGoogleReviewsPost,
    howToSpotReportFakeCompetitorReviewsPost,
    whichReviewSitesMatterForRestaurantsPost,
    googleBusinessProfileMultipleLocationsGuidePost,
    whatIsAReviewGapCompetitorComparisonPost,
    franchiseReviewManagementBrandVsLocalRepliesPost,
    localSeoChecklist2027Post,
    treeServiceLandscapingGoogleReviewsPost,
    yearEndReputationAudit2026Post,
    privateFeedbackVsPublicReviewsPost,
    howChatgptGoogleAiRecommendLocalBusinesses2027Post,
];
