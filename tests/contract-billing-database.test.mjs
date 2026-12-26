import {randomUUID} from 'node:crypto';import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const {PGlite}=await import(process.env.PGLITE_MODULE_PATH||'@electric-sql/pglite');
const sql=file=>fs.readFileSync(new URL('../'+file,import.meta.url),'utf8').replaceAll(':"schema"','public').replaceAll(':"user_role"','browser').replaceAll(':"admin_role"','service');
async function setup(withFleet=true){const db=new PGlite();await db.waitReady;await db.exec('CREATE ROLE browser;CREATE ROLE service;'+sql('schema/reconstructed-staging.sql'));await db.exec(sql('migrations/20261009_security.sql'));await db.exec('ALTER TABLE users ADD COLUMN IF NOT EXISTS is_active boolean NOT NULL DEFAULT true;');await db.exec(sql('migrations/20261018_company_lifecycle.sql'));await db.exec(sql('migrations/20261018_subscription_billing.sql'));await db.exec(sql('migrations/20261013_mail_delivery.sql'));await db.exec(sql('migrations/20261018_subscription_mail.sql'));await db.exec(sql('migrations/20261018_company_staff.sql'));await db.exec(sql('migrations/20261017_company_registration.sql'));await db.exec(sql('migrations/20261018_operations_centre.sql'));await db.exec(`INSERT INTO users(id,email) VALUES(999,'admin@example.invalid');INSERT INTO companies(id,name,address,email,vat_number,kbo_number,subscription_status) VALUES(1,'Synthetic Customer','Synthetic address','billing@example.invalid','BE0123456789','0123456789','active'),(2,'Synthetic Issuer','Synthetic street','issuer@example.invalid','BE0987654321','0987654321','active');UPDATE subscription_billing_settings SET issuer_company_id=2;INSERT INTO subscription_billing_profiles(company_id,enabled,net_cents,vat_bps,tax_category,billing_day,next_invoice_date,due_days,reminder_days,billing_email,language,updated_by) VALUES(1,true,5000,2100,'S',31,'2026-01-31',14,7,'billing@example.invalid','fr',999);`);await db.exec(sql('migrations/20261010_driver_lifecycle.sql'));await db.exec(sql('migrations/20261018_web_change_approvals.sql'));await db.exec(sql('migrations/20261018_web_billing.sql'));await db.exec(sql('migrations/20261018_contract_billing.sql'));await db.exec(sql('migrations/20261024_contract_email_signing.sql'));await db.exec(sql('migrations/20261026_signature_billing_conflict.sql'));if(withFleet)await db.exec(sql('migrations/20261226_fleet_offer.sql'));return db;}
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Brussels'}).format(new Date());
async function annual(db,start=today()){
 await db.exec("INSERT INTO users(id,email,is_active) VALUES(1000,'owner@example.invalid',true),(1001,'accountant@example.invalid',true),(1002,'fleet@example.invalid',true);INSERT INTO companies(id,name,address,email,vat_number,kbo_number,subscription_status) VALUES(3,'Annual Customer','Synthetic address','customer@example.invalid','BE0333333333','0333333333','active');INSERT INTO company_users(company_id,user_id,role,is_active) VALUES(3,1000,'owner',true),(3,1001,'accountant',true),(3,1002,'fleet_manager',true)");
 return (await db.query("INSERT INTO company_contracts(company_id,contract_number,contract_start_date,contract_end_date,contract_duration_months,monthly_fee,annual_fee,contract_status,contract_html_template,contract_language,auto_renew,billing_model,monthly_gross_cents,vat_bps) VALUES(3,'SYN-ANNUAL',$1::date,($1::date+interval '12 months')::date,12,50,600,'pending_signature','Synthetic reviewed contract','fr',false,'gross_monthly_v1',5000,2100) RETURNING *",[start])).rows[0];
}
const sign=(db,k,actor=1000,key=randomUUID(),name='Synthetic Owner')=>db.query("SELECT security_sign_company_contract(3,$1,$2,$3,$4,'Director','127.0.0.1','Synthetic browser',$5) data",[k.id,actor,key,name,k.updated_at]).then(r=>r.rows[0].data);
test('legacy registration submitted before migration retains its offer on approval after migration',async()=>{const db=await setup(false);try{
 for(const table of ['companies','users','vehicles','drivers'])await db.query("SELECT setval(pg_get_serial_sequence($1,'id'),coalesce((SELECT max(id) FROM "+table+"),1))",[table]);
 const key=randomUUID();const payload={subscription_offer:'annual-50-v1',subscription_acknowledged:true,company:{name:'New Customer',email:'new@example.invalid',phone:'+32470000999',address:'Synthetic address',vat_number:'BE0444444444',kbo_number:'0444444444',chiron_test_client_secret:'enc:v1:'+randomUUID(),chiron_prod_client_secret:''},vehicle:{brand:'Demo',model:'Car',plate_number:'NEW-001',vin:'WVWZZZ1JZXW000001'},driver:{full_name:'Demo Driver',phone:'+32470000888',driver_license:'DEMO',bestuurderspas_number:'DEMO',preferred_language:'fr'},manager_hash:'$2'+randomUUID(),driver_hash:'$2'+randomUUID(),user_role:'browser'};
 await assert.rejects(db.query('SELECT security_submit_company_subscription($1,$2,$3)',[key,'a'.repeat(64),{...payload,subscription_acknowledged:false}]),/acknowledgement/);
 await db.query('SELECT security_submit_company_subscription($1,$2,$3)',[key,'a'.repeat(64),payload]);
 await db.exec(sql('migrations/20261226_fleet_offer.sql'));
 // Retrying the identical request is safe, but new submissions cannot omit the offer.
 await db.query('SELECT security_submit_company_subscription($1,$2,$3)',[key,'a'.repeat(64),payload]);
 assert.equal((await db.query('SELECT count(*)::int n FROM company_contracts')).rows[0].n,0);
 const approve=()=>db.query("SELECT security_review_company_subscription($1,'approve','Checked',999,$2,$3::date,($3::date+interval '12 months')::date) data",[key,'Synthetic HTML contract '.repeat(10),today()]);
 const k=(await approve()).rows[0].data;assert.equal((await approve()).rows[0].data.contract_id,k.contract_id);
 const contract=(await db.query('SELECT * FROM company_contracts WHERE id=$1',[k.contract_id])).rows[0];assert.equal(Number(contract.monthly_fee),50);assert.equal(Number(contract.annual_fee),600);assert.equal(contract.vat_bps,2100);assert.equal(contract.auto_renew,false);assert.equal(contract.contract_status,'pending_signature');
 const profile=(await db.query('SELECT * FROM subscription_billing_profiles WHERE contract_id=$1',[contract.id])).rows[0];assert.equal(profile.enabled,false);assert.equal(Number(profile.net_cents),4132);assert.equal((await db.query('SELECT count(*)::int n FROM subscription_documents')).rows[0].n,0);
 await db.exec(sql('migrations/20261018_contract_billing.sql'));assert.equal((await db.query('SELECT count(*)::int n FROM company_contracts')).rows[0].n,1);
 await db.exec('SET ROLE browser');await assert.rejects(db.query('SELECT security_submit_company_subscription($1,$2,$3)',[randomUUID(),'b'.repeat(64),payload]),/permission denied/);
 }finally{await db.close();}});
