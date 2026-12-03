BEGIN;
SET LOCAL search_path TO :"schema", pg_catalog;

CREATE TABLE IF NOT EXISTS :"schema".driver_settlement_versions (
  company_id bigint NOT NULL REFERENCES :"schema".companies(id),
  report_id uuid NOT NULL,
  version integer NOT NULL CHECK (version > 0),
  request_id uuid NOT NULL,
  actor_id bigint NOT NULL REFERENCES :"schema".users(id),
  status text NOT NULL CHECK (status IN ('draft','approved','paid')),
  form jsonb NOT NULL CHECK (jsonb_typeof(form) = 'object' AND pg_column_size(form) < 65536),
  balance_cents bigint NOT NULL,
  created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  PRIMARY KEY (company_id, report_id, version),
  UNIQUE (company_id, request_id)
);
CREATE INDEX IF NOT EXISTS driver_settlement_company_date ON :"schema".driver_settlement_versions(company_id,created_at DESC);
REVOKE ALL ON :"schema".driver_settlement_versions FROM PUBLIC, :"user_role";
GRANT SELECT, INSERT ON :"schema".driver_settlement_versions TO :"admin_role";

CREATE OR REPLACE FUNCTION :"schema".driver_settlement_command(
  p_company bigint, p_actor bigint, p_admin boolean, p_report uuid, p_request uuid,
  p_expected integer, p_command text, p_form jsonb, p_balance bigint
) RETURNS jsonb
LANGUAGE plpgsql SET search_path FROM CURRENT AS $$
DECLARE
  prior driver_settlement_versions%ROWTYPE;
  retry driver_settlement_versions%ROWTYPE;
  result driver_settlement_versions%ROWTYPE;
  next_status text;
  accepted_roles text[];
BEGIN
  IF p_company IS NULL OR p_actor IS NULL OR p_report IS NULL OR p_request IS NULL
    OR p_expected IS NULL OR p_expected < 0 OR p_command IS NULL OR p_command NOT IN ('save','approve','paid')
  THEN RAISE EXCEPTION 'Invalid settlement request' USING ERRCODE='22023'; END IF;

  accepted_roles := CASE WHEN p_command IN ('approve','paid') THEN ARRAY['portal_owner','owner','accountant']
    ELSE ARRAY['portal_owner','owner','accountant','fleet_manager','manager'] END;
  IF NOT EXISTS (SELECT 1 FROM companies WHERE id=p_company AND archived_at IS NULL)
    OR NOT EXISTS (SELECT 1 FROM users WHERE id=p_actor AND is_active)
    OR (p_admin IS DISTINCT FROM true AND NOT EXISTS (
      SELECT 1 FROM company_users WHERE company_id=p_company AND user_id=p_actor AND is_active AND role=ANY(accepted_roles)
    )) THEN RAISE EXCEPTION 'Settlement access denied' USING ERRCODE='42501'; END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended('driver-settlement:' || p_company, 0));
  SELECT * INTO retry FROM driver_settlement_versions WHERE company_id=p_company AND request_id=p_request;
  next_status := CASE p_command WHEN 'approve' THEN 'approved' WHEN 'paid' THEN 'paid' ELSE 'draft' END;
  IF FOUND THEN
    IF retry.report_id<>p_report OR retry.version<>p_expected+1 OR retry.actor_id<>p_actor OR retry.status<>next_status
      OR (p_command='save' AND (retry.form IS DISTINCT FROM p_form OR retry.balance_cents IS DISTINCT FROM p_balance))
    THEN RAISE EXCEPTION 'Settlement request conflict' USING ERRCODE='PT409'; END IF;
    RETURN to_jsonb(retry);
  END IF;

  SELECT * INTO prior FROM driver_settlement_versions
    WHERE company_id=p_company AND report_id=p_report ORDER BY version DESC LIMIT 1;
  IF coalesce(prior.version,0)<>p_expected THEN RAISE EXCEPTION 'Settlement version changed' USING ERRCODE='PT409'; END IF;
  IF (p_command='save' AND prior.status='paid')
    OR (p_command='approve' AND prior.status IS DISTINCT FROM 'draft')
    OR (p_command='paid' AND prior.status IS DISTINCT FROM 'approved')
  THEN RAISE EXCEPTION 'Settlement action does not match current status' USING ERRCODE='PT409'; END IF;

  IF p_command <> 'save' THEN
    p_form := prior.form;
    p_balance := prior.balance_cents;
  END IF;
  INSERT INTO driver_settlement_versions(company_id,report_id,version,request_id,actor_id,status,form,balance_cents)
    VALUES(p_company,p_report,p_expected+1,p_request,p_actor,next_status,p_form,p_balance)
    RETURNING * INTO result;
  RETURN to_jsonb(result);
END $$;

