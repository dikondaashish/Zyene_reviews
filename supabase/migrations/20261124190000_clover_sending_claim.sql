-- apply-plan: with-code — apply before (or with) the deploy that routes Clover through the
-- delayed-send path. Until applied, Clover payments cannot be claimed ('sending') and the
-- review request is never sent.
-- Claim lock + delayed-send marker for Clover, matching square_payment_events.

ALTER TABLE clover_payment_events
  DROP CONSTRAINT IF EXISTS clover_payment_events_status_check;
ALTER TABLE clover_payment_events
  ADD CONSTRAINT clover_payment_events_status_check
  CHECK (status IN (
    'received',
    'sending',
    'resolved',
    'skipped_no_contact',
    'skipped_disabled',
    'skipped_guard',
    'sent',
    'send_failed',
    'error'
  ));