test('signing requires an active owner, current revision and approved company; retry creates one signature and first preparatory invoice',async()=>{const db=await setup();try{
 const k=await annual(db),key=randomUUID();for(const actor of [1001,1002,999])await assert.rejects(sign(db,k,actor),/owner required/);
 await assert.rejects(sign(db,{...k,updated_at:'2000-01-01T00:00:00Z'}),/changed/);
 const result=await sign(db,k,1000,key);assert.equal(result.signed,true);await sign(db,k,1000,key);await assert.rejects(sign(db,k,1000,key,'Changed name'),/conflict/);
 assert.equal((await db.query('SELECT count(*)::int n FROM contract_signatures')).rows[0].n,1);const d=(await db.query('SELECT * FROM subscription_documents WHERE company_id=3')).rows[0];assert.equal(Number(d.gross_cents),5000);assert.equal(Number(d.net_cents),4132);assert.equal(Number(d.vat_cents),868);assert.equal(d.contract_id,k.id);assert.equal(d.installment_number,1);assert.equal(d.state,'prepared');assert.equal((await db.query('SELECT count(*)::int n FROM subscription_mail_queue')).rows[0].n,0);
 await assert.rejects(db.query("UPDATE company_contracts SET monthly_fee=1 WHERE id=$1",[k.id]),/immutable/);await assert.rejects(db.exec('DELETE FROM contract_signatures'),/immutable/);
 await assert.rejects(db.query("SELECT security_issue_subscription_document($1,999,'No proof')",[d.id]),/Configure structured/);
 }finally{await db.close();}});
