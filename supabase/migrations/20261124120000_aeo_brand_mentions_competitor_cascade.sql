-- apply-plan: with-code — independent of application code; apply with (or before) the
-- deploy that ships the competitor-removal fix. Until applied, removing a competitor
-- that an AI answer has named keeps failing as it does today.
--
-- aeo_brand_mentions.competitor_id was ON DELETE SET NULL while the
-- aeo_brand_mentions_competitor_id_matches_kind CHECK requires a competitor id on
-- every 'competitor' row, so deleting any competitor with mentions violated the
-- CHECK and rolled the delete back ("Failed to remove competitor"). Mentions of a
-- removed competitor are deleted with it: share of voice is computed per tracked
-- competitor, and a row with no competitor cannot be attributed to one.

ALTER TABLE public.aeo_brand_mentions
  DROP CONSTRAINT IF EXISTS aeo_brand_mentions_competitor_id_fkey;

ALTER TABLE public.aeo_brand_mentions
  ADD CONSTRAINT aeo_brand_mentions_competitor_id_fkey
  FOREIGN KEY (competitor_id) REFERENCES public.competitors(id) ON DELETE CASCADE;
