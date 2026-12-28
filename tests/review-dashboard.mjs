// Browser fixtures exercise shipped UI only; native tests separately validate database/authentication.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import {randomBytes} from 'node:crypto';
const {chromium}=await import(pathToFileURL(process.env.UI_PLAYWRIGHT_PATH).href);
const base='http://127.0.0.1:3010';
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','3010'],{env:{...process.env,NODE_ENV:'production',APP_ORIGIN:base,JWT_SECRET:randomBytes(48).toString('hex'),POSTGREST_URL:'http://127.0.0.1:39999',POSTGREST_SCHEMA:'public',SCHEMA_USER:'browser',SCHEMA_ADMIN_USER:'service',NEXT_TELEMETRY_DISABLED:'1'},stdio:['ignore','pipe','pipe']});
let browser;const checks=[];
try {
 let ready=false;for(let i=0;i<60;i++){try{ready=(await fetch(base+'/login')).ok;}catch{}if(ready)break;await new Promise(resolve=>setTimeout(resolve,500));}assert.ok(ready);
 browser=await chromium.launch({headless:true});
 for(const [name,viewport]of [['desktop',{width:1280,height:900}],['mobile',{width:390,height:844}]]){
  const context=await browser.newContext({viewport,serviceWorkers:'block'});
  await context.addInitScript(()=>{localStorage.setItem('driver_language','ar');localStorage.setItem('gdpr_cookie_consent',JSON.stringify({version:'1.0',timestamp:new Date().toISOString(),categories:{essential:true,analytics:false,marketing:false}}));});
  await context.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.hostname==='api.mapbox.com' && url.pathname.includes('/tiles/'))return route.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a5WQAAAAASUVORK5CYII=','base64')});
    return url.origin===base?route.continue():route.abort();
  });
  const accountPosts=[],tripRequests=[],created=[],cbeLookups=[],pricingWrites=[],chironWrites=[],connectionTests=[];let loggedIn=true,currentUserType='admin',chironTests=0,productionKeyConfigured=true;
  await context.route(base+'/next_api/**',async route=>{
   const request=route.request(),url=new URL(request.url());let data=[],status=200;
   if(url.pathname==='/next_api/auth/user'){if(!loggedIn){status=401;}else data=currentUserType==='admin'?{sub:'9001',email:'admin@example.invalid',isAdmin:true,userType:'admin',role:'browser'}:{sub:'9003',email:'company@example.invalid',isAdmin:false,userType:'company',role:'browser'};}
   else if(url.pathname==='/next_api/auth/account'){
    if(request.method()==='GET')data={email_verification_available:false};
    else{accountPosts.push(request.postDataJSON());data={updated:true,sign_in_required:true};}
   }
   else if(url.pathname==='/next_api/auth/logout'){loggedIn=false;data=true;}
   else if(url.pathname==='/next_api/chiron-settings/test'){const check=request.postDataJSON();connectionTests.push(check);data={mode:check.mode,connected:true};}
   else if(url.pathname==='/next_api/chiron-settings'){
    if(request.method()==='PUT'){chironWrites.push(request.postDataJSON());data={id:1};}
    else data={id:1,name:'Company One',chiron_mode:'TEST',transmissionEnabled:true,productionEnabled:false,testCredentialsConfigured:true,productionCredentialsConfigured:productionKeyConfigured,testKeyConfigured:true,productionKeyConfigured,chiron_test_client_id:'synthetic-test-id',chiron_prod_client_id:'synthetic-production-id'};
   }
   else if(url.pathname==='/next_api/companies/cbe'){
    cbeLookups.push(request.postDataJSON());
    if(cbeLookups.length===1)status=503;
    data={kbo_number:'0314595348',name:'Synced Registry Company',address:'Rue Exemple 1, 1000 Bruxelles',status:'AC',environment:'test'};
   }
   else if(url.pathname==='/next_api/companies/onboarding'){
    created.push(request.postDataJSON());
    status=created.length===1?503:201;
    data={company_id:3,driver_id:12,vehicle_id:22};
   }
   else if(url.pathname==='/next_api/companies'){
    if(request.method()==='PUT'){pricingWrites.push(request.postDataJSON());data={id:1,...pricingWrites.at(-1)};}
    else data=[{id:1,name:'Company One',vat_number:'BE0000000001',kbo_number:'0000000001',chiron_mode:'TEST'},{id:2,name:'Company Two',vat_number:'BE0000000002',kbo_number:'0000000002',chiron_mode:'TEST'}];
   }
   else if(url.pathname==='/next_api/company-directory'){const kind=url.searchParams.get('kind');data={rows:kind==='companies'?[{id:1,name:'Company One',vat_number:'BE0000000001',kbo_number:'0000000001',chiron_mode:'TEST',subscription_status:'active'}]:kind==='drivers'?[{id:11,full_name:'Synthetic Driver',company_id:1}]:[{id:21,brand:'Synthetic',model:'Car',plate_number:'SYN-101',company_id:1}],total:1,active:1,suspended:0,offset:0,limit:25};}
   else if(url.pathname==='/next_api/trips'){tripRequests.push(url.searchParams);data=[{id:101,start_time:'2026-10-12T08:00:00Z',end_time:'2026-10-12T08:10:00Z',price:12,status:'completed',company_name:'Company One',driver_name:'Synthetic Driver',vehicle_plate_number:'SYN-101',locked_after_completion:true}];}
   else if(url.pathname==='/next_api/fleet')data=[{driver_id:11,driver_name:'Synthetic Driver',company_id:1,company_name:'Company One',vehicle_id:21,plate_number:'SYN-101',shift_active:true,sharing_enabled:true,latitude:50.8503,longitude:4.3517,accuracy_m:8,last_update:'2026-10-13T18:00:00Z',work_status:'available'},{driver_id:12,driver_name:'Off Shift Driver',company_id:1,company_name:'Company One',vehicle_id:null,plate_number:null,shift_active:false,sharing_enabled:false,latitude:null,longitude:null,accuracy_m:null,last_update:null,work_status:'off_shift'}];
   else if(url.pathname==='/next_api/company-portal')data={company:{id:1,name:'Company One',email:'company@example.invalid',phone:'',subscription_status:'active'},companies:[{id:1,name:'Company One'}],membership_role:'owner',can_manage_fleet:true,can_view_billing:true,can_manage_staff:true,drivers:[],vehicles:[],drivers_total:0,vehicles_total:0,summary:{drivers:0,vehicles:0,active_vehicles:0}};
   else if(url.pathname==='/next_api/drivers')data=[{id:11,full_name:'Synthetic Driver',company_id:1}];
   else if(url.pathname==='/next_api/vehicles')data=[{id:21,brand:'Synthetic',model:'Car',plate_number:'SYN-101',company_id:1}];
   else if(url.pathname==='/next_api/test-trips/acceptance-test'){
    chironTests++;
    data={success:true,totalMessages:10,successCount:10,failedCount:0,results:Array.from({length:10},(_,i)=>({ritnummer:'TEST-synthetic-'+Math.floor(i/2),sequence:i+1,messageType:i%2?'aankomst':'vertrek',success:true,httpStatus:200}))};
   }
   else if(url.pathname==='/next_api/companies/1/pricing'){
    const settings={base_rate_per_km:0,base_rate_per_minute:.5,minimum_fare:10.75,airport_surcharge:0,night_surcharge_percentage:0,peak_hour_surcharge_percentage:0,night_start_hour:22,night_end_hour:6,peak_hours:[{start:'07:00',end:'09:00'},{start:'17:00',end:'19:00'}]};
    if(request.method()==='PUT'){pricingWrites.push(request.postDataJSON());data={id:1,name:'Company One',tariffs:pricingWrites.at(-1).tariffs,revision:1};}
    else data={id:1,name:'Company One',revision:0,tariffs:[{code:'T1',name:'Standard',description:'',starts_on:'2026-01-01',enabled:true,base_fee:10.75,settings}]};
   }
   await route.fulfill({status,contentType:'application/json',body:JSON.stringify(status===401?{success:false,errorCode:'TOKEN_MISSING'}:status>=500?{success:false,errorMessage:'Synthetic failure'}:{success:true,data})});
  });
  const page=await context.newPage(),errors=[];page.on('pageerror',error=>errors.push(error.message));
  fs.mkdirSync('review',{recursive:true});
  await page.goto(base+'/dashboard');
  const search=page.getByLabel('البحث في أقسام الإدارة');
  await search.waitFor();
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:'review/admin-'+name+'.png',fullPage:true});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.getByRole('button',{name:'الفواتير والأسعار',exact:true}).click();
  await page.getByRole('link',{name:/الأسعار والعروض/}).waitFor();
  await search.fill('Chiron');
  assert.equal(await page.locator('main section a').count(),2);
  await search.fill('السائقون');
  await page.locator('main section a[href="/admin/drivers"]').waitFor();
  await context.close();
 }
} finally {await browser?.close();server.kill('SIGTERM');}