test('twelve anchored monthly installments total exactly 600 EUR and stop; month end clamping does not drift',async()=>{const db=await setup();try{
 const day=new Date(today()+'T00:00:00Z');day.setUTCDate(1);day.setUTCMonth(day.getUTCMonth()-12);let start=day.toISOString().slice(0,8)+new Date(Date.UTC(day.getUTCFullYear(),day.getUTCMonth()+1,0)).getUTCDate();if(start.slice(5)===today().slice(5)){day.setUTCMonth(day.getUTCMonth()+1);start=day.toISOString().slice(0,10);}
 const k=await annual(db,start);await sign(db,k);
 for(let i=1;i<12;i++)await db.query('SELECT security_prepare_subscription_invoice(3,999,$1)',[randomUUID()]);
 const docs=(await db.query('SELECT to_jsonb(subscription_documents) data FROM subscription_documents WHERE company_id=3 ORDER BY installment_number')).rows.map(r=>r.data);assert.equal(docs.length,12);assert.equal(docs.reduce((s,d)=>s+Number(d.gross_cents),0),60000);assert.deepEqual(docs.map(d=>d.installment_number),Array.from({length:12},(_,i)=>i+1));
 for(let i=1;i<12;i++){const prior=new Date(docs[i-1].period_end+'T00:00:00Z');prior.setUTCDate(prior.getUTCDate()+1);assert.equal(prior.toISOString().slice(0,10),docs[i].period_start);}
 const profile=(await db.query('SELECT * FROM subscription_billing_profiles WHERE company_id=3')).rows[0];assert.equal(profile.enabled,false);assert.equal(profile.installment_index,12);await assert.rejects(db.query('SELECT security_prepare_subscription_invoice(3,999,$1)',[randomUUID()]),/not enabled/);
 }finally{await db.close();}});