CREATE OR REPLACE FUNCTION :"schema".driver_settlement_list(
  p_company bigint, p_query text, p_start text, p_end text, p_offset integer, p_limit integer
) RETURNS SETOF :"schema".driver_settlement_versions
LANGUAGE sql STABLE SET search_path FROM CURRENT AS $$
  SELECT latest.*
  FROM (
    SELECT DISTINCT ON (report_id) * FROM driver_settlement_versions
    WHERE company_id=p_company ORDER BY report_id,version DESC
  ) latest
  WHERE (p_query='' OR strpos(lower(latest.form->>'driver'),lower(p_query))>0)
    AND (p_start='' OR NULLIF(latest.form->>'end','') >= p_start)
    AND (p_end='' OR NULLIF(latest.form->>'start','') <= p_end)
  ORDER BY latest.created_at DESC,latest.report_id
  OFFSET p_offset LIMIT p_limit
$$;

REVOKE ALL ON FUNCTION :"schema".driver_settlement_command(bigint,bigint,boolean,uuid,uuid,integer,text,jsonb,bigint) FROM PUBLIC, :"user_role";
REVOKE ALL ON FUNCTION :"schema".driver_settlement_list(bigint,text,text,text,integer,integer) FROM PUBLIC, :"user_role";
GRANT EXECUTE ON FUNCTION :"schema".driver_settlement_command(bigint,bigint,boolean,uuid,uuid,integer,text,jsonb,bigint) TO :"admin_role";
GRANT EXECUTE ON FUNCTION :"schema".driver_settlement_list(bigint,text,text,text,integer,integer) TO :"admin_role";
ALTER TABLE :"schema".mail_deliveries DROP CONSTRAINT IF EXISTS mail_deliveries_purpose_check;
ALTER TABLE :"schema".mail_deliveries ADD CONSTRAINT mail_deliveries_purpose_check CHECK(purpose IN('verification','contract_invitation','contract_confirmation','subscription_invoice','subscription_credit','subscription_reminder','driver_receipt','template_test','public_contact','approval_alert','municipal_test_documents','driver_settlement')) NOT VALID;
CREATE OR REPLACE FUNCTION :"schema".security_reserve_mail(p_event_key text,p_recipient_key text,p_purpose text)
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path=:"schema",pg_catalog AS $$
DECLARE m mail_deliveries; now_utc timestamptz:=clock_timestamp();
BEGIN
 IF p_event_key IS NULL OR p_recipient_key IS NULL OR p_event_key !~ '^jd-[a-f0-9]{64}$' OR p_recipient_key !~ '^jd-[a-f0-9]{64}$' OR p_purpose IS NULL OR p_purpose NOT IN ('verification','contract_invitation','contract_confirmation','subscription_invoice','subscription_credit','subscription_reminder','driver_receipt','template_test','public_contact','approval_alert','municipal_test_documents','driver_settlement') THEN RAISE EXCEPTION 'Invalid delivery event' USING ERRCODE='22023';END IF;
 PERFORM id FROM mail_delivery_mutex WHERE id=1 FOR UPDATE;
 SELECT * INTO m FROM mail_deliveries WHERE event_key=p_event_key;
 IF FOUND THEN
  IF m.recipient_key<>p_recipient_key OR m.purpose<>p_purpose THEN RAISE EXCEPTION 'Delivery event mismatch' USING ERRCODE='22023';END IF;
  RETURN jsonb_build_object('reserved',false,'status',m.status,'id',m.id,'provider_id',m.provider_id);
 END IF;
 IF EXISTS(SELECT FROM mail_deliveries WHERE recipient_key=p_recipient_key AND status IN ('bounced','complained')) THEN RETURN jsonb_build_object('reserved',false,'status','suppressed');END IF;
 IF (SELECT count(*) FROM mail_deliveries WHERE created_at>=date_trunc('day',now_utc AT TIME ZONE 'UTC') AT TIME ZONE 'UTC')>=90
 OR (SELECT count(*) FROM mail_deliveries WHERE created_at>=date_trunc('month',now_utc AT TIME ZONE 'UTC') AT TIME ZONE 'UTC')>=2700
 THEN RETURN jsonb_build_object('reserved',false,'status','quota_exceeded');END IF;
 IF p_purpose='public_contact' AND (
   (SELECT count(*) FROM mail_deliveries WHERE purpose='public_contact' AND created_at>=date_trunc('day',now_utc AT TIME ZONE 'UTC') AT TIME ZONE 'UTC')>=25 OR
   (SELECT count(*) FROM mail_deliveries WHERE purpose='public_contact' AND created_at>=date_trunc('month',now_utc AT TIME ZONE 'UTC') AT TIME ZONE 'UTC')>=600
 ) THEN RETURN jsonb_build_object('reserved',false,'status','quota_exceeded');END IF;
 INSERT INTO mail_deliveries(event_key,recipient_key,purpose) VALUES(p_event_key,p_recipient_key,p_purpose) RETURNING * INTO m;
 RETURN jsonb_build_object('reserved',true,'status',m.status,'id',m.id);
END $$;

NOTIFY pgrst, 'reload schema';
COMMIT;
