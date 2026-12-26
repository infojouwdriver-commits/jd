BEGIN;
SET LOCAL lock_timeout='5s';
CREATE TABLE IF NOT EXISTS :"schema".fleet_rates(
 id serial PRIMARY KEY, previous integer UNIQUE REFERENCES :"schema".fleet_rates(id),
 activation int NOT NULL CHECK(activation BETWEEN 0 AND 1000000),
 monthly int NOT NULL CHECK(monthly BETWEEN 100 AND 1000000),
 driver int NOT NULL CHECK(driver BETWEEN 0 AND 1000000),
 vehicle int NOT NULL CHECK(vehicle BETWEEN 0 AND 1000000),
 discount int NOT NULL CHECK(discount BETWEEN 0 AND activation),until date,
 actor bigint REFERENCES :"schema".users(id),created_at timestamptz NOT NULL DEFAULT now(),
 CHECK(discount=0 OR until IS NOT NULL));
INSERT INTO :"schema".fleet_rates(activation,monthly,driver,vehicle,discount)
 SELECT 20000,2500,1000,1500,0 WHERE NOT EXISTS(SELECT FROM :"schema".fleet_rates);
ALTER TABLE :"schema".company_registrations ADD COLUMN IF NOT EXISTS fleet_plan jsonb;
CREATE TABLE IF NOT EXISTS :"schema".fleet_terms(
 company_id bigint PRIMARY KEY REFERENCES :"schema".companies(id),
 contract_id bigint UNIQUE NOT NULL REFERENCES :"schema".company_contracts(id),
 plan jsonb NOT NULL,code text UNIQUE NOT NULL DEFAULT upper(left(replace(gen_random_uuid()::text,'-',''),12)),
 referred_by bigint REFERENCES :"schema".fleet_terms(company_id),CHECK(referred_by<>company_id));

-- Activation and service may occur on the same day. Preserve uniqueness for every recurring invoice.
DROP INDEX IF EXISTS :"schema".subscription_invoice_period;
CREATE UNIQUE INDEX subscription_invoice_period ON :"schema".subscription_documents(company_id,period_start)
 WHERE kind='invoice' AND state<>'void' AND installment_number IS DISTINCT FROM 0;
CREATE UNIQUE INDEX IF NOT EXISTS fleet_activation_once ON :"schema".subscription_documents(contract_id)
 WHERE kind='invoice' AND state<>'void' AND installment_number=0;