test('missing issuer leaves signature and a pending billing schedule, without issued documents or mail',async()=>{const db=await setup();try{const k=await annual(db);await db.exec('UPDATE subscription_billing_settings SET issuer_company_id=NULL');await sign(db,k);assert.equal((await db.query('SELECT count(*)::int n FROM contract_signatures')).rows[0].n,1);assert.equal((await db.query('SELECT count(*)::int n FROM subscription_documents')).rows[0].n,0);assert.equal((await db.query('SELECT enabled FROM subscription_billing_profiles WHERE company_id=3')).rows[0].enabled,true);}finally{await db.close();}});
test('manual schedule is preserved while owner consent is saved independently',async()=>{const db=await setup();try{const k=await annual(db);await db.exec("INSERT INTO subscription_billing_profiles(company_id,enabled,net_cents,vat_bps,tax_category,billing_day,next_invoice_date,due_days,reminder_days,billing_email,language,updated_by) VALUES(3,true,1000,2100,'S',1,'2026-01-01',14,7,'customer@example.invalid','fr',999)");const before=(await db.query('SELECT to_jsonb(p) data FROM subscription_billing_profiles p WHERE company_id=3')).rows[0].data;await sign(db,k);assert.equal((await db.query('SELECT count(*)::int n FROM contract_signatures')).rows[0].n,1);assert.ok((await db.query('SELECT signed_at FROM company_contracts WHERE id=$1',[k.id])).rows[0].signed_at);assert.deepEqual((await db.query('SELECT to_jsonb(p) data FROM subscription_billing_profiles p WHERE company_id=3')).rows[0].data,before);await assert.rejects(db.query('SELECT security_activate_contract_billing(3,$1,999)',[k.id]),/Existing billing schedule/);assert.equal((await db.query('SELECT count(*)::int n FROM subscription_documents WHERE company_id=3')).rows[0].n,0);assert.equal(Number((await db.query('SELECT net_cents FROM subscription_billing_profiles WHERE company_id=3')).rows[0].net_cents),1000);}finally{await db.close();}});
test('contract controls profile price; suspended contracts cannot prepare and credit notes retain contract evidence',async()=>{const db=await setup();try{const k=await annual(db);await sign(db,k);const d=(await db.query('SELECT * FROM subscription_documents WHERE company_id=3')).rows[0];await assert.rejects(db.exec('UPDATE subscription_billing_profiles SET net_cents=1 WHERE company_id=3'),/Contract controls/);await db.exec("UPDATE subscription_billing_settings SET exchange_mode='external_structured',exchange_provider='Synthetic provider'");await db.query("SELECT security_issue_subscription_document($1,999,'SYN-ACCEPTANCE')",[d.id]);const credit=(await db.query("SELECT security_prepare_subscription_credit($1,999,$2,1000,'Synthetic correction') data",[d.id,randomUUID()])).rows[0].data;assert.equal(credit.contract_id,k.id);assert.equal(credit.contract_snapshot.contract_number,k.contract_number);await db.query("UPDATE company_contracts SET contract_status='suspended' WHERE id=$1",[k.id]);await assert.rejects(db.query('SELECT security_prepare_subscription_invoice(3,999,$1)',[randomUUID()]),/Signed active/);}finally{await db.close();}});
test('historical signed contracts are linked only by an explicit action, preserving their document and existing manual schedules',async()=>{const db=await setup();try{const k=await annual(db);await db.query("UPDATE company_contracts SET billing_model=NULL,monthly_gross_cents=NULL,vat_bps=NULL,contract_status='active',signed_at=clock_timestamp() WHERE id=$1",[k.id]);assert.equal((await db.query('SELECT count(*)::int n FROM subscription_billing_profiles WHERE company_id=3')).rows[0].n,0);await db.exec('UPDATE subscription_billing_settings SET default_vat_bps=2000');await db.query('SELECT security_activate_contract_billing(3,$1,999)',[k.id]);await db.query('SELECT security_activate_contract_billing(3,$1,999)',[k.id]);const p=(await db.query('SELECT * FROM subscription_billing_profiles WHERE company_id=3')).rows[0];assert.equal(p.vat_bps,2000);assert.equal(Number(p.monthly_gross_cents),5000);assert.equal((await db.query('SELECT contract_html_template FROM company_contracts WHERE id=$1',[k.id])).rows[0].contract_html_template,'Synthetic reviewed contract');assert.equal(Number((await db.query('SELECT net_cents FROM subscription_billing_profiles WHERE company_id=1')).rows[0].net_cents),5000);assert.equal((await db.query("SELECT count(*)::int n FROM subscription_billing_events WHERE action='contract_billing_linked' AND company_id=3")).rows[0].n,1);}finally{await db.close();}});
test('contract tax and price snapshots survive global tax changes, and old manual billing remains unchanged',async()=>{const db=await setup();try{const k=await annual(db);await sign(db,k);await db.exec('UPDATE subscription_billing_settings SET default_vat_bps=1800');const d=(await db.query('SELECT vat_bps,net_cents,vat_cents,gross_cents FROM subscription_documents WHERE company_id=3')).rows[0];assert.deepEqual([d.vat_bps,Number(d.net_cents),Number(d.vat_cents),Number(d.gross_cents)],[2100,4132,868,5000]);const old=(await db.query('SELECT security_prepare_subscription_invoice(1,999,$1) data',[randomUUID()])).rows[0].data;assert.equal(old.gross_cents,6050);assert.equal(old.contract_id,null);}finally{await db.close();}});

test('fleet plan locks prices, charges activation once and renews with a calendar notice deadline',async()=>{
 const db=await setup();
 try{
  const k=await annual(db);
  await db.query("UPDATE company_contracts SET auto_renew=true,monthly_fee=30.25,annual_fee=363,monthly_gross_cents=3025 WHERE id=$1",[k.id]);
  await db.query("INSERT INTO fleet_terms(company_id,contract_id,plan) VALUES(3,$1,$2)",[k.id,{activation:20000,monthly:2500,discount:0,driver:1000,vehicle:1500}]);
  const current=(await db.query("SELECT * FROM company_contracts WHERE id=$1",[k.id])).rows[0];
  await sign(db,current);
  const first=(await db.query("SELECT * FROM subscription_documents WHERE company_id=3")).rows;
  assert.equal(first.length,1);
  assert.equal(Number(first[0].net_cents),20000);
  assert.equal(Number(first[0].gross_cents),24200);
  assert.equal(first[0].installment_number,0);
  await assert.rejects(db.query('SELECT security_fleet_start($1,999)',[k.id]),/Activation not paid/);
  await db.exec("UPDATE subscription_billing_settings SET exchange_mode='external_structured',exchange_provider='Synthetic'");
  await db.query("SELECT security_issue_subscription_document($1,999,'SIM')",[first[0].id]);
  await db.query("SELECT security_record_subscription_payment($1,$2,999,24200,current_date,'SIM')",[randomUUID(),first[0].id]);
  for(let n=0;n<2;n++)await db.query("SELECT security_fleet_start($1,999)",[k.id]);
  assert.equal((await db.query("SELECT gross_cents::int n FROM subscription_documents WHERE company_id=3 AND installment_number=1")).rows[0].n,3025);
  const notice=await db.query("SELECT security_fleet_notice($1,$2,'Written customer notice',999) data",[k.id,today()]);
  assert.equal(notice.rows[0].data.end_date,new Date(current.contract_end_date).toISOString().slice(0,10));
  await db.exec("SET ROLE browser");
  await assert.rejects(db.query('SELECT * FROM fleet_rates'),/permission denied/);
 }finally{await db.close()}
});

