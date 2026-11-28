-- apply-plan: after-code — data-only; apply once the code that stops latching the flag on
-- "zero questions" is deployed (applying it earlier just re-latches until the deploy).
--
-- google_qa_unavailable was set whenever a location had no Q&A questions, so the location's
-- first question was never synced. Clear the flag everywhere; locations where Google really
-- does not support Q&A are flagged again on their next sync.
update public.review_platforms
set google_qa_unavailable = false
where platform = 'google'
  and google_qa_unavailable = true;