CREATE TABLE IF NOT EXISTS :"schema".fleet_starts(
 contract_id bigint PRIMARY KEY REFERENCES :"schema".fleet_terms(contract_id), started date NOT NULL,
 actor bigint NOT NULL REFERENCES :"schema".users(id),confirmed_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE :"schema".fleet_starts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS server_service_access ON :"schema".fleet_starts;
CREATE POLICY server_service_access ON :"schema".fleet_starts TO :"admin_role" USING(true) WITH CHECK(true);
REVOKE ALL ON :"schema".fleet_starts FROM PUBLIC,:"user_role";
GRANT SELECT,INSERT ON :"schema".fleet_starts TO :"admin_role";
CREATE TABLE IF NOT EXISTS :"schema".fleet_notices(
 contract_id bigint PRIMARY KEY REFERENCES :"schema".fleet_terms(contract_id),received date NOT NULL,
 end_date date NOT NULL,reference text NOT NULL,actor bigint NOT NULL REFERENCES :"schema".users(id),
 entered_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS :"schema".fleet_rewards(
 friend bigint PRIMARY KEY REFERENCES :"schema".fleet_terms(company_id),
 beneficiary bigint NOT NULL REFERENCES :"schema".fleet_terms(company_id),period_start date NOT NULL,
 request_id uuid NOT NULL UNIQUE, UNIQUE(beneficiary,period_start));
GRANT USAGE,SELECT ON SEQUENCE :"schema".fleet_rates_id_seq TO :"admin_role";
CREATE OR REPLACE FUNCTION :"schema".security_fleet_notice(p_id bigint,p_received date,p_reference text,p_actor bigint)
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path=:"schema",pg_catalog AS $$
DECLARE k company_contracts;last_date date;month_count int:=12;
BEGIN
 SELECT * INTO k FROM company_contracts WHERE id=p_id AND signed_at IS NOT NULL AND contract_status='active' FOR UPDATE;
 SELECT started INTO k.contract_start_date FROM fleet_starts WHERE contract_id=k.id;
 IF NOT FOUND OR p_received IS NULL OR p_received<k.contract_start_date OR p_received>(now() AT TIME ZONE 'Europe/Brussels')::date OR length(trim(p_reference)) NOT BETWEEN 3 AND 100 THEN RAISE EXCEPTION 'Invalid notice';END IF;
 last_date=(k.contract_start_date+interval '12 months')::date;
 WHILE p_received>(last_date-interval '3 months')::date LOOP
  month_count=month_count+12;
  last_date=(k.contract_start_date+make_interval(months=>month_count))::date;
 END LOOP;
 IF EXISTS(SELECT FROM subscription_documents WHERE contract_id=p_id AND period_start>=last_date AND state<>'void') THEN RAISE EXCEPTION 'Billing adjustment required';END IF;
 INSERT INTO fleet_notices(contract_id,received,end_date,reference,actor) VALUES(p_id,p_received,last_date,trim(p_reference),p_actor);
 RETURN jsonb_build_object('end_date',last_date);
END $$;
REVOKE ALL ON FUNCTION :"schema".security_fleet_notice(bigint,date,text,bigint) FROM PUBLIC,:"user_role";
GRANT EXECUTE ON FUNCTION :"schema".security_fleet_notice(bigint,date,text,bigint) TO :"admin_role";

ALTER TABLE :"schema".fleet_rates ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS server_service_access ON :"schema".fleet_rates;
CREATE POLICY server_service_access ON :"schema".fleet_rates TO :"admin_role" USING(true) WITH CHECK(true);
REVOKE ALL ON :"schema".fleet_rates FROM PUBLIC,:"user_role";
GRANT SELECT,INSERT ON :"schema".fleet_rates TO :"admin_role";

ALTER TABLE :"schema".fleet_terms ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS server_service_access ON :"schema".fleet_terms;
CREATE POLICY server_service_access ON :"schema".fleet_terms TO :"admin_role" USING(true) WITH CHECK(true);
REVOKE ALL ON :"schema".fleet_terms FROM PUBLIC,:"user_role";
GRANT SELECT,INSERT ON :"schema".fleet_terms TO :"admin_role";

ALTER TABLE :"schema".fleet_notices ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS server_service_access ON :"schema".fleet_notices;
CREATE POLICY server_service_access ON :"schema".fleet_notices TO :"admin_role" USING(true) WITH CHECK(true);
REVOKE ALL ON :"schema".fleet_notices FROM PUBLIC,:"user_role";
GRANT SELECT,INSERT ON :"schema".fleet_notices TO :"admin_role";

ALTER TABLE :"schema".fleet_rewards ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS server_service_access ON :"schema".fleet_rewards;
CREATE POLICY server_service_access ON :"schema".fleet_rewards TO :"admin_role" USING(true) WITH CHECK(true);
REVOKE ALL ON :"schema".fleet_rewards FROM PUBLIC,:"user_role";
GRANT SELECT,INSERT ON :"schema".fleet_rewards TO :"admin_role";
CREATE OR REPLACE FUNCTION :"schema".security_submit_company_subscription(p_request uuid,p_fingerprint text,p_data jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path=:"schema",pg_catalog AS $$
DECLARE result jsonb;rate fleet_rates;plan jsonb;ref bigint;
BEGIN
 IF p_data->>'subscription_offer' IS DISTINCT FROM 'annual-50-v1' OR p_data->>'subscription_acknowledged' IS DISTINCT FROM 'true' THEN RAISE EXCEPTION 'Subscription offer acknowledgement required' USING ERRCODE='22023';END IF;
 result=security_submit_company_registration(p_request,p_fingerprint,p_data);
 IF EXISTS(SELECT FROM company_registrations WHERE request_id=p_request AND offer_acknowledged_at IS NOT NULL) THEN RETURN result;END IF;
 IF p_data->>'plan_id' IS NULL THEN RAISE EXCEPTION 'Offer required' USING ERRCODE='22023'; ELSE
  SELECT * INTO rate FROM fleet_rates ORDER BY id DESC LIMIT 1;
  IF rate.until IS NULL OR rate.until<(now() AT TIME ZONE 'Europe/Brussels')::date THEN rate.discount=0;END IF;
  IF rate.id IS DISTINCT FROM (p_data->>'plan_id')::int OR rate.activation-rate.discount IS DISTINCT FROM (p_data->>'activation_quote')::int THEN RAISE EXCEPTION 'Offer changed' USING ERRCODE='40001';END IF;
  IF coalesce(p_data->>'referral','')<>'' THEN
   SELECT f.company_id INTO ref FROM fleet_terms f JOIN company_contracts k ON f.contract_id=k.id JOIN companies c ON f.company_id=c.id
   WHERE f.code=p_data->>'referral' AND k.signed_at IS NOT NULL AND k.contract_status='active' AND c.archived_at IS NULL
   AND c.kbo_number IS DISTINCT FROM p_data->'company'->>'kbo_number' AND NOT EXISTS(SELECT FROM fleet_notices n WHERE n.contract_id=f.contract_id AND n.end_date<=current_date);
   IF ref IS NULL THEN RAISE EXCEPTION 'Invalid referral' USING ERRCODE='22023';END IF;
  END IF;
  plan=jsonb_build_object('id',rate.id,'monthly',rate.monthly,'activation',rate.activation,'discount',rate.discount,'driver',rate.driver,'vehicle',rate.vehicle,'ref',ref);
 END IF;
 UPDATE company_registrations SET fleet_plan=plan,subscription_offer=CASE WHEN plan IS NULL THEN 'annual-50-v1' ELSE 'fleet-v2' END,offer_acknowledged_at=coalesce(offer_acknowledged_at,clock_timestamp()) WHERE request_id=p_request;
 RETURN result;
END $$;
CREATE OR REPLACE FUNCTION :"schema".security_review_company_subscription(p_request uuid,p_action text,p_notes text,p_reviewer bigint,p_html text,p_start date,p_end date)
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path=:"schema",pg_catalog AS $$
DECLARE r company_registrations;result jsonb;contract company_contracts;gross bigint:=5000;net bigint:=4132;v2 boolean;
BEGIN
 SELECT * INTO r FROM company_registrations WHERE request_id=p_request FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Request missing' USING ERRCODE='P0002';END IF;
 IF r.subscription_offer IN ('annual-50-v1','fleet-v2') AND p_action='approve' AND r.status='pending' THEN
  IF NOT EXISTS(SELECT FROM companies c WHERE c.id=r.company_id AND c.name IS NOT DISTINCT FROM r.company_name AND c.vat_number IS NOT DISTINCT FROM r.vat_number AND c.kbo_number IS NOT DISTINCT FROM r.kbo_number AND c.address IS NOT DISTINCT FROM r.company_address) THEN RAISE EXCEPTION 'Registration legal identity changed; review again' USING ERRCODE='40001';END IF;
  IF p_start IS DISTINCT FROM (clock_timestamp() AT TIME ZONE 'Europe/Brussels')::date OR p_end IS DISTINCT FROM (p_start+interval '12 months')::date OR coalesce(length(p_html),0)<100 OR r.offer_acknowledged_at IS NULL THEN RAISE EXCEPTION 'Contract terms required' USING ERRCODE='22023';END IF;
 END IF;
 result=security_review_company_registration(p_request,p_action,p_notes,p_reviewer);
 IF r.subscription_offer IN ('annual-50-v1','fleet-v2') AND p_action='approve' THEN
  SELECT * INTO contract FROM company_contracts WHERE registration_request_id=p_request;
  IF NOT FOUND THEN
   v2=r.fleet_plan IS NOT NULL;
   IF v2 THEN net=(r.fleet_plan->>'monthly')::bigint;gross=round(net*1.21);END IF;
   INSERT INTO company_contracts(company_id,registration_request_id,contract_number,contract_type,contract_start_date,contract_end_date,contract_duration_months,monthly_fee,annual_fee,contract_status,contract_html_template,contract_language,auto_renew,renewal_notice_days,billing_model,monthly_gross_cents,vat_bps)
   VALUES(r.company_id,p_request,'JD-'||p_request::text,'annual_subscription',p_start,p_end,12,gross/100.0,gross*12/100.0,'pending_signature',p_html,CASE WHEN r.language='nl' THEN 'nl' ELSE 'fr' END,v2,CASE WHEN v2 THEN 90 ELSE 0 END,'gross_monthly_v1',gross,2100) RETURNING * INTO contract;
   IF v2 THEN
    INSERT INTO fleet_terms(company_id,contract_id,plan,referred_by) VALUES(r.company_id,contract.id,r.fleet_plan,(r.fleet_plan->>'ref')::bigint);
   END IF;
   INSERT INTO subscription_billing_profiles(company_id,enabled,contract_id,monthly_gross_cents,net_cents,vat_bps,tax_category,billing_day,next_invoice_date,due_days,reminder_days,billing_email,language,updated_by)
   VALUES(r.company_id,false,contract.id,gross,net,2100,'S',extract(day FROM p_start)::integer,p_start,14,7,r.company_email,CASE WHEN r.language IN('ar','nl') THEN r.language ELSE 'fr' END,p_reviewer);
   INSERT INTO subscription_billing_events(company_id,actor_id,action,metadata) VALUES(r.company_id,p_reviewer,'contract_awaiting_signature',jsonb_build_object('contract_id',contract.id,'monthly_gross_cents',gross,'vat_bps',2100,'installments',12));
  END IF;
  result=result||jsonb_build_object('contract_id',contract.id);
 END IF;
 RETURN result;
END $$;

-- Shared activation for newly signed contracts and explicitly linked historical signed contracts.
CREATE OR REPLACE FUNCTION :"schema".security_prepare_subscription_invoice(p_company bigint,p_actor bigint,p_request uuid)
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path = :"schema",pg_catalog AS $$
DECLARE c companies;issuer_company companies;settings subscription_billing_settings;profile subscription_billing_profiles;doc subscription_documents;next_date date;last_day integer;today date:=(clock_timestamp() AT TIME ZONE 'Europe/Brussels')::date;new_id bigint;tax bigint;k company_contracts;net bigint;plan jsonb;stop_date date;anchor date;activating boolean:=false;drivers_n bigint;vehicles_n bigint;setup bigint;friend_id bigint;details text:='JOUW DRIVER monthly platform subscription';
BEGIN
 IF p_request IS NULL OR (p_actor IS NOT NULL AND NOT EXISTS(SELECT FROM users WHERE id=p_actor)) THEN RAISE EXCEPTION 'Invalid invoice request' USING ERRCODE='22023';END IF;
 SELECT * INTO c FROM companies WHERE id=p_company FOR UPDATE;
 IF NOT FOUND OR c.archived_at IS NOT NULL THEN RAISE EXCEPTION 'Company unavailable' USING ERRCODE='P0002';END IF;
 SELECT * INTO doc FROM subscription_documents WHERE request_id=p_request;
 IF FOUND THEN
  IF doc.company_id<>c.id OR doc.kind<>'invoice' THEN RAISE EXCEPTION 'Invoice request conflict' USING ERRCODE='40001';END IF;
  RETURN to_jsonb(doc);
 END IF;
 IF EXISTS(SELECT FROM fleet_rewards WHERE request_id=p_request AND beneficiary=c.id) THEN RETURN jsonb_build_object('free_month',true);END IF;
 IF c.subscription_status IS DISTINCT FROM 'active' THEN RAISE EXCEPTION 'Subscription not approved for billing' USING ERRCODE='23514';END IF;
 SELECT * INTO profile FROM subscription_billing_profiles WHERE company_id=c.id FOR UPDATE;
 IF NOT FOUND OR NOT profile.enabled THEN RAISE EXCEPTION 'Billing profile not enabled' USING ERRCODE='23514';END IF;
 IF profile.contract_id IS NOT NULL THEN
  SELECT * INTO k FROM company_contracts WHERE id=profile.contract_id AND company_id=c.id FOR UPDATE;
  SELECT f.plan,n.end_date INTO plan,stop_date FROM fleet_terms f LEFT JOIN fleet_notices n ON n.contract_id=f.contract_id WHERE f.contract_id=k.id AND f.company_id=c.id;
  anchor=k.contract_start_date;
  IF plan IS NOT NULL THEN
   SELECT started INTO anchor FROM fleet_starts WHERE contract_id=k.id;
   activating=anchor IS NULL;
   IF activating THEN anchor=k.contract_start_date;END IF;
  END IF;
  IF plan IS NOT NULL AND profile.next_invoice_date>=stop_date THEN
   UPDATE subscription_billing_profiles SET enabled=false WHERE company_id=c.id;
   RETURN jsonb_build_object('ended',true);
  END IF;
  IF k.id IS NULL OR k.signed_at IS NULL OR k.contract_status IS DISTINCT FROM 'active' OR (plan IS NULL AND profile.installment_index>=k.contract_duration_months) OR profile.next_invoice_date IS DISTINCT FROM (anchor+make_interval(months=>profile.installment_index))::date THEN RAISE EXCEPTION 'Signed active contract and due installment required' USING ERRCODE='23514';END IF;
 END IF;
 IF profile.next_invoice_date>today THEN RAISE EXCEPTION 'Billing period is not due' USING ERRCODE='23514';END IF;
 SELECT * INTO settings FROM subscription_billing_settings WHERE id=1;
 SELECT * INTO issuer_company FROM companies WHERE id=settings.issuer_company_id AND archived_at IS NULL;
 IF NOT FOUND OR coalesce(trim(issuer_company.name),'')='' OR coalesce(trim(issuer_company.address),'')='' OR coalesce(trim(issuer_company.vat_number),'')='' OR coalesce(trim(issuer_company.kbo_number),'')=''
 OR coalesce(trim(c.name),'')='' OR coalesce(trim(c.address),'')='' OR coalesce(trim(c.vat_number),'')='' OR coalesce(trim(c.kbo_number),'')='' THEN RAISE EXCEPTION 'Complete issuer and recipient legal identity before preparing invoices' USING ERRCODE='23514';END IF;
 IF profile.billing_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' THEN RAISE EXCEPTION 'Valid billing email required' USING ERRCODE='22023';END IF;
 SELECT * INTO doc FROM subscription_documents WHERE company_id=c.id AND kind='invoice' AND (CASE WHEN activating THEN contract_id=k.id AND installment_number=0
   ELSE period_start=profile.next_invoice_date AND installment_number IS DISTINCT FROM 0 END) AND state<>'void';
 IF FOUND THEN RETURN to_jsonb(doc);END IF;
 next_date=(date_trunc('month',profile.next_invoice_date)+interval '1 month')::date;
 last_day=extract(day FROM next_date+interval '1 month'-interval '1 day');
 next_date=next_date+(least(profile.billing_day,last_day)-1);
 IF profile.contract_id IS NOT NULL THEN
  next_date=(anchor+make_interval(months=>profile.installment_index+1))::date;
  IF plan IS NULL AND next_date>k.contract_end_date THEN RAISE EXCEPTION 'Contract period exceeded' USING ERRCODE='23514';END IF;
  net=round(profile.monthly_gross_cents::numeric*10000/(10000+profile.vat_bps))::bigint;
  tax=profile.monthly_gross_cents-net;
  IF activating THEN
   net=(plan->>'activation')::int-(plan->>'discount')::int;
   IF net=0 THEN
    UPDATE subscription_billing_profiles SET enabled=false WHERE company_id=c.id;
    RETURN jsonb_build_object('waived_activation',true);
   END IF;
   next_date=profile.next_invoice_date+1;
   tax=round(net::numeric*profile.vat_bps/10000);
   details='Activation unique - dossier communal / Eenmalige activering - gemeentedossier';
  ELSIF plan IS NOT NULL THEN
   SELECT greatest(count(*)-1,0) INTO drivers_n FROM drivers WHERE company_id=c.id AND archived_at IS NULL AND status='active';
   SELECT greatest(count(*)-1,0) INTO vehicles_n FROM vehicles WHERE company_id=c.id AND archived_at IS NULL AND status='active';
   setup=0;
   IF profile.installment_index>0 THEN
    SELECT f.company_id INTO friend_id FROM fleet_terms f JOIN subscription_documents d ON d.contract_id=f.contract_id
    WHERE f.referred_by=c.id AND d.period_start=(SELECT started FROM fleet_starts WHERE contract_id=f.contract_id) AND d.kind='invoice' AND d.installment_number=1 AND d.state='issued' AND d.is_test=c.is_test
     AND NOT EXISTS(SELECT FROM fleet_rewards r WHERE r.friend=f.company_id)
     AND NOT EXISTS(SELECT FROM subscription_documents cr WHERE cr.original_id=d.id AND cr.state<>'void')
     AND (SELECT sum(p.amount_cents) FROM subscription_payments p WHERE p.invoice_id=d.id)>=d.gross_cents
    ORDER BY d.id LIMIT 1;
    IF friend_id IS NOT NULL THEN
     INSERT INTO fleet_rewards(friend,beneficiary,period_start,request_id) VALUES(friend_id,c.id,profile.next_invoice_date,p_request);
    END IF;
   END IF;
   net=CASE WHEN friend_id IS NULL THEN profile.net_cents ELSE 0 END+setup+drivers_n*(plan->>'driver')::bigint+vehicles_n*(plan->>'vehicle')::bigint;
   tax=round(net::numeric*profile.vat_bps/10000);
   details=format('JOUW DRIVER | EUR HTVA/excl. btw | Base/basis %s | Activation/activering %s | Chauffeurs +%s x %s | Vehicules/voertuigen +%s x %s',
    CASE WHEN friend_id IS NULL THEN (profile.net_cents/100.0)::numeric(12,2)::text ELSE '0 (parrainage/verwijzing)' END,
    (setup/100.0)::numeric(12,2),drivers_n,((plan->>'driver')::numeric/100)::numeric(12,2),vehicles_n,((plan->>'vehicle')::numeric/100)::numeric(12,2));
   IF net=0 THEN
    UPDATE subscription_billing_profiles SET next_invoice_date=next_date,installment_index=installment_index+1,enabled=stop_date IS NULL OR next_date<stop_date,updated_at=clock_timestamp() WHERE company_id=c.id;
    INSERT INTO subscription_billing_events(company_id,actor_id,action,metadata) VALUES(c.id,p_actor,'referral_free_month',jsonb_build_object('period',profile.next_invoice_date));
    RETURN jsonb_build_object('free_month',true);
   END IF;
  END IF;
 ELSE net=profile.net_cents;tax=round(net::numeric*profile.vat_bps/10000)::bigint;END IF;
 new_id=nextval('subscription_documents_id_seq');
 INSERT INTO subscription_documents(id,request_id,company_id,document_number,kind,is_test,period_start,period_end,prepared_date,net_cents,vat_cents,gross_cents,vat_bps,tax_category,tax_reason,issuer,recipient,description,due_days,reminder_days,created_by,contract_id,contract_number,installment_number,contract_snapshot)
 VALUES(new_id,p_request,c.id,CASE WHEN c.is_test THEN 'DEMO-' ELSE '' END||settings.invoice_prefix||'-'||extract(year FROM today)::text||'-'||lpad(new_id::text,greatest(8,length(new_id::text)),'0'),'invoice',c.is_test,profile.next_invoice_date,next_date-1,today,net,tax,net+tax,profile.vat_bps,profile.tax_category,profile.tax_reason,
 jsonb_build_object('id',issuer_company.id,'name',issuer_company.name,'address',issuer_company.address,'vat_number',issuer_company.vat_number,'kbo_number',issuer_company.kbo_number,'email',issuer_company.email),
 jsonb_build_object('name',c.name,'address',c.address,'vat_number',c.vat_number,'kbo_number',c.kbo_number,'email',profile.billing_email,'language',profile.language),
 details,profile.due_days,profile.reminder_days,p_actor,k.id,k.contract_number,CASE WHEN activating THEN 0 WHEN k.id IS NOT NULL THEN profile.installment_index%12+1 END,CASE WHEN k.id IS NOT NULL THEN jsonb_build_object('contract_number',k.contract_number,'start_date',anchor,'end_date',CASE WHEN activating THEN NULL WHEN plan IS NULL THEN k.contract_end_date ELSE (anchor+make_interval(months=>12*(1+profile.installment_index/12)))::date END,'monthly_gross_cents',profile.monthly_gross_cents,'vat_bps',profile.vat_bps,'installments',k.contract_duration_months) END) RETURNING * INTO doc;
 IF activating THEN
  UPDATE subscription_billing_profiles SET enabled=false,updated_at=clock_timestamp() WHERE company_id=c.id;
 ELSE
 UPDATE subscription_billing_profiles SET next_invoice_date=next_date,installment_index=installment_index+CASE WHEN contract_id IS NOT NULL THEN 1 ELSE 0 END,enabled=CASE WHEN plan IS NOT NULL THEN stop_date IS NULL OR next_date<stop_date WHEN contract_id IS NOT NULL AND installment_index+1>=k.contract_duration_months THEN false ELSE enabled END,updated_at=clock_timestamp() WHERE company_id=c.id;
 END IF;
 INSERT INTO subscription_billing_events(company_id,document_id,actor_id,action) VALUES(c.id,doc.id,p_actor,'prepared');
 RETURN to_jsonb(doc);
END $$;

CREATE OR REPLACE FUNCTION :"schema".security_guard_contract_profile()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=:"schema",pg_catalog AS $$
BEGIN
 IF OLD.contract_id IS NOT NULL AND (NEW.contract_id IS DISTINCT FROM OLD.contract_id OR NEW.monthly_gross_cents IS DISTINCT FROM OLD.monthly_gross_cents OR NEW.net_cents IS DISTINCT FROM OLD.net_cents OR NEW.vat_bps IS DISTINCT FROM OLD.vat_bps OR NEW.billing_day IS DISTINCT FROM OLD.billing_day OR NEW.tax_category IS DISTINCT FROM OLD.tax_category OR NEW.tax_reason IS DISTINCT FROM OLD.tax_reason OR NEW.next_invoice_date IS DISTINCT FROM OLD.next_invoice_date AND NEW.installment_index<>OLD.installment_index+1
 AND NOT (OLD.installment_index=0 AND NEW.installment_index=0 AND NOT OLD.enabled AND NEW.enabled
  AND EXISTS(SELECT FROM fleet_starts WHERE contract_id=OLD.contract_id AND started=NEW.next_invoice_date))) THEN RAISE EXCEPTION 'Contract controls billing terms and periods' USING ERRCODE='23514';END IF;
 RETURN NEW;
END $$;

-- Only an administrator can confirm an actual start. A receipt alone does not start the service.
CREATE OR REPLACE FUNCTION :"schema".security_fleet_start(p_id bigint,p_actor bigint)
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path=:"schema",pg_catalog AS $$
DECLARE f fleet_terms;d subscription_documents;start_day date:=(clock_timestamp() AT TIME ZONE 'Europe/Brussels')::date;first_doc jsonb;
BEGIN
 SELECT * INTO f FROM fleet_terms WHERE contract_id=p_id;
 IF NOT FOUND THEN RAISE EXCEPTION 'Missing fleet contract';END IF;
 PERFORM 1 FROM companies WHERE id=f.company_id AND archived_at IS NULL AND subscription_status='active' FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Inactive company';END IF;
 PERFORM 1 FROM company_contracts WHERE id=p_id AND company_id=f.company_id AND signed_at IS NOT NULL AND contract_status='active' FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Signature required';END IF;
 IF EXISTS(SELECT FROM fleet_starts WHERE contract_id=p_id) THEN
  RETURN (SELECT jsonb_build_object('started',started) FROM fleet_starts WHERE contract_id=p_id);
 END IF;
 IF (f.plan->>'activation')::int>(f.plan->>'discount')::int THEN
  SELECT * INTO d FROM subscription_documents WHERE contract_id=p_id AND company_id=f.company_id AND kind='invoice' AND installment_number=0 AND state='issued' FOR UPDATE;
  IF NOT FOUND OR coalesce((SELECT sum(amount_cents) FROM subscription_payments WHERE invoice_id=d.id),0)<d.gross_cents
   OR EXISTS(SELECT FROM subscription_documents WHERE original_id=d.id AND state<>'void') THEN RAISE EXCEPTION 'Activation not paid';END IF;
 END IF;
 INSERT INTO fleet_starts(contract_id,started,actor) VALUES(p_id,start_day,p_actor);
 UPDATE subscription_billing_profiles SET next_invoice_date=start_day,enabled=true,updated_at=clock_timestamp() WHERE contract_id=p_id AND company_id=f.company_id AND installment_index=0;
 IF NOT FOUND THEN RAISE EXCEPTION 'Review billing';END IF;
 first_doc=security_prepare_subscription_invoice(f.company_id,p_actor,gen_random_uuid());
 IF to_regclass('invoice_service_activation') IS NOT NULL THEN
  UPDATE invoice_service_activation SET paid_at=clock_timestamp() WHERE contract_id=p_id AND paid_at IS NULL;
 END IF;
 RETURN jsonb_build_object('started',start_day,'invoice',first_doc->'id');
END $$;
REVOKE ALL ON FUNCTION :"schema".security_fleet_start(bigint,bigint) FROM PUBLIC,:"user_role";
GRANT EXECUTE ON FUNCTION :"schema".security_fleet_start(bigint,bigint) TO :"admin_role";
NOTIFY pgrst, 'reload schema';
COMMIT;