test('renewal keeps the monthly rate and consumes a paid referral exactly once',async()=>{
 const db=await setup();
 try{
  const k=await annual(db,'2024-01-01');
  await db.query("UPDATE company_contracts SET auto_renew=true,contract_status='active',signed_at=now(),monthly_fee=30.25,annual_fee=363,monthly_gross_cents=3025 WHERE id=$1",[k.id]);
  await db.query("INSERT INTO fleet_terms(company_id,contract_id,plan) VALUES(3,$1,$2)",[k.id,{activation:20000,monthly:2500,discount:0,driver:1000,vehicle:1500}]);
  await db.query("INSERT INTO subscription_billing_profiles(company_id,contract_id,enabled,net_cents,monthly_gross_cents,vat_bps,tax_category,billing_day,next_invoice_date,due_days,reminder_days,billing_email,language,updated_by,installment_index) VALUES(3,$1,true,2500,3025,2100,'S',1,'2025-01-01',14,7,'customer@example.invalid','fr',999,12)",[k.id]);
  await db.query("INSERT INTO fleet_starts(contract_id,started,actor) VALUES($1,'2024-01-01',999)",[k.id]);
  const prepare=async(id=randomUUID())=>(await db.query("SELECT security_prepare_subscription_invoice(3,999,$1) data",[id])).rows[0].data;
  const renewed=await prepare();
  assert.equal(renewed.gross_cents,3025);
  assert.equal(renewed.installment_number,1);
  await db.exec(`INSERT INTO company_contracts(company_id,contract_number,contract_start_date,contract_end_date,contract_duration_months,monthly_fee,annual_fee,contract_status,contract_html_template,contract_language,auto_renew,billing_model,monthly_gross_cents,vat_bps) VALUES(1,'SYN-REFERRED','2024-12-01','2025-12-01',12,30.25,363,'active','Synthetic contract','fr',true,'gross_monthly_v1',3025,2100);
   INSERT INTO fleet_terms(company_id,contract_id,plan,referred_by) SELECT 1,id,'{}',3 FROM company_contracts WHERE contract_number='SYN-REFERRED';
   INSERT INTO fleet_starts(contract_id,started,actor) SELECT id,'2024-12-01',999 FROM company_contracts WHERE contract_number='SYN-REFERRED';
   INSERT INTO subscription_documents(request_id,company_id,document_number,kind,is_test,period_start,period_end,prepared_date,net_cents,vat_cents,gross_cents,vat_bps,tax_category,issuer,recipient,description,due_days,reminder_days,contract_id,installment_number,state,issued_date,due_date,exchange_reference)
   SELECT gen_random_uuid(),1,'REF-001','invoice',false,'2024-12-01','2024-12-31','2024-12-01',2500,525,3025,2100,'S','{}','{}','Activation',14,7,id,1,'issued','2024-12-01','2024-12-15','SIM' FROM company_contracts WHERE contract_number='SYN-REFERRED';
   INSERT INTO subscription_payments(request_id,company_id,invoice_id,amount_cents,payment_date,reference,recorded_by) SELECT gen_random_uuid(),1,id,3025,'2024-12-02','Synthetic payment',999 FROM subscription_documents WHERE document_number='REF-001';`);
  const request=randomUUID();
  assert.equal((await prepare(request)).free_month,true);
  assert.equal((await prepare(request)).free_month,true);
  assert.equal((await prepare()).gross_cents,3025);
  assert.equal((await db.query("SELECT count(*)::int n FROM fleet_rewards")).rows[0].n,1);
 }finally{await db.close()}
});
