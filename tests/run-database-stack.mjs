// Native acceptance test for CI hosts with Docker. Synthetic data only; no persistent volumes.
// This has not passed until executed successfully against both real container images.
import {spawn} from 'node:child_process';
import {randomBytes,randomUUID} from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {exportSchema} from '../scripts/export-schema.mjs';
import {backupRestoreAcceptance} from './backup-restore-acceptance.mjs';
import {contractSql,auditSql} from '../scripts/independent-schema.mjs';
import assert from 'node:assert/strict';
import {SignJWT,jwtVerify} from 'jose';
import bcrypt from 'bcryptjs';
import {issueContractEmailLink,contractDigest} from '../src/lib/contract-email-link.ts';
import {signInvoiceLink} from '../src/lib/invoice-payment-link.ts';
import {totpAt} from '../src/lib/totp.ts';
const images={postgres:'postgres:16.15-bookworm',postgrest:'postgrest/postgrest:v13.0.8'};
const prefix=`jd-stack-${randomBytes(5).toString('hex')}`;
const acceptedImage=process.env.ACCEPTANCE_APP_IMAGE;
if(acceptedImage)assert.match(acceptedImage,/^ghcr\.io\/infojouwdriver-commits\/jd@sha256:[a-f0-9]{64}$/);
const application=`${prefix}-app`,appImage=acceptedImage||`${prefix}:acceptance`;
const database=`${prefix}-db`,gateway=`${prefix}-api`,network=`${prefix}-internal`,front=`${prefix}-front`;
const config={schema:'public',user_role:'jd_browser',admin_role:'jd_service',gateway_role:'jd_gateway',gateway_password:randomBytes(32).toString('hex')};
const jwtSecret=randomBytes(48).toString('hex');const postgresPassword=randomBytes(32).toString('hex');
const checks=[];let base;
let schemaExportWork;
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function docker(args,{input,env,timeout=180000}={}) {
 return new Promise((resolve,reject)=>{
  const process=spawn('docker',args,{env:{...globalThis.process.env,...env},stdio:['pipe','pipe','pipe']});let stdout='',sqlstate;
  const timer=setTimeout(()=>{process.kill('SIGKILL');reject(Error(`Docker ${args[0]} timed out`));},timeout);
  process.stdout.on('data',chunk=>{stdout+=chunk;if(stdout.length>3000000){process.kill('SIGKILL');reject(Error('Docker output limit'));}});
  // Deliberately never echo stderr, command arguments, SQL or generated credentials.
  process.stderr.on('data',chunk=>{const match=String(chunk).match(/(?:ERROR|FATAL|PANIC):\s+([0-9A-Z]{5})\b/);if(match)sqlstate=match[1];});process.once('error',()=>{clearTimeout(timer);reject(Error('Docker is unavailable; native stack test has not run'));});
  process.once('close',code=>{clearTimeout(timer);code===0?resolve(stdout.trim()):reject(Error(`Docker ${args[0]} failed${sqlstate?`; SQLSTATE ${sqlstate}`:''}; inspect the isolated runner privately`));});
  process.stdin.on('error',()=>{});process.stdin.end(input);
 });
}
async function psql(sql){try{return await docker(['exec','-i',database,'psql','-U','postgres','-d','jd_test','-v','ON_ERROR_STOP=1','-v','VERBOSITY=sqlstate','-At'],{input:sql,timeout:45000});}catch(error){throw Error(`${error.message}; last completed check: ${checks.at(-1)??'database initialization'}`);}}
function deploymentSql(file) {
 let sql=fs.readFileSync(new URL('../'+file,import.meta.url),'utf8');
 for(const [key,value]of Object.entries(config))sql=sql.replaceAll(`:'${key}'`,"'"+value.replaceAll("'","''")+"'").replaceAll(`:\"${key}\"`,'"'+value.replaceAll('"','""')+'"');
 return sql;
}
async function token(role,sub='0'){return new SignJWT({role,sub}).setProtectedHeader({alg:'HS256'}).setIssuer('jouw-driver').setAudience('jouw-driver').setIssuedAt().setExpirationTime('40m').sign(new TextEncoder().encode(jwtSecret));}
async function api(path,auth,method='GET',body){
 const response=await fetch(base+path,{method,signal:AbortSignal.timeout(10000),headers:{Authorization:`Bearer ${auth}`,'Content-Type':'application/json','Accept-Profile':'public','Content-Profile':'public',Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body)});
 const text=await response.text();let data;try{data=JSON.parse(text);}catch{data=text;}
 return {status:response.status,data};
}
async function success(path,auth,method='GET',body){const result=await api(path,auth,method,body);assert.ok(result.status>=200&&result.status<300,`Expected success for ${path}; status ${result.status}`);return result.data;}
async function denied(path,auth,method='GET',body){const result=await api(path,auth,method,body);assert.ok([401,403,404].includes(result.status),`Expected role denial for ${path}; status ${result.status}`);return result;}
try {
 await docker(['version','--format','{{.Server.Version}}'],{timeout:15000});
 await docker(['pull',images.postgres]);await docker(['pull',images.postgrest]);
 await docker(['network','create','--internal',network]);await docker(['network','create',front]);
 await docker(['run','--detach','--name',database,'--network',network,'--network-alias','db','--env','POSTGRES_DB','--env','POSTGRES_PASSWORD',images.postgres],{env:{POSTGRES_DB:'jd_test',POSTGRES_PASSWORD:postgresPassword}});
 // The image's bootstrap server accepts Unix sockets before initialization finishes.
 // Require a real query over TCP so migrations cannot race that temporary server.
 let ready=false;for(let i=0;i<60;i++){try{const probe=await docker(['exec','--env','PGPASSWORD',database,'psql','-h','127.0.0.1','-U','postgres','-d','jd_test','-v','ON_ERROR_STOP=1','-Atc','SELECT 1'],{env:{PGPASSWORD:postgresPassword},timeout:5000});if(probe==='1'){ready=true;break;}}catch{}await delay(1000);}
 assert.ok(ready,'Native PostgreSQL did not become ready');
 checks.push('Final PostgreSQL TCP server accepts authenticated SELECT 1 after bootstrap');
 const bindings=JSON.parse(await docker(['inspect','--format','{{json .HostConfig.PortBindings}}',database]));assert.ok(!bindings||Object.keys(bindings).length===0);checks.push('PostgreSQL has no published host port');
 await psql(fs.readFileSync(new URL('../schema/reconstructed-staging.sql',import.meta.url),'utf8'));
 await psql(`CREATE FUNCTION public.stack_public_canary() RETURNS boolean LANGUAGE sql AS $$ SELECT true $$;
 CREATE FUNCTION public.stack_role_probe() RETURNS jsonb LANGUAGE sql AS $$ SELECT jsonb_build_object('role',current_user,'superuser',rolsuper,'bypassrls',rolbypassrls,'login',rolcanlogin) FROM pg_roles WHERE rolname=current_user $$;`);
 // Existing operational tenant predates rollout; new onboarding below must still wait for first payment.
 await psql("INSERT INTO companies(id,name) VALUES(1,'Synthetic acceptance company') ON CONFLICT(id) DO NOTHING;");
 for(const file of ['deploy/setup-gateway.sql','migrations/20261009_security.sql','migrations/20261010_release.sql','migrations/20261010_admin_mfa.sql','migrations/20261010_driver_lifecycle.sql','migrations/20261010_trip_invoice.sql','migrations/20261012_accounts_messages.sql','migrations/20261013_company_pricing.sql','migrations/20261013_mail_delivery.sql','migrations/20261016_native_push.sql','migrations/20261017_company_registration.sql','migrations/20261018_company_lifecycle.sql','migrations/20261018_subscription_billing.sql','migrations/20261018_subscription_mail.sql','migrations/20261018_company_staff.sql','migrations/20261018_operations_centre.sql','migrations/20261018_web_change_approvals.sql','migrations/20261018_web_billing.sql','migrations/20261018_contract_billing.sql','migrations/20261019_email_identity.sql','migrations/20261019_driver_shifts.sql','migrations/20261019_shift_activity.sql','migrations/20261023_app_experience.sql','migrations/20261024_contract_email_signing.sql','migrations/20261024_stripe_billing.sql','migrations/20261026_manual_invoices.sql','migrations/20261026_signature_billing_conflict.sql','migrations/20261026_invoice_bank_qr.sql','migrations/20261026_invoice_checkout.sql','migrations/20261027_shift_conflict_retry.sql','migrations/20261028_receipt_email.sql','migrations/20261104_company_tariffs.sql','migrations/20261109_chiron_realtime.sql','migrations/20261114_email_templates.sql','migrations/20261115_contact_approval_alerts.sql','migrations/20261115_chiron_onboarding.sql','migrations/20261115_account_deletion.sql','migrations/20261119_driver_work_on_approval.sql','migrations/20261120_company_email_sync.sql','migrations/20261121_admin_company_onboarding.sql','migrations/20261122_company_social_registration.sql','migrations/20261122_minimal_company_registration.sql','migrations/20261010_gateway_lockdown.sql','deploy/setup-gateway.sql']){try{await psql(deploymentSql(file));}catch(error){throw Error(`${file}: ${error.message}`);}}
 await psql(deploymentSql('migrations/20261128_road_reports.sql'));
 await psql(deploymentSql('migrations/20261203_driver_settlement_studio.sql'));
 await psql(deploymentSql('migrations/20261226_fleet_offer.sql'));
 checks.push('Reconstructed schema and full deployment migration sequence applied on native PostgreSQL');
 // Exercise the exporter against real pg_dump, not the historical app.sql source.
 schemaExportWork=fs.mkdtempSync(path.join(os.tmpdir(),'jd-live-schema-'));
 fs.writeFileSync(path.join(schemaExportWork,'pg_dump'), `#!/bin/sh\nexec docker exec --env PGOPTIONS ${database} pg_dump -U postgres -d jd_test "$@"\n`, {mode:0o700});
 const exported=await exportSchema({directory:path.join(schemaExportWork,'result'),schema:'public',env:{...process.env,PATH:schemaExportWork+path.delimiter+process.env.PATH,PGHOST:'127.0.0.1',PGDATABASE:'jd_test',PGUSER:'postgres'}});
 const exportedDdl=fs.readFileSync(path.join(schemaExportWork,'result/database-schema.sql'),'utf8');
 assert.ok(exported.schemaOnly&&exported.readOnlyConnection);assert.match(exportedDdl,/CREATE TABLE public\.trips/);assert.match(exportedDdl,/CREATE FUNCTION public\.security_save_completed_trip/);assert.match(exportedDdl,/CREATE POLICY/);assert.doesNotMatch(exportedDdl,/-- Data for Name:/);
 checks.push('Read-only live schema exporter saves native pg_dump tables, functions and RLS without row data');
 const gatewayPrivileges=JSON.parse(await psql("SELECT jsonb_build_object('superuser',rolsuper,'bypassrls',rolbypassrls,'inherit',rolinherit) FROM pg_roles WHERE rolname='jd_gateway';"));assert.deepEqual(gatewayPrivileges,{superuser:false,bypassrls:false,inherit:false});checks.push('Gateway database login is not superuser and does not bypass RLS or inherit service privileges');
 await docker(['create','--name',gateway,'--network',front,'--network-alias','postgrest','--publish','127.0.0.1::3000','--cap-drop','ALL','--security-opt','no-new-privileges:true','--env','PGRST_DB_URI','--env','PGRST_DB_SCHEMAS','--env','PGRST_JWT_SECRET','--env','PGRST_JWT_AUD',images.postgrest],{env:{PGRST_DB_URI:`postgres://jd_gateway:${config.gateway_password}@db:5432/jd_test`,PGRST_DB_SCHEMAS:'public',PGRST_JWT_SECRET:jwtSecret,PGRST_JWT_AUD:'jouw-driver'}});
 await docker(['network','connect',network,gateway]);
 await docker(['start',gateway]);
 const address=await docker(['port',gateway,'3000/tcp']);assert.match(address,/^127\.0\.0\.1:\d+$/);base=`http://${address}`;checks.push('PostgREST publishes only a random loopback port');
 const service=await token(config.admin_role),browser=await token(config.user_role,'222');
 ready=false;for(let i=0;i<60;i++){try{const response=await api('/trips?limit=0',service);if(response.status===200){ready=true;break;}}catch{}await delay(1000);}assert.ok(ready,'PostgREST schema cache did not become ready');
 const role=await success('/rpc/stack_role_probe',service,'POST',{});assert.deepEqual(role,{role:'jd_service',superuser:false,bypassrls:false,login:false});checks.push('JWT switches real PostgREST to non-superuser service role under RLS');
 await success('/companies?id=eq.1',service,'PATCH',{name:'Synthetic acceptance company'});checks.push('Service role writes and reads business data');assert.equal((await success('/companies?id=eq.1',service))[0].name,'Synthetic acceptance company');
 await denied('/companies',browser);await denied('/rpc/stack_public_canary',browser,'POST',{});checks.push('Browser role cannot read tables or invoke restored PUBLIC function');
 const settingsArgs={p_actor:421,p_language:'en',p_expected:1,p_settings:{signature:'Synthetic editorial signature',templates:{invoice:{subject:'Finance',intro:''}}}};
 await psql("INSERT INTO users(id,email,is_active) VALUES(421,'template-actor@example.invalid',true)");
 await denied('/rpc/security_save_email_templates',browser,'POST',settingsArgs);
 await denied('/email_template_settings',browser);
 await denied('/email_template_audit',browser);
 const edited=await success('/rpc/security_save_email_templates',service,'POST',settingsArgs);
 assert.equal(edited.version,2);
 assert.equal((await api('/rpc/security_save_email_templates',service,'POST',settingsArgs)).status,409);
 assert.equal((await success('/email_template_audit?language=eq.en',service)).length,1);
 const sampleArgs={p_event_key:'jd-'+randomBytes(32).toString('hex'),p_recipient_key:'jd-'+randomBytes(32).toString('hex'),p_purpose:'template_test'};
 const municipalArgs={...sampleArgs,p_event_key:'jd-'+randomBytes(32).toString('hex'),p_purpose:'municipal_test_documents'};
 await denied('/rpc/security_reserve_mail',browser,'POST',municipalArgs);
 assert.equal((await success('/rpc/security_reserve_mail',service,'POST',municipalArgs)).reserved,true);
 assert.equal((await success('/rpc/security_reserve_mail',service,'POST',municipalArgs)).reserved,false);
 const recoveryArgs={p_registration:randomUUID(),p_actor:421,p_request:randomUUID()};
 await denied('/rpc/security_recover_registration_service',browser,'POST',recoveryArgs);
 const missingRegistration=await api('/rpc/security_recover_registration_service',service,'POST',recoveryArgs);
 assert.equal(missingRegistration.data?.code,'P0002');
 await psql("DELETE FROM mail_deliveries WHERE purpose='municipal_test_documents';");
 const sample=()=>success('/rpc/security_reserve_mail',service,'POST',sampleArgs);
 const attempts=await Promise.all([sample(),sample()]);
 assert.equal(attempts.filter(row=>row.reserved).length,1);
 assert.equal(attempts[0].id,attempts[1].id);
 await psql("DELETE FROM mail_deliveries WHERE purpose='template_test';DELETE FROM email_template_audit WHERE language='en';UPDATE email_template_settings SET version=1,settings=DEFAULT,updated_at=NULL WHERE language='en';DELETE FROM users WHERE id=421;");
 checks.push('Email template edits are isolated and audited; concurrent synthetic send reservations are idempotent');
 await psql("INSERT INTO approval_requests(id,entity_type,entity_id,request_type,status) VALUES(987654,'company',1,'update','pending');UPDATE approval_requests SET status='pending' WHERE id=987654;");
 await denied('/approval_mail_outbox',browser);
 await denied('/rpc/security_claim_approval_mail',browser,'POST',{p_lease:randomUUID()});
 const lease=randomUUID();
 const alert=await success('/rpc/security_claim_approval_mail',service,'POST',{p_lease:lease});
 assert.equal(alert.request_key,'987654');
 assert.equal(alert.company_name,'Synthetic acceptance company');
 assert.equal(await success('/rpc/security_claim_approval_mail',service,'POST',{p_lease:randomUUID()}),null);
 assert.equal(await success('/rpc/security_finish_approval_mail',service,'POST',{p_id:alert.id,p_lease:randomUUID(),p_status:'accepted'}),false);
 assert.equal(await success('/rpc/security_finish_approval_mail',service,'POST',{p_id:alert.id,p_lease:lease,p_status:'accepted'}),true);
 assert.equal((await success('/approval_mail_outbox?request_key=eq.987654',service)).length,1);
 await psql("DELETE FROM approval_mail_outbox WHERE request_key='987654';DELETE FROM approval_requests WHERE id=987654;");
 checks.push('Approval alerts are captured once on the committed pending request and protected by service-only leased delivery');
 const key=randomUUID();const payload={user_id:999,company_id:1,driver_id:99,vehicle_id:1,status:'completed',price:12,trip_uuid:randomUUID(),start_time:new Date(Date.now()-60000).toISOString(),end_time:new Date().toISOString(),locked_after_completion:false};
 const args={p_payload:payload,p_user_id:222,p_key:key};const save=()=>success('/rpc/security_save_completed_trip',service,'POST',args);
 const concurrent=await Promise.all([save(),save(),save(),save()]);assert.equal(concurrent.filter(row=>row.created).length,1);assert.equal(new Set(concurrent.map(row=>row.trip.id)).size,1);assert.ok(concurrent.every(row=>row.trip.user_id===222&&row.trip.locked_after_completion===true));checks.push('Concurrent completion retries create one trip, force server owner and lock completed trip');
 assert.equal((await success('/trips?completion_request_key=eq.'+key,service)).length,1);
 const again=await save();assert.equal(again.created,false);checks.push('Subsequent completion retry returns the original record');
 await denied('/rpc/security_save_completed_trip',browser,'POST',args);checks.push('Browser role cannot invoke completion RPC');
 const step=Math.floor(Date.now()/30000);const otpArgs={p_user_id:222,p_step:step};assert.equal(await success('/rpc/security_claim_mfa',service,'POST',otpArgs),true);assert.equal(await success('/rpc/security_claim_mfa',service,'POST',otpArgs),false);await denied('/rpc/security_claim_mfa',browser,'POST',otpArgs);checks.push('Native MFA claim accepts once, rejects replay and browser role');
 const rateArgs={p_key:randomBytes(32).toString('hex'),p_limit:2};assert.equal(await success('/rpc/security_rate_limit',service,'POST',rateArgs),true);assert.equal(await success('/rpc/security_rate_limit',service,'POST',rateArgs),true);assert.equal(await success('/rpc/security_rate_limit',service,'POST',rateArgs),false);await denied('/rpc/security_rate_limit',browser,'POST',rateArgs);checks.push('Native shared rate bucket enforces limit and denies browser RPC');
 // Test the actual production Dockerfile and standalone server against the real stack.
 if(acceptedImage)await docker(['image','inspect',acceptedImage]);
 else await docker(['build','--tag',appImage,'.'],{timeout:720000});
 checks.push(acceptedImage?'Exact immutable candidate image preloaded for native acceptance':'Actual root Dockerfile builds the production standalone image');
 const appPassword=randomBytes(24).toString('base64url');const hash=await bcrypt.hash(appPassword,12);
 await success('/users',service,'POST',[{id:1,email:'admin@example.invalid',password:hash,user_type:'admin',role:'jd_browser'},{id:2,email:'driver@example.invalid',password:hash,user_type:'driver',role:'jd_browser'},{id:222,email:'rpc-owner@example.invalid',password:hash,user_type:'driver',role:'jd_browser'}]);
 await success('/companies?id=eq.1',service,'PATCH',{chiron_mode:'TEST'});
 await success('/vehicles',service,'POST',{id:1,company_id:1,plate_number:'SYNTHETIC-1',status:'active'});
 await success('/drivers',service,'POST',{id:1,user_id:2,company_id:1,current_vehicle_id:1,full_name:'Synthetic acceptance driver',phone:'+32000000002',status:'active'});
 await success('/drivers',service,'POST',{id:99,user_id:222,company_id:1,current_vehicle_id:1,status:'active'});
 await success('/companies',service,'POST',{id:2,name:'Other synthetic tenant'});
 await success('/drivers',service,'POST',{id:100,user_id:222,company_id:2,status:'active'});
 await psql(contractSql('public',{validate:true}));await psql('GRANT EXECUTE ON FUNCTION public.independent_schema_ready() TO jd_service;');
 await psql("NOTIFY pgrst, 'reload schema';");
 assert.equal(JSON.parse(await psql(auditSql('public'))).passed,true);
 assert.equal(await psql('SELECT independent_schema_ready();'),'t');
 await assert.rejects(psql("INSERT INTO trips(user_id,driver_id,vehicle_id,company_id) VALUES(2,100,1,1)"));
 checks.push('Independent core foreign keys and tenant identity validate on native PostgreSQL and reject mismatched driver company');
 await psql("SELECT setval(pg_get_serial_sequence('users','id'),(SELECT max(id) FROM users)); SELECT setval(pg_get_serial_sequence('drivers','id'),(SELECT max(id) FROM drivers));");
 const lifecycleArgs={p_account:{email:'lifecycle@example.invalid',password:hash,role:'jd_browser'},p_driver:{full_name:'Synthetic lifecycle driver',phone:'+32000000888',current_vehicle_id:1},p_company_id:1};
 await denied('/rpc/security_create_driver_account',browser,'POST',lifecycleArgs);
 const lifecycle=await success('/rpc/security_create_driver_account',service,'POST',lifecycleArgs);
 assert.equal(lifecycle.user.password,undefined);assert.equal(lifecycle.driver.company_id,1);
 const duplicateLifecycle=await api('/rpc/security_create_driver_account',service,'POST',lifecycleArgs);assert.equal(duplicateLifecycle.status,409);
 await success('/driver_credentials',service,'POST',{driver_id:lifecycle.driver.id,company_id:1,phone:'+32000000888',password_hash:hash,is_active:true});
 await success('/refresh_tokens',service,'POST',{user_id:lifecycle.user.id,token:'synthetic-lifecycle-refresh',revoked:false});
 const invalidLifecycle=await api('/rpc/security_update_driver_account',service,'POST',{p_driver_id:lifecycle.driver.id,p_account:{email:'partial@example.invalid'},p_driver:{current_vehicle_id:999999}});assert.equal(invalidLifecycle.status,409);
 assert.equal((await success(`/users?id=eq.${lifecycle.user.id}`,service))[0].email,'lifecycle@example.invalid');
 await success('/rpc/security_update_driver_account',service,'POST',{p_driver_id:lifecycle.driver.id,p_account:{email:'updated-lifecycle@example.invalid',password:hash},p_driver:{phone:'+32000000889'}});
 assert.equal((await success(`/driver_credentials?driver_id=eq.${lifecycle.driver.id}`,service))[0].phone,'+32000000889');
 assert.equal((await success(`/refresh_tokens?user_id=eq.${lifecycle.user.id}`,service))[0].revoked,true);
 await success('/rpc/security_deactivate_driver_account',service,'POST',{p_driver_id:lifecycle.driver.id});
 assert.equal((await success(`/drivers?id=eq.${lifecycle.driver.id}`,service))[0].status,'inactive');
 assert.equal((await success(`/driver_credentials?driver_id=eq.${lifecycle.driver.id}`,service))[0].password_hash,null);
 checks.push('Native lifecycle RPCs enforce browser denial, unique accounts, atomic rollback, credential synchronization and history-preserving deactivation');

 const appOrigin=acceptedImage?'https://app.jouww.com':'https://acceptance.jouw-driver.test';
 const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';const mfaSecret=Array.from(randomBytes(40),b=>alphabet[b&31]).join('');
 const appEnv={TRUSTED_ORIGINS:acceptedImage?'https://jouw-driver.duckdns.org':'',APP_ORIGIN:appOrigin,NEXT_PUBLIC_APP_URL:appOrigin,POSTGREST_URL:'http://postgrest:3000',POSTGREST_INTERNAL_NETWORK:'true',POSTGREST_SCHEMA:'public',SCHEMA_USER:'jd_browser',SCHEMA_ADMIN_USER:'jd_service',JWT_SECRET:jwtSecret,HASH_SALT_KEY:randomBytes(32).toString('hex'),RATE_LIMIT_SECRET:randomBytes(32).toString('hex'),DATA_ENCRYPTION_KEY:randomBytes(32).toString('hex'),PLATFORM_ADMIN_IDS:'1',ADMIN_TOTP_SECRETS_JSON:JSON.stringify({'1':mfaSecret}),PRIVACY_CONTACT_EMAIL:'privacy@example.invalid',PRIVACY_CONTROLLER_NAME:'Synthetic acceptance controller',PRIVACY_CONTROLLER_ADDRESS:'Synthetic test address only',TRIP_RETENTION_YEARS:'7',TRUST_PROXY:'true',DEPLOYMENT_MODE:'staging',SCHEMA_VALIDATED:'false',CHIRON_TRANSMISSION_ENABLED:'false'};
 const envArgs=Object.keys(appEnv).flatMap(key=>['--env',key]);
 await docker(['run','--detach','--name',application,'--network',front,'--publish','127.0.0.1::3000','--read-only','--tmpfs','/tmp','--tmpfs','/app/.next/cache:uid=10001,gid=10001','--cap-drop','ALL','--security-opt','no-new-privileges:true',...envArgs,appImage],{env:appEnv});
 const appAddress=await docker(['port',application,'3000/tcp']);assert.match(appAddress,/^127\.0\.0\.1:\d+$/);const appBase=`http://${appAddress}`;
 async function appApi(path,method='GET',body,cookie,bearer,clientIp='127.0.0.1'){
  const response=await fetch(appBase+path,{method,signal:AbortSignal.timeout(15000),headers:{Origin:appOrigin,'Content-Type':'application/json','X-Real-IP':clientIp,...(cookie?{Cookie:cookie}:{}),...(bearer?{Authorization:`Bearer ${bearer}`}:{})},body:body===undefined?undefined:JSON.stringify(body)});
  let data;try{data=await response.clone().json();}catch{data=null;}return {response,status:response.status,data};
 }
 ready=false;for(let i=0;i<90;i++){try{if((await appApi('/privacy-policy')).status===200){ready=true;break;}}catch{}await delay(1000);}assert.ok(ready,'Standalone application did not start with native database');
 const appLogs=await docker(['logs',application]);assert.match(appLogs,/Configuration syntax checks passed/);assert.match(appLogs,/Database release columns and service access verified/);
 assert.equal(await docker(['exec',application,'id','-u']),'10001');assert.equal(await docker(['inspect','--format','{{.HostConfig.ReadonlyRootfs}}',application]),'true');
 checks.push('Standalone startup passes real preflight/readiness as UID10001 with read-only filesystem');
 await docker(['exec','--env','DEPLOYMENT_MODE=production','--env','SCHEMA_SOURCE=independent',application,'node','scripts/database-readiness.mjs']);
 await psql('ALTER TABLE trips DROP CONSTRAINT jd_fk_trips_user_id; ALTER TABLE trips ADD CONSTRAINT jd_fk_trips_user_id FOREIGN KEY(user_id) REFERENCES users(id) NOT VALID;');
 await assert.rejects(docker(['exec','--env','DEPLOYMENT_MODE=production','--env','SCHEMA_SOURCE=independent',application,'node','scripts/database-readiness.mjs']));
 await psql(contractSql('public',{validate:true}));
 checks.push('Production readiness accepts validated independent schema and refuses an unvalidated core foreign key');
 const login=await appApi('/next_api/auth/driver-login','POST',{phone:'+32000000002',password:appPassword});assert.equal(login.status,200,'Native driver password login failed');
 const cookies=login.response.headers.getSetCookie();assert.equal(cookies.length,2);assert.ok(cookies.every(c=>/HttpOnly/.test(c)&&/Secure/.test(c)&&/SameSite=Lax/.test(c)));
 const cookie=cookies.map(c=>c.split(';')[0]).join('; ');const access=decodeURIComponent(cookies.find(c=>c.startsWith('auth-token=')).split(';')[0].slice('auth-token='.length));
 const claims=(await jwtVerify(access,new TextEncoder().encode(jwtSecret))).payload;assert.equal(claims.sub,'2');assert.equal(claims.role,'jd_browser');checks.push('Real application phone login validates bcrypt and issues secure cookies with browser role');
 const profile=await appApi('/next_api/auth/user','GET',undefined,cookie);assert.equal(profile.status,200);assert.equal(profile.data.data.isAdmin,false);assert.equal(profile.data.data.sub,'2');checks.push('Cookie session resolves authenticated driver through real database');
 const roadPath='/next_api/drivers/road-reports';
 const location={lat:50.85,lon:4.35};
 assert.equal((await appApi(roadPath,'POST',{...location,kind:'congestion'},cookie)).status,200);
 const report=await appApi(roadPath+'?lat=50.85&lon=4.35','GET',undefined,cookie);
 assert.equal(report.status,200);
 const congestion=report.data.data.reports.find(item=>item.kind==='congestion');
 assert.ok(congestion);
 assert.equal(Object.hasOwn(congestion,'reporter'),false);
 await denied('/road_reports',browser);
 const accountPdf='/next_api/gdpr/export/pdf?lang=fr';
 assert.equal((await appApi(accountPdf)).status,401);
 const pdf=await appApi(accountPdf,'GET',undefined,cookie);
 assert.equal(pdf.status,200);
 assert.match(pdf.response.headers.get('content-type'),/^application\/pdf/);
 assert.match(pdf.response.headers.get('cache-control'),/no-store/);
 assert.equal((await pdf.response.text()).slice(0,5),'%PDF-');
 checks.push('Road reporting and authenticated account PDF verified against native PostgreSQL');
 // Domain conflicts must return promptly through real PostgREST, leaving login usable.
 const shiftId=randomUUID();
 const shiftStart={request_id:randomUUID(),shift_id:shiftId,action:'start',expected_version:0,odometer:100,passenger_km:0,work_status:'available'};
 assert.equal((await appApi('/next_api/drivers/shifts','POST',shiftStart,cookie)).status,200);
 const shiftConflict=await appApi('/next_api/drivers/shifts','POST',{...shiftStart,request_id:randomUUID(),shift_id:randomUUID()},cookie);
 assert.equal(shiftConflict.status,409);assert.equal(shiftConflict.data.errorCode,'SHIFT_CONFLICT');
 const shiftEnd={...shiftStart,request_id:randomUUID(),action:'end',expected_version:1,odometer:101};
 assert.equal((await appApi('/next_api/drivers/shifts','POST',shiftEnd,cookie)).status,200);
 assert.equal((await appApi('/next_api/drivers/shifts','POST',shiftEnd,cookie)).status,200);
 assert.equal((await appApi('/next_api/drivers/shifts','POST',{...shiftEnd,request_id:randomUUID()},cookie)).status,409);
 assert.equal((await appApi('/next_api/auth/user','GET',undefined,cookie)).status,200);
 checks.push('Duplicate start and stale shift close return HTTP 409 without PostgREST retry loops; exact close replay and authenticated access remain healthy');
 if(acceptedImage){
  assert.ok(cookies.every(c=>!/(?:^|;)\s*Domain=/i.test(c)),'Cookies remain host-only');
  for(const origin of ['https://jouww.com','https://www.jouww.com']){
   for(const method of ['GET','POST'])assert.equal((await fetch(appBase+'/next_api/auth/user',{method,headers:{Origin:origin,Cookie:cookie},signal:AbortSignal.timeout(10000)})).status,403);
  }
  assert.equal((await fetch(appBase+'/next_api/auth/user',{headers:{Origin:'https://jouw-driver.duckdns.org',Cookie:cookie},signal:AbortSignal.timeout(10000)})).status,200);
  checks.push('Candidate app origin accepts host-only sessions and exact legacy origin; marketing origins denied for authenticated GET and POST');
 }
 const originalStart=new Date(Date.now()-120*60000).toISOString(),originalEnd=new Date(Date.now()-110*60000).toISOString();const appKey=randomUUID();
 const tripBody={completion_request_key:appKey,user_id:999,driver_id:999,vehicle_id:999,company_id:999,start_time:originalStart,end_time:originalEnd,start_lat:50.85,start_lon:4.35,end_lat:0,end_lon:0,start_address:'Synthetic start',end_address:'Synthetic end',distance_km:3.4,duration_minutes:10,price:22.55,ride_type:'INTERNAL',currency:'EUR',payment_method:'cash'};
 const finish=await appApi('/next_api/trips/end','POST',tripBody,cookie);assert.equal(finish.status,201,'Native application trip completion failed');const finished=finish.data.data;
 assert.equal(finished.user_id,2);assert.equal(finished.driver_id,1);assert.equal(finished.vehicle_id,1);assert.equal(finished.company_id,1);assert.equal(finished.locked_after_completion,true);assert.equal(finished.price,22.55);assert.equal(finished.end_lat,0);assert.equal(finished.end_lon,0);
 assert.equal(Date.parse(finished.start_time),Date.parse(originalStart));assert.equal(Date.parse(finished.end_time),Date.parse(originalEnd));assert.ok(finished.warning);
 assert.equal((await success('/trips?id=eq.'+finished.id,service))[0].chiron_environment,'test');
 checks.push('Real application completion persists canonical Chiron environment, original offline times, exact owner/vehicle/price and zero coordinates without Chiron');
 const replays=await Promise.all([appApi('/next_api/trips/end','POST',{...tripBody,price:999},cookie),appApi('/next_api/trips/end','POST',tripBody,cookie)]);
 assert.ok(replays.every(result=>result.status===200&&result.data.data.id===finished.id&&result.data.data.replayed===true&&result.data.data.price===22.55));
 assert.equal((await success('/trips?completion_request_key=eq.'+appKey,service)).length,1);checks.push('Two application retries return the original completed record without duplication or repricing');
 assert.equal((await appApi('/next_api/trips?id='+finished.id,'PUT',{price:99},cookie)).status,409);checks.push('Application refuses edits to the locked completed trip');
 assert.equal((await appApi('/next_api/companies','GET',undefined,cookie)).status,403);assert.equal((await appApi('/next_api/trips?id='+again.trip.id,'PUT',{price:99},cookie)).status,404);checks.push('Real database-backed driver authorization denies admin routes and another owner trip');
 const realtimeKey=randomUUID();
 const realtime={...tripBody,completion_request_key:realtimeKey,chiron_realtime:true,expected_company_id:1,expected_vehicle_id:1,expected_chiron_environment:'TEST'};
 assert.equal((await appApi('/next_api/trips/end','POST',realtime,cookie)).status,409);
 const departure={completion_request_key:realtimeKey,start_time:originalStart,start_lat:50.85,start_lon:4.35,start_address:'Synthetic start',ride_type:'INTERNAL',
   expected_company_id:1,expected_vehicle_id:1,expected_chiron_environment:'TEST'};
 const starts=await Promise.all([appApi('/next_api/trips/start','POST',departure,cookie),appApi('/next_api/trips/start','POST',departure,cookie)]);
 assert.deepEqual(starts.map(r=>r.status).sort(),[200,201]);
 assert.equal(starts[0].data.data.id,starts[1].data.data.id);
 assert.equal(starts[0].data.data.status,'in_progress');
 assert.notEqual(starts[0].data.data.chiron_delivery,'accepted');
 const duplicate=await appApi('/next_api/trips/start','POST',{...departure,completion_request_key:randomUUID()},cookie);
 assert.equal(duplicate.status,409);
 const ends=await Promise.all([appApi('/next_api/trips/end','POST',realtime,cookie),appApi('/next_api/trips/end','POST',realtime,cookie)]);
 assert.deepEqual(ends.map(r=>r.status).sort(),[200,201]);
 assert.ok(ends.every(r=>r.data.data.id===starts[0].data.data.id&&r.data.data.ritnummer===starts[0].data.data.ritnummer&&r.data.data.price===22.55));
 assert.equal((await appApi('/next_api/trips/retry-sync','POST',{pending:true},cookie)).status,200);
 assert.equal((await success('/trips?completion_request_key=eq.'+realtimeKey,service)).length,1);
 checks.push('Real PostgreSQL concurrent START and END keep one trip, pin TEST, and preserve the original fare and event data');
 const adminLogin=await appApi('/next_api/auth/login','POST',{email:'admin@example.invalid',password:appPassword,otp:totpAt(mfaSecret,Math.floor(Date.now()/30000))});
 assert.equal(adminLogin.status,200,'Native administrator MFA login failed');const adminCookie=adminLogin.response.headers.getSetCookie().map(c=>c.split(';')[0]).join('; ');
 // Receipt delivery has no invoice-issuance side effect and remains independent from provider setup.
 const receiptApi=(path,method,body,cookie)=>appApi(path,method,body,cookie,undefined,'127.0.0.3');
 assert.equal((await receiptApi('/next_api/receipt-email-settings','GET',undefined,cookie)).status,403);
 const ad=await receiptApi('/next_api/receipt-email-settings','GET',undefined,adminCookie);assert.equal(ad.status,200);assert.equal(ad.data.data.enabled,true);
 const adSaved=await receiptApi('/next_api/receipt-email-settings','PUT',{...ad.data.data,enabled:false},adminCookie);assert.equal(adSaved.status,200);
 assert.equal((await receiptApi('/next_api/receipt-email-settings','PUT',ad.data.data,adminCookie)).status,409);
 assert.equal((await receiptApi('/next_api/receipt-email-settings','PUT',{...adSaved.data.data,enabled:true},adminCookie)).status,200);
 const docPath='/next_api/trips/receipt?id='+finished.id;
 assert.equal((await receiptApi(docPath,'GET',undefined,cookie)).status,409,'Viewing a receipt cannot issue it');
 const issued=await receiptApi('/next_api/trips/generate-invoice?id='+finished.id+'&format=link','POST',{},cookie);assert.equal(issued.status,200);
 const receipt=await receiptApi(docPath,'GET',undefined,cookie);assert.equal(receipt.status,200);assert.equal(receipt.data.data.amount,22.55);
 const receiptDraft=await receiptApi('/next_api/trips/receipt-email?id='+finished.id+'&language=fr','GET',undefined,cookie);assert.equal(receiptDraft.status,200);assert.match(receiptDraft.data.data.message,/JOUW DRIVER/);
 const emailResult=await receiptApi('/next_api/trips/receipt-email?id='+finished.id,'POST',{request_id:randomUUID(),to:'receipt@example.invalid',subject:receiptDraft.data.data.subject,message:receiptDraft.data.data.message,language:'fr',settings_version:receiptDraft.data.data.settings_version},cookie);assert.equal(emailResult.status,200);assert.equal(emailResult.data.data.status,'not_configured');
 assert.equal((await success('/invoices?trip_id=eq.'+finished.id,service)).length,1);
 await denied('/receipt_email_settings',browser);await denied('/receipt_mail_requests',browser);
 checks.push('Native optional driver receipt email reads an issued immutable invoice, never issues on view, preserves one invoice without mail configuration, denies browser tables and driver ad edits, and versions administrator settings');
 const publicWelcome=await appApi('/next_api/app-experience');assert.equal(publicWelcome.status,200);const welcomeData=publicWelcome.data.data;
 assert.deepEqual(Object.keys(welcomeData).sort(),['enabled','motion','poster_data','subtitle','title','version']);
 assert.equal((await appApi('/next_api/app-experience','PUT',welcomeData,cookie)).status,403);
 const savedWelcome=await appApi('/next_api/app-experience','PUT',{...welcomeData,motion:false},adminCookie);assert.equal(savedWelcome.status,200);assert.equal(savedWelcome.data.data.version,welcomeData.version+1);
 assert.equal((await appApi('/next_api/app-experience','PUT',welcomeData,adminCookie)).status,409);
 assert.equal((await appApi('/next_api/app-experience','PUT',{...savedWelcome.data.data,motion:welcomeData.motion},adminCookie)).status,200);
 await denied('/rpc/security_save_app_experience',browser,'POST',{p_actor:1,p_expected:2,p_data:{}});
 checks.push('Native welcome publication permits anonymous presentation only, requires MFA admin, rejects stale versions and denies browser writes');
 await psql("SELECT setval(pg_get_serial_sequence('companies','id'),(SELECT max(id) FROM companies));");

 // Public onboarding through the real application, PostgreSQL and service role.
 // Model a separate registering client so independent login/logout tests retain their own rate bucket.
 const onboardingApi=(path,method,body,cookie)=>appApi(path,method,body,cookie,undefined,'127.0.0.2');
 await psql("SELECT setval(pg_get_serial_sequence('vehicles','id'),(SELECT max(id) FROM vehicles)); SELECT setval(pg_get_serial_sequence('drivers','id'),(SELECT max(id) FROM drivers)); SELECT setval(pg_get_serial_sequence('users','id'),(SELECT max(id) FROM users));");
 const publicPlan=await onboardingApi('/next_api/company-registrations/pricing','GET');
 assert.equal(publicPlan.status,200);
 assert.equal(publicPlan.data.data.monthly,2500);
 await denied('/fleet_rates',browser);
 const onboarding={plan_id:publicPlan.data.data.id,activation_quote:20000,referral:'',request_id:randomUUID(),subscription_offer:'annual-50-v1',subscription_acknowledged:true,company_name:'Synthetic Onboarding',company_email:'onboarding@example.invalid',company_password:appPassword,company_phone:'+32470000001',company_address:'Synthetic address only',vat_number:'BE0222222222',kbo_number:'0222222222',chiron_test_client_id:'synthetic-test',chiron_test_client_secret:'synthetic-test-secret',chiron_prod_client_id:'synthetic-production',chiron_prod_client_secret:'synthetic-production-secret',vehicle_brand:'Demo',vehicle_model:'Car',plate_number:'SYN-ONBOARD',vin:'WVWZZZ1JZXW000001',chiron_vehicle_id:'',driver_name:'Synthetic Onboarding Driver',driver_phone:'+32470000000',driver_password:appPassword,driver_license:'SYN-LICENCE',bestuurderspas:'SYN-PASS',language:'fr'};
 assert.equal((await onboardingApi('/next_api/company-registrations','POST',onboarding)).status,400,'Native onboarding must reject a missing email proof');
 onboarding.email_code='123456';
 const emailCodeHash=await bcrypt.hash(onboarding.email_code,4);
 await psql(`INSERT INTO user_passcode(pass_object,security_purpose,passcode,valid_until,revoked,retry_count) VALUES ('onboarding@example.invalid','company-registration:${onboarding.request_id}','${emailCodeHash}',clock_timestamp()+interval '3 minutes',false,0);`);
 const onboarded=await onboardingApi('/next_api/company-registrations','POST',onboarding);assert.equal(onboarded.status,201,'Native public onboarding must persist atomically');assert.equal(onboarded.data.data.status,'pending');
 const pending=(await success('/company_registrations?request_id=eq.'+onboarding.request_id,service))[0];assert.equal(pending.status,'pending');assert.ok(pending.email_verified_at);assert.equal((await success('/user_passcode?pass_object=eq.onboarding@example.invalid',service))[0].revoked,true);
 const pendingCompany=(await success('/companies?id=eq.'+pending.company_id,service))[0];assert.equal(pendingCompany.subscription_status,'pending_approval');assert.match(pendingCompany.chiron_test_client_secret,/^enc:v1:/);assert.match(pendingCompany.chiron_prod_client_secret,/^enc:v1:/);
 assert.equal((await onboardingApi('/next_api/company-portal/login','POST',{email:onboarding.company_email,password:appPassword})).status,401);assert.equal((await onboardingApi('/next_api/auth/driver-login','POST',{phone:onboarding.driver_phone,password:appPassword})).status,401);
 await denied('/company_registrations',browser);await denied('/rpc/security_review_company_registration',browser,'POST',{p_request:onboarding.request_id,p_action:'approve',p_notes:'',p_reviewer:1});
 const retried=await onboardingApi('/next_api/company-registrations','POST',onboarding);assert.equal(retried.status,201);assert.equal((await success('/company_registrations?request_id=eq.'+onboarding.request_id,service)).length,1);
 const decision=await onboardingApi('/next_api/company-registrations','PUT',{request_id:onboarding.request_id,action:'approve',notes:'Synthetic acceptance'},adminCookie);assert.equal(decision.status,200);assert.equal(decision.data.data.status,'approved');
 const approvedOwnerLogin=await onboardingApi('/next_api/company-portal/login','POST',{email:onboarding.company_email,password:appPassword});assert.equal(approvedOwnerLogin.status,200);
 const approvedDriverLogin=await onboardingApi('/next_api/auth/driver-login','POST',{phone:onboarding.driver_phone,password:appPassword});assert.equal(approvedDriverLogin.status,200);
 const onboardedDriverCookie=approvedDriverLogin.response.headers.getSetCookie().map(c=>c.split(';')[0]).join('; ');
 const approvedCompany=(await success('/companies?id=eq.'+pending.company_id,service))[0];assert.equal(approvedCompany.subscription_status,'active');assert.equal(approvedCompany.chiron_mode,'TEST');
 const safeRequests=await onboardingApi('/next_api/company-registrations?status=all','GET',undefined,adminCookie);assert.equal(safeRequests.status,200);assert.equal(JSON.stringify(safeRequests.data).includes(onboarding.chiron_test_client_secret),false);
 const annualContract=(await success('/company_contracts?registration_request_id=eq.'+onboarding.request_id,service))[0];assert.equal(annualContract.monthly_gross_cents,3025);assert.equal(annualContract.auto_renew,true);assert.equal(annualContract.vat_bps,2100);assert.equal(annualContract.contract_status,'pending_signature');
 const annualProfile=(await success('/subscription_billing_profiles?company_id=eq.'+pending.company_id,service))[0];assert.equal(annualProfile.enabled,false);
 const approvedShift={...shiftStart,request_id:randomUUID(),shift_id:randomUUID(),odometer:218345};
 const openApprovedShift=await onboardingApi('/next_api/drivers/shifts','POST',approvedShift,onboardedDriverCookie);
 assert.equal(openApprovedShift.status,200,JSON.stringify(openApprovedShift.data));
 const closedApprovedShift=await onboardingApi('/next_api/drivers/shifts','POST',{...approvedShift,request_id:randomUUID(),action:'end',expected_version:1,odometer:218346},onboardedDriverCookie);
 assert.equal(closedApprovedShift.status,200,JSON.stringify(closedApprovedShift.data));
 assert.equal((await success('/invoice_service_activation?company_id=eq.'+pending.company_id,service))[0].paid_at,null);
 checks.push('An approved public registration can start and close a shift before contract signature and first invoice payment');
 const ownerLogin=approvedOwnerLogin;const onboardingCookie=ownerLogin.response.headers.getSetCookie().map(c=>c.split(';')[0]).join('; ');
 const ownerContracts=await onboardingApi('/next_api/company-portal/contracts?company_id='+pending.company_id,'GET',undefined,onboardingCookie);assert.equal(ownerContracts.status,200);assert.equal(ownerContracts.data.data.can_sign,true);assert.equal(JSON.stringify(ownerContracts.data).includes('signature_token'),false);
 const signatureCommand={action:'sign',contract_id:annualContract.id,request_id:randomUUID(),expected:annualContract.updated_at,signer_name:'Synthetic Company Owner',signer_position:'Director',consent:true};
 const signedAnnual=await onboardingApi('/next_api/company-portal/contracts?company_id='+pending.company_id,'POST',signatureCommand,onboardingCookie);assert.equal(signedAnnual.status,200,JSON.stringify(signedAnnual.data));assert.equal((await onboardingApi('/next_api/company-portal/contracts?company_id='+pending.company_id,'POST',signatureCommand,onboardingCookie)).status,200);
 assert.equal((await success('/contract_signatures?contract_id=eq.'+annualContract.id,service)).length,1);assert.equal((await success('/subscription_billing_profiles?company_id=eq.'+pending.company_id,service))[0].enabled,true);
 assert.equal((await onboardingApi('/next_api/company-portal/contracts?company_id=1','POST',signatureCommand,onboardingCookie)).status,403);
 checks.push('Annual fleet registration contract stays unsigned and unbilled until authenticated owner signature; native HTTP retries preserve one signature and cross-tenant isolation');
 checks.push('Native company onboarding persists encrypted pending records, blocks both logins until MFA approval, denies browser RPCs and retries without duplication; approval preserves Chiron TEST');
 const createdCompany=await appApi('/next_api/companies','POST',{name:'Native created company',vat_number:'BE0111111111',kbo_number:'0111111111',email:'native-company@example.invalid',password:appPassword},adminCookie);
 assert.equal(createdCompany.status,201,'Administrator company creation must work');const newCompanyId=createdCompany.data.data.id;
 assert.ok((await appApi('/next_api/companies','GET',undefined,adminCookie)).data.data.some(c=>c.id===newCompanyId));
 const pricingSave=await appApi('/next_api/companies','PUT',{id:1,minimum_fare:10.75,airport_surcharge:3.95,night_surcharge_percentage:0,base_rate_per_km:0},adminCookie);
 assert.equal(pricingSave.status,200,'Company pricing must accept cents and configured zero rates');
 const currentPricing=await appApi('/next_api/drivers/pricing','GET',undefined,cookie);
 assert.equal(currentPricing.status,200);assert.equal(currentPricing.data.data.pricing.base_fee,10.75);assert.equal(currentPricing.data.data.pricing.airport_fee,3.95);assert.equal(currentPricing.data.data.pricing.km_rate,0);assert.equal(currentPricing.data.data.pricing.night_fee,0);
 assert.equal((await appApi('/next_api/companies','PUT',{id:1,minimum_fare:-10},adminCookie)).status,400);
 assert.equal((await appApi('/next_api/drivers/pricing','GET',undefined,cookie)).data.data.pricing.minimum_fare,10.75);
 assert.equal((await appApi('/next_api/companies','PUT',{id:1,minimum_fare:1},cookie)).status,403);
 checks.push('Native company pricing saves euro cents and preserves zero fees; invalid values and driver writes are rejected without changing stored rates');
 const contractCreate=await appApi('/next_api/contracts','POST',{company_id:newCompanyId,contract_number:'SYN-CONTRACT-'+randomUUID(),contract_start_date:'2026-01-31',contract_duration_months:12,monthly_fee:99.95,company_name:'Untrusted supplied name',language:'fr'},adminCookie);
 assert.equal(contractCreate.status,201);const contract=contractCreate.data.data;
 assert.equal(contract.contract_end_date,'2027-01-31');assert.equal(contract.annual_fee,1199.4);assert.ok(contract.contract_html_template.includes('Native created company'));assert.equal(contract.contract_html_template.includes('Untrusted supplied name'),false);
 assert.equal((await appApi('/next_api/contracts?id='+contract.id,'GET',undefined,adminCookie)).data.data.length,1);
 assert.equal((await appApi('/next_api/contracts?id='+contract.id,'GET',undefined,cookie)).status,403);
 assert.equal((await appApi('/next_api/contracts','PUT',{id:contract.id,monthly_fee:null},adminCookie)).status,400);
 assert.equal((await appApi('/next_api/contracts','PUT',{id:contract.id,contract_duration_months:null},adminCookie)).status,400);
 await success('/company_contracts?id=eq.'+contract.id,service,'PATCH',{signed_at:new Date().toISOString(),contract_status:'active'});
 assert.equal((await appApi('/next_api/contracts','PUT',{id:contract.id,monthly_fee:1},adminCookie)).status,409);
 assert.equal((await appApi('/next_api/contracts?id='+contract.id,'DELETE',undefined,adminCookie)).status,409);
 const signedCopy=(await success('/company_contracts?id=eq.'+contract.id,service))[0];assert.equal(signedCopy.monthly_fee,99.95);assert.equal(signedCopy.contract_html_template,contract.contract_html_template);
 checks.push('Native contracts use canonical company identity, clamp calendar dates, preserve exact cents and prevent changes or deletion of signed documents');
 const draft=await appApi('/next_api/contracts','POST',{company_id:newCompanyId,contract_number:'SYN-DRAFT-'+randomUUID(),contract_start_date:'2026-01-01',monthly_fee:0},adminCookie);assert.equal(draft.status,201);
 assert.equal((await appApi('/next_api/contracts?id='+draft.data.data.id,'DELETE',undefined,adminCookie)).status,200);
 assert.equal((await success('/company_contracts?id=eq.'+draft.data.data.id,service))[0].contract_status,'cancelled');
 assert.equal((await appApi('/next_api/contracts','PUT',{id:draft.data.data.id,contract_status:'active'},adminCookie)).status,400);
 checks.push('Cancelling an unsigned draft retains the original document and record rather than deleting it');
 checks.push('Real administrator MFA session creates and lists a company through production handlers and native PostgreSQL');
 const companyLogin=await appApi('/next_api/company-portal/login','POST',{email:' NATIVE-COMPANY@EXAMPLE.INVALID ',password:appPassword});
 assert.equal(companyLogin.status,200,'New company account must authenticate through canonical users table');
 const companyCookie=companyLogin.response.headers.getSetCookie().map(c=>c.split(';')[0]).join('; ');
 const companyPortal=await appApi('/next_api/company-portal','GET',undefined,companyCookie);assert.equal(companyPortal.status,200);assert.equal(companyPortal.data.data.company.id,newCompanyId);
 assert.equal((await appApi('/next_api/companies','GET',undefined,companyCookie)).status,403);
 checks.push('Creating a company with credentials atomically provisions its isolated login identity; company login normalizes email and cannot enter admin routes');
 const studioPath='/next_api/company-portal/settlements?company_id='+newCompanyId;
 const studioSave={reportId:randomUUID(),requestId:randomUUID(),expected:0,command:'save',form:{
   driver:'Synthetic settlement driver',company:'Native created company',start:'2026-10-26',end:'2026-11-29',share:'45',
   rows:[{platform:'Uber',net:'4437',cash:'578'},{platform:'Bolt',net:'2800.43',cash:'1305.27'},{platform:'Heetch',net:'350',cash:'263'},{platform:'offline',net:'150',cash:'150'}],
   adjustments:[{kind:'booking',label:'',amount:'58',relief:'',share:'50'},{kind:'advance',label:'',amount:'200',relief:'',share:'100'},{kind:'reimbursement',label:'',amount:'185',relief:'',share:'100'}],
 }};
 const studioDraft=await appApi(studioPath,'POST',studioSave,companyCookie);
 assert.equal(studioDraft.status,200,'Company owner can save a settlement draft');assert.equal(studioDraft.data.data.balance_cents,114157);
 assert.equal((await appApi(studioPath,'POST',studioSave,companyCookie)).data.data.version,1);
 assert.equal((await appApi(studioPath,'GET',undefined,cookie)).status,403);
 assert.equal((await appApi('/next_api/company-portal/settlements?company_id=1','GET',undefined,companyCookie)).status,403);
 const studioApproved=await appApi(studioPath,'POST',{reportId:studioSave.reportId,requestId:randomUUID(),expected:1,command:'approve'},companyCookie);
 assert.equal(studioApproved.status,200);assert.equal(studioApproved.data.data.status,'approved');
 const studioMailPath='/next_api/company-portal/settlements/share?company_id='+newCompanyId;
 const studioShare=await appApi(studioMailPath,'POST',{reportId:studioSave.reportId,version:2,locale:'fr'},companyCookie);
 assert.equal(studioShare.status,200);
 const studioDocument=await fetch(appBase+new URL(studioShare.data.data.url).pathname,{redirect:'error',signal:AbortSignal.timeout(10000)});
 assert.equal(studioDocument.status,200);assert.match(studioDocument.headers.get('cache-control'),/no-store/);
 assert.match(await studioDocument.text(),/Synthetic settlement driver/);
 assert.equal((await appApi(studioPath,'POST',{reportId:studioSave.reportId,requestId:randomUUID(),expected:2,command:'paid'},companyCookie)).data.data.status,'paid');
 assert.equal((await appApi(studioPath+'&q=Synthetic&start=2026-11-01','GET',undefined,companyCookie)).data.data[0].version,3);
 checks.push('Native settlement API preserves the 1141.57 EUR balance, isolates company history, issues private links and records payment explicitly');

 const adminTrips=await appApi('/next_api/trips?limit=500','GET',undefined,adminCookie);assert.equal(adminTrips.status,200);assert.ok(adminTrips.data.data.some(t=>t.id===finished.id),'Administrator must see driver trips');
 const adminCompanyTrips=await appApi('/next_api/trips?company_id=1&limit=500','GET',undefined,adminCookie);assert.ok(adminCompanyTrips.data.data.every(t=>t.company_id===1));
 const scopedDriverTrips=await appApi('/next_api/trips?company_id=2','GET',undefined,cookie);assert.ok(scopedDriverTrips.data.data.every(t=>t.user_id===2),'Driver cannot broaden ownership with a company filter');
 checks.push('Administrator trip overview includes all owners and selected company; driver remains scoped to own trips');
 const message=await appApi('/next_api/messages','POST',{subject:'Native support',message_body:'Synthetic driver question',sender_type:'admin',target_company_id:2},cookie);assert.equal(message.status,201);assert.equal(message.data.data.sender_type,'driver');assert.equal(message.data.data.target_company_id,1);
 const driverInbox=await appApi('/next_api/messages/driver','GET',undefined,cookie);assert.ok(driverInbox.data.data.some(m=>m.id===message.data.data.id),'Sent driver message must remain visible');
 const adminReply=await appApi('/next_api/messages/replies','POST',{parent_message_id:message.data.data.id,reply_body:'Synthetic management reply'},adminCookie);assert.equal(adminReply.status,201);
 const driverReplies=await appApi('/next_api/messages/replies?message_id='+message.data.data.id,'GET',undefined,cookie);assert.equal(driverReplies.status,200);assert.ok(driverReplies.data.data.some(r=>r.id===adminReply.data.data.id));
 const isolatedThread=await appApi('/next_api/messages','POST',{subject:'Other driver only',message_body:'Private synthetic message',recipient_type:'individual',recipient_user_id:222},adminCookie);assert.equal(isolatedThread.status,201);
 assert.equal((await appApi('/next_api/messages/replies?message_id='+isolatedThread.data.data.id,'GET',undefined,cookie)).status,404);
 assert.equal((await appApi('/next_api/messages/replies','POST',{parent_message_id:isolatedThread.data.data.id,reply_body:'Not allowed'},cookie)).status,404);
 checks.push('Real driver composing, sent-message inbox and management replies work; unrelated driver threads reject both reads and replies');
 const settings=await appApi('/next_api/chiron-settings?id='+newCompanyId,'PUT',{chiron_mode:'TEST',chiron_test_client_id:'synthetic-only-id',chiron_test_client_secret:'synthetic-only-secret',chiron_test_auth_url:'https://mow-acc.api.vlaanderen.be/oauth/token',chiron_test_api_url:'https://mow-acc.api.vlaanderen.be/chiron/taxirit'},adminCookie);
 assert.equal(settings.status,200);const stored=(await success('/companies?id=eq.'+newCompanyId,service))[0];assert.ok(stored.chiron_test_client_secret.startsWith('enc:v1:'));
 const safeSettings=await appApi('/next_api/chiron-settings?company_id='+newCompanyId,'GET',undefined,adminCookie);assert.equal(safeSettings.status,200);assert.equal(safeSettings.data.data.testCredentialsConfigured,true);assert.equal(JSON.stringify(safeSettings.data).includes('synthetic-only-secret'),false);
 assert.equal((await appApi('/next_api/chiron-settings?id='+newCompanyId,'PUT',{chiron_test_auth_url:'https://mow.api.vlaanderen.be/oauth/token'},adminCookie)).status,400);
 const testReady=await appApi('/next_api/test-trips/acceptance-test','POST',{company_id:1,driver_id:1,vehicle_id:1},adminCookie);assert.equal(testReady.status,409);assert.equal(testReady.data.errorCode,'CHIRON_NOT_ENABLED');
 assert.equal((await appApi('/next_api/test-trips/acceptance-test','POST',{company_id:1,driver_id:1,vehicle_id:1},cookie)).status,403);
 const retryReady=await appApi('/next_api/trips/retry-sync','POST',{trip_id:finished.id},adminCookie);assert.equal(retryReady.status,409);assert.equal(retryReady.data.errorCode,'CHIRON_NOT_ENABLED');
 checks.push('Reviewed Chiron routes replace disabled stubs, accept UI trip identifiers, encrypt credentials, reject wrong environments and preserve driver authorization');
 // Company archive and subscription acceptance runs only against synthetic records.
 await success('/companies?id=eq.'+newCompanyId,service,'PATCH',{address:'Synthetic customer address',subscription_status:'active'});
 const issuerCreated=await appApi('/next_api/companies','POST',{name:'Synthetic billing issuer',address:'Synthetic issuer address',vat_number:'BE0222222222',kbo_number:'0222222222',email:'issuer@example.invalid'},adminCookie);assert.equal(issuerCreated.status,201);const issuerId=issuerCreated.data.data.id;
 const billingPath='/next_api/subscription-billing?company_id='+newCompanyId;
 const initialBilling=await appApi(billingPath,'GET',undefined,adminCookie);assert.equal(initialBilling.status,200);assert.equal(initialBilling.data.data.profile,null);
 const saveIssuer=await appApi(billingPath,'POST',{action:'settings',expected:initialBilling.data.data.settings.updated_at,data:{issuer_company_id:issuerId,default_vat_bps:2100,invoice_prefix:'JDS',exchange_mode:'external_structured',exchange_provider:'Synthetic acceptance provider'}},adminCookie);assert.equal(saveIssuer.status,200);
 await success('/subscription_billing_settings?id=eq.1',service,'PATCH',{collection_iban:'BE68539007547034',collection_issuer_id:issuerId});
 const saveBilling=await appApi(billingPath,'POST',{action:'profile',expected:null,data:{enabled:true,net_cents:5000,vat_bps:2100,tax_category:'S',tax_reason:null,billing_day:31,next_invoice_date:'2026-01-31',due_days:14,reminder_days:7,billing_email:'billing@example.invalid',language:'fr'}},adminCookie);assert.equal(saveBilling.status,200);
 const invoiceRequest={action:'prepare',request_id:randomUUID()};const preparedBilling=await appApi(billingPath,'POST',invoiceRequest,adminCookie);assert.equal(preparedBilling.status,200);const subscriptionDoc=preparedBilling.data.data;assert.equal(subscriptionDoc.gross_cents,6050);assert.equal(subscriptionDoc.state,'prepared');assert.deepEqual(subscriptionDoc.bank_payment,{version:1,iban:'BE68539007547034',holder:'Synthetic billing issuer',reference:subscriptionDoc.document_number});
 assert.equal((await appApi(billingPath,'POST',invoiceRequest,adminCookie)).data.data.id,subscriptionDoc.id);
 const issuedBilling=await appApi(billingPath,'POST',{action:'issue',document_id:subscriptionDoc.id,exchange_reference:'SYNTHETIC-STRUCTURED-ACCEPTANCE'},adminCookie);assert.equal(issuedBilling.status,200);
 const paymentRequest={action:'payment',request_id:randomUUID(),document_id:subscriptionDoc.id,amount_cents:1000,payment_date:new Date().toISOString().slice(0,10),reference:'SYNTHETIC-BANK-REFERENCE',payment_method:'bank_transfer'};
 assert.equal((await appApi(billingPath,'POST',paymentRequest,adminCookie)).status,200);assert.equal((await appApi(billingPath,'POST',paymentRequest,adminCookie)).status,200);
 const statement=await appApi(billingPath,'GET',undefined,adminCookie);assert.equal(statement.data.data.posted_balance_cents,5050);assert.equal(statement.data.data.entries.length,2);
 assert.equal((await appApi('/next_api/company-portal/billing?company_id='+newCompanyId,'GET',undefined,companyCookie)).status,200);assert.equal((await appApi('/next_api/company-portal/billing?company_id='+newCompanyId,'POST',paymentRequest,companyCookie)).status,403);
 await denied('/subscription_documents',browser);await denied('/rpc/security_subscription_tick',browser,'POST',{});
 const pdfResponse=await fetch(appBase+billingPath+'&document_id='+subscriptionDoc.id,{headers:{Origin:appOrigin,Cookie:adminCookie},signal:AbortSignal.timeout(20000)});assert.equal(pdfResponse.status,200);assert.equal(Buffer.from(await pdfResponse.arrayBuffer()).subarray(0,5).toString(),'%PDF-');
 // Invoice-only checkout and first-service activation on real PostgREST. No external charge or mail.
 const gated=await onboardingApi('/next_api/company-portal/staff?company_id='+pending.company_id,'GET',undefined,onboardingCookie);assert.equal(gated.status,402);
 await psql(`BEGIN; SELECT id FROM companies WHERE id=${pending.company_id} FOR UPDATE; DO $$ BEGIN IF NOT EXISTS(SELECT FROM subscription_documents WHERE company_id=${pending.company_id} AND installment_number=1) THEN PERFORM security_prepare_subscription_invoice(${pending.company_id},1,'${randomUUID()}');END IF;END $$;COMMIT;`);
 const activationDoc=(await success('/subscription_documents?company_id=eq.'+pending.company_id+'&installment_number=eq.1',service))[0];assert.ok(activationDoc);
 await success('/rpc/security_invoice_email_issue',service,'POST',{p_source:'subscription',p_document:activationDoc.id,p_actor:1});
 const payToken=signInvoiceLink({v:1,source:'subscription',id:activationDoc.id,company:pending.company_id,expires:Date.now()+3600000},jwtSecret);
 const beforePay=await appApi('/next_api/invoice-payment','POST',{token:payToken,action:'review'});assert.equal(beforePay.status,200);assert.equal(Number(beforePay.data.data.balance_cents),27225);assert.deepEqual(Object.keys(beforePay.data.data).sort(),['balance_cents','collection','language','number']);
 assert.equal((await appApi('/next_api/invoice-payment','POST',{token:payToken+'x',action:'review'})).status,410);
 const checkout=await success('/rpc/security_invoice_checkout_begin',service,'POST',{p_source:'subscription',p_document:activationDoc.id,p_actor:1,p_live:false});
 await success('/rpc/security_invoice_checkout_state',service,'POST',{p_id:checkout.id,p_session:'cs_nativeInvoice',p_state:'open'});
 const settled={p_id:checkout.id,p_session:'cs_nativeInvoice',p_intent:'pi_nativeInvoice',p_charge:'ch_nativeInvoice',p_amount:27225,p_paid:new Date().toISOString()};
 await denied('/rpc/security_invoice_checkout_paid',browser,'POST',settled);
 await assert.rejects(psql("SELECT security_record_subscription_payment_v2('"+randomUUID()+"',"+activationDoc.id+",1,27225,current_date,'Synthetic competing bank','bank_transfer');"));
 assert.equal((await appApi('/next_api/subscription-billing?company_id='+pending.company_id,'POST',{action:'payment',request_id:randomUUID(),document_id:activationDoc.id,amount_cents:27225,payment_date:new Date().toISOString().slice(0,10),reference:'Synthetic competing bank transfer',payment_method:'bank_transfer'},adminCookie)).status,503);
 assert.equal((await success('/rpc/security_invoice_checkout_paid',service,'POST',settled)).allocation,'allocated');await success('/rpc/security_invoice_checkout_paid',service,'POST',settled);
 assert.equal((await success('/subscription_payments?invoice_id=eq.'+activationDoc.id,service)).length,1);
 assert.equal((await appApi('/next_api/invoice-payment','POST',{token:payToken,action:'review'})).data.data.balance_cents,0);
 assert.equal((await onboardingApi('/next_api/company-portal/staff?company_id='+pending.company_id,'GET',undefined,onboardingCookie)).status,200);
 assert.equal((await success('/subscription_documents?id=eq.'+activationDoc.id,service))[0].exchange_reference,null);
 checks.push('Native invoice payment capability exposes only one invoice, rejects tampering and browser settlement, preserves one receipt on retry, prevents competing bank payment and unlocks staff management after the first monthly invoice is fully paid');
 const archiveRequest={company_id:newCompanyId,action:'archive',request_id:randomUUID(),reason:'Synthetic archive acceptance'};assert.equal((await appApi('/next_api/company-lifecycle','POST',archiveRequest,adminCookie)).status,200);assert.ok((await success('/companies?id=eq.'+newCompanyId,service))[0].archived_at);assert.equal((await success('/subscription_billing_profiles?company_id=eq.'+newCompanyId,service))[0].enabled,false);assert.equal((await success('/subscription_documents?id=eq.'+subscriptionDoc.id,service)).length,1);
 assert.equal((await appApi('/next_api/company-portal?company_id='+newCompanyId,'GET',undefined,companyCookie)).status,401);
 assert.equal((await appApi('/next_api/company-lifecycle','POST',{company_id:newCompanyId,action:'restore',request_id:randomUUID(),reason:'Synthetic restoration'},adminCookie)).status,200);assert.equal((await success('/subscription_billing_profiles?company_id=eq.'+newCompanyId,service))[0].enabled,false);
 checks.push('Actual PostgreSQL and HTTP billing use exact cents, immutable issuance, idempotent payment, owner read-only statements and PDF; archive preserves history and restore does not resume billing');
 const emailCompany=await appApi('/next_api/companies','POST',{name:'Synthetic email signing',vat_number:'BE0222222222',kbo_number:'0222222222',email:'email-owner@example.invalid',password:appPassword},adminCookie);assert.equal(emailCompany.status,201);
 const emailCompanyId=emailCompany.data.data.id;
 await success('/companies?id=eq.'+emailCompanyId,service,'PATCH',{subscription_status:'active'});
 const emailOwner=(await success('/users?email=eq.email-owner@example.invalid',service))[0];
 const emailDraft=await appApi('/next_api/contracts','POST',{company_id:emailCompanyId,contract_number:'SYN-EMAIL-'+randomUUID(),contract_start_date:new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Brussels'}).format(new Date()),contract_duration_months:12,monthly_fee:50,language:'fr'},adminCookie);assert.equal(emailDraft.status,201);
 const emailContract=emailDraft.data.data,mailRequest=randomUUID();
 await success('/subscription_billing_profiles',service,'POST',{company_id:emailCompanyId,enabled:false,net_cents:1000,vat_bps:2100,tax_category:'S',billing_day:1,next_invoice_date:'2026-01-01',due_days:14,reminder_days:7,billing_email:'email-owner@example.invalid',language:'fr',updated_by:emailOwner.id});
 const emailBillingBefore=(await success('/subscription_billing_profiles?company_id=eq.'+emailCompanyId,service))[0];
 const mailClaims={v:1,company:emailCompanyId,contract:emailContract.id,owner:emailOwner.id,email:emailOwner.email,request:mailRequest,revision:emailContract.updated_at,digest:contractDigest(emailContract.contract_html_template),expires:Date.now()+72*3600000};
 const emailLink=issueContractEmailLink(mailClaims,jwtSecret);
 assert.equal((await appApi('/next_api/contracts/verify-token','POST',{signature_token:emailLink})).data.data.signed,false);
 assert.equal((await success('/contract_signatures?contract_id=eq.'+emailContract.id,service)).length,0);
 const changedLink=issueContractEmailLink({...mailClaims,digest:'0'.repeat(64)},jwtSecret);
 assert.equal((await appApi('/next_api/contracts/verify-token','POST',{signature_token:changedLink})).status,409);
 assert.equal((await appApi('/next_api/contracts/sign','POST',{signature_token:emailLink,signer_name:'Synthetic Owner',signer_position:'Director',consent:false})).status,400);
 const emailSignature={signature_token:emailLink,signer_name:'Synthetic Owner',signer_position:'Director',consent:true};
 const emailSigned=await appApi('/next_api/contracts/sign','POST',emailSignature);assert.equal(emailSigned.status,200);assert.equal(emailSigned.data.data.signed,true);assert.equal(emailSigned.data.data.confirmation_accepted,false);
 assert.equal((await appApi('/next_api/contracts/sign','POST',emailSignature)).status,200);
 assert.equal(emailSigned.data.data.billing_status,'review_required');
 assert.deepEqual((await success('/subscription_billing_profiles?company_id=eq.'+emailCompanyId,service))[0],emailBillingBefore);
 assert.equal((await success('/subscription_documents?company_id=eq.'+emailCompanyId,service)).length,0);
 assert.equal((await success('/subscription_billing_events?company_id=eq.'+emailCompanyId+'&action=eq.contract_billing_review_required',service)).length,1);
 const emailProof=(await success('/contract_signatures?contract_id=eq.'+emailContract.id,service));assert.equal(emailProof.length,1);assert.equal(emailProof[0].signer_email,emailOwner.email);assert.equal(emailProof[0].is_verified,false);assert.equal(emailProof[0].signature_method,'email_link');assert.equal(emailProof[0].email_link_evidence.contract_sha256,mailClaims.digest);
 await denied('/rpc/security_email_contract',browser,'POST',{});
 checks.push('Email contract links permit anonymous review and explicit signature only for the active invited owner and exact document; immutable evidence and HTTP retries preserve one simple signature without invoice delivery');
 const originalState=(await success('/trips?id=eq.'+finished.id,service))[0].chiron_sync_state;
 assert.ok(['CREATED','ERROR'].includes(originalState));
 const claimPath='/trips?id=eq.'+finished.id+'&chiron_sync_state=eq.'+originalState;
 const eventClaims=await Promise.all([success(claimPath,service,'PATCH',{chiron_sync_state:'START_SENT'}),success(claimPath,service,'PATCH',{chiron_sync_state:'START_SENT'})]);assert.equal(eventClaims.flat().length,1);
 assert.equal((await success('/trips?id=eq.'+finished.id,service))[0].price,22.55);await success('/trips?id=eq.'+finished.id,service,'PATCH',{chiron_sync_state:originalState});
 checks.push('Native conditional event claim permits only one concurrent sender without altering a locked trip price');
 const newPassword=randomBytes(24).toString('base64url');
 assert.equal((await appApi('/next_api/auth/account','POST',{action:'update_password',current_password:'incorrect',password:newPassword},cookie)).status,403);
 const changedAccount=await appApi('/next_api/auth/account','POST',{action:'update_password',current_password:appPassword,password:newPassword},cookie);assert.equal(changedAccount.status,200);
 assert.equal((await appApi('/next_api/auth/user','GET',undefined,cookie)).status,401);
 assert.equal((await success('/users?id=eq.2',service))[0].password===hash,false);
 checks.push('Self password change reauthenticates current password, saves the canonical hash and immediately invalidates the existing session');
 assert.equal((await appApi('/next_api/auth/logout','POST',{},adminCookie)).status,200);
 const logout=await appApi('/next_api/auth/logout','POST',{},cookie);assert.equal(logout.status,200);assert.ok(logout.response.headers.getSetCookie().every(c=>/Max-Age=0/.test(c)));
 assert.equal((await appApi('/next_api/trips','GET',undefined,undefined,access)).status,401);checks.push('Logout revokes existing access token against real PostgreSQL and clears cookies');
 checks.push(...await backupRestoreAcceptance({docker,source:database,image:images.postgres,prefix}));
 await docker(['stop',gateway],{timeout:30000});assert.equal((await appApi('/next_api/trips','GET',undefined,undefined,access)).status,503);checks.push('Actual app fails closed with 503 when real PostgREST rate storage is unavailable');
 console.log(JSON.stringify({candidateImage:acceptedImage||null,passed:checks.length,checks,images,engine:'Actual standalone Docker application + native PostgreSQL + official PostgREST',data:'Synthetic only; inferred schema, not Zoer authoritative',chiron_tested:false},null,2));
}catch(error){
 // Synthetic containers only: expose lock/state diagnostics, never credentials or row contents.
 try{console.error('Native acceptance database wait states:',await psql("SELECT coalesce(json_agg(json_build_object('pid',pid,'state',state,'wait_type',wait_event_type,'wait',wait_event,'blocking',pg_blocking_pids(pid),'query_prefix',left(query,160))),'[]'::json) FROM pg_stat_activity WHERE datname='jd_test' AND pid<>pg_backend_pid();"));}catch{}
 try{console.error('Native acceptance application log tail:',(await docker(['logs','--tail','30',application])).slice(-5000));}catch{}
 throw error;
}finally {
 if(schemaExportWork)fs.rmSync(schemaExportWork,{recursive:true,force:true});
 // Only remove resources whose cryptographically random task-specific names we created.
 for(const name of [application,gateway,database])await docker(['rm','--force','--volumes',name],{timeout:20000}).catch(()=>{});
 if(!acceptedImage)await docker(['image','rm','--force',appImage],{timeout:20000}).catch(()=>{});
 for(const name of [front,network])await docker(['network','rm',name],{timeout:20000}).catch(()=>{});
}
