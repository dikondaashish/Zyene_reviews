-- apply-plan: with-code — independent of application code (same RPC signature); apply with
-- the deploy. Until applied, orgs that move from a yearly to a monthly plan keep getting no
-- monthly AEO credit until the old yearly period ends.
--
-- apply_stripe_credit_grant refused any grant whose period_end was not later than the
-- newest receipt for the org. After a yearly -> monthly switch the yearly receipt sits a
-- year ahead, so every monthly renewal was refused. The "already granted a later period"
-- watermark now only compares receipts for the same plan. Exact replays are still stopped
-- by receipt_id. Older receipts have no plan recorded and no longer act as a watermark.

ALTER TABLE public.stripe_credit_grant_receipts ADD COLUMN IF NOT EXISTS plan_id text;

CREATE OR REPLACE FUNCTION public.apply_stripe_credit_grant(
  p_receipt_id text, p_organization_id uuid, p_customer_id text,
  p_subscription_id text, p_plan_id text, p_period_end timestamptz, p_granted_micro_usd bigint
) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE org public.organizations%ROWTYPE;
BEGIN
  IF auth.role() IS DISTINCT FROM 'service_role' THEN
    RAISE EXCEPTION 'Credit grant denied' USING ERRCODE = '42501';
  END IF;
  IF NULLIF(p_receipt_id, '') IS NULL OR p_period_end IS NULL
    OR p_granted_micro_usd IS NULL OR p_granted_micro_usd < 0 THEN
    RAISE EXCEPTION 'Invalid credit grant';
  END IF;
  SELECT * INTO org FROM public.organizations WHERE id = p_organization_id FOR UPDATE;
  IF NOT FOUND OR org.stripe_customer_id IS DISTINCT FROM p_customer_id
    OR org.stripe_subscription_id IS DISTINCT FROM p_subscription_id
    OR org.plan IS DISTINCT FROM p_plan_id OR org.plan_status NOT IN ('active', 'trialing') THEN
    RETURN false;
  END IF;
  IF EXISTS (SELECT 1 FROM public.stripe_credit_grant_receipts WHERE receipt_id = p_receipt_id)
    OR EXISTS (SELECT 1 FROM public.stripe_credit_grant_receipts
      WHERE organization_id = org.id AND plan_id = p_plan_id AND period_end >= p_period_end) THEN
    RETURN false;
  END IF;
  PERFORM public.aeo_reset_credit_grant(org.id, p_granted_micro_usd);
  INSERT INTO public.stripe_credit_grant_receipts (receipt_id, organization_id, subscription_id, period_end, plan_id)
    VALUES (p_receipt_id, org.id, p_subscription_id, p_period_end, p_plan_id);
  RETURN true;
END;
$$;
REVOKE ALL ON FUNCTION public.apply_stripe_credit_grant(text, uuid, text, text, text, timestamptz, bigint)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.apply_stripe_credit_grant(text, uuid, text, text, text, timestamptz, bigint)
  TO service_role;
