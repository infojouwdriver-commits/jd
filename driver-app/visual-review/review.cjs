/* Visual QA only. These fixtures are not imported by Expo Router or included in the APK. */
const esbuild=require('esbuild');const {chromium}=require('playwright');const fs=require('node:fs');const http=require('node:http');const path=require('node:path');const assert=require('node:assert/strict');
const output=path.resolve('build/visual-review');fs.mkdirSync(output,{recursive:true});
const session=`import{useState}from'react';const profile={driver:{id:1,full_name:'Demo Driver',current_vehicle_id:3,company_id:9},company:{id:9,name:'JOUW DRIVER · DEMO'}};export function useSession(){return {profile,error:'',busy:false,position:{lat:50.85,lon:4.35,timestamp:Date.now(),accuracy:5},actionGate:{acquire:()=>true,release:()=>{}},blockLogout:false}};export function useTrip(){const [startAddress,setStartAddress]=useState(''),[endAddress,setEndAddress]=useState(''),[startSelection,setStartSelection]=useState(null),[endSelection,setEndSelection]=useState(null);return {startAddress,endAddress,startSelection,endSelection,setStartAddress:v=>{setStartAddress(v);setStartSelection(null)},setEndAddress:v=>{setEndAddress(v);setEndSelection(null)},selectStart:v=>{setStartAddress(v.label);setStartSelection(v)},selectEnd:v=>{setEndAddress(v.label);setEndSelection(v)},price:'15',setPrice:()=>{},platform:'INTERNAL',payment:'card',trip:new URLSearchParams(location.search).get('screen')==='active'?{key:'demo',proposedPrice:18.4,paymentMethod:'card',meter:{distanceKm:5.2},navigationDestination:{lat:50.86,lon:4.37},startAddress:'Demo start',endAddress:'Demo destination'}:null,seconds:742,background:true,ready:true,pending:0,vehicles:[{id:3,brand:'Škoda',model:'Superb',plate_number:'DEMO'}],changeVehicle:async()=>{},busy:false}};`;
const message={id:5,subject:'رسالة تجريبية · Demo message',message_body:'بيانات توضيحية لا تتصل بالإدارة الحقيقية.',is_read:false};
const fixtures={session,push:`export function usePush(){return {enabled:false,busy:false,error:false,supported:false,paused:true,testState:'idle'}};`,inbox:`export function useInbox(){return {messages:${JSON.stringify([message])},notifications:[{id:3,title:'إشعار تجريبي',message:'محتوى توضيحي للمراجعة البصرية فقط.',is_read:false}],unreadNotifications:1,unreadMessages:1,busy:false,refresh:async()=>{},readMessage:async()=>{},readNotification:async()=>{}}};`,api:`export const driverApi={billingNotice:async()=>new URLSearchParams(location.search).get('scenario')==='billing'?{notice_key:'synthetic:1',company_id:9}:null,replies:async()=>[{id:8,sender_type:'admin',sender_name:'Demo support',reply_body:'Synthetic reply'}],sendMessage:async()=>({}),account:async()=>({email:'demo@example.invalid',email_verification_available:false}),history:async()=>{const scenario=new URLSearchParams(location.search).get('scenario');if(scenario==='error')throw Error('Synthetic failure');if(scenario==='loading')return new Promise(()=>{});return {trips:scenario==='empty'?[]:[{id:701,start_time:'2026-10-15T08:00:00Z',end_time:'2026-10-15T08:12:00Z',start_address:'Demo start',end_address:'Demo destination',price:18.4,distance:5.2,duration:12,chiron_sync_state:null}],next_offset:null}}};`,secure:`export async function getItemAsync(key){return localStorage.getItem(key)};export async function setItemAsync(key,value){localStorage.setItem(key,value)}`,router:`import {useEffect}from'react';export const router={push:route=>{location.href='/?screen='+route.slice(1)}};export function useFocusEffect(callback){useEffect(callback,[callback])}`,async:`export class AsyncLocalStorage{getStore(){return undefined}run(_v,fn){return fn()}}`,map:`import React from'react';import{View,Text}from'react-native';export default function Map({previewStart,initialDestination,onPreview,fullScreen,navigationDestination,onRouteStatus}){React.useEffect(()=>{if(fullScreen&&navigationDestination)onRouteStatus?.('ready')},[Boolean(fullScreen),navigationDestination,onRouteStatus]);React.useEffect(()=>{if(previewStart&&initialDestination&&onPreview)onPreview({start:previewStart,end:initialDestination,route:{distanceMeters:6300,durationSeconds:780,coordinates:[]}})},[previewStart,initialDestination,onPreview]);return <View style={{...(fullScreen?{flex:1}:{height:300,borderRadius:22}),backgroundColor:'#1b3543',justifyContent:'center'}}><Text style={{color:'#a3bdc9',textAlign:'center'}}>خريطة توضيحية للاختبار · Map fixture</Text></View>}`};
require('./portal-parity.cjs').fixtures(fixtures);
require('./shifts.cjs').fixtures(fixtures);
fixtures.location=`const scenario=new URLSearchParams(location.search).get('gps');
export const Accuracy={High:4};
export async function hasServicesEnabledAsync(){return scenario!=='off'}
export async function getForegroundPermissionsAsync(){return {granted:scenario!=='denied'}}
export async function requestForegroundPermissionsAsync(){return {granted:scenario!=='denied'}}
export async function getLastKnownPositionAsync(){return null}
export async function getCurrentPositionAsync(){if(scenario==='unavailable')throw Error('GPS unavailable');return {timestamp:Date.now(),coords:{latitude:50.85001,longitude:4.35002,accuracy:scenario==='inaccurate'?100:5}}}`;
fixtures.files=`export const Paths={document:'qa'};export class File{constructor(){}get exists(){return false}get size(){return 0}write(){}textSync(){return ''}}`;
fixtures.api=fixtures.api.replace('export const driverApi={','export const driverApi={tariffs:async()=>({company_id:2,tariffs:[{code:"T1",name:"Standard"},{code:"T2",name:"Airport"},{code:"T3",name:"Night"}]}),tariffQuote:async(code)=>({price:code==="T2"?29.5:18.4,token:"synthetic-quote"}),billingNotice:async()=>new URLSearchParams(location.search).get(\'scenario\')===\'billing\'?{notice_key:\'synthetic:1\',company_id:9}:null,');
(async()=>{
 const entry=path.join(output,'entry.tsx');fs.writeFileSync(entry,`import React from'react';import{createRoot}from'react-dom/client';import{SafeAreaProvider}from'react-native-safe-area-context';import{PreferencesProvider}from'../../src/experience/preferences';import{NavigationBar}from'../../src/experience/NavigationBar';import{View}from'react-native';import{ActivityProvider}from'../../src/experience/activity-state';import {JourneyLoading,WelcomeHeader} from'../../src/experience/JourneyLoading';import WelcomeScreen,{useWelcomeSettings} from'../../src/experience/WelcomeScreen';import {ShiftProvider} from'../../src/experience/shift-state';import Shifts from'../../src/experience/Shifts';import Settings from'../../src/experience/Settings';import Revenues from'../../src/experience/Revenues';import Home from'../../src/experience/Home';import Account from'../../src/experience/Account';import ActiveTrip from'../../src/experience/ActiveTrip';import Trips from'../../src/experience/Trips';import Messages from'../../src/experience/Messages';import Notifications from'../../src/experience/Notifications';const Startup=()=> <JourneyLoading fullScreen label="جارٍ فتح مساحة السائق"/>;const Welcome=()=> <WelcomeScreen settings={useWelcomeSettings()} onContinue={()=>{location.href='/?screen=home'}}/>;const screens={shifts:Shifts,startup:Startup,welcome:Welcome,home:Home,account:Account,settings:Settings,revenues:Revenues,active:ActiveTrip,newtrip:ActiveTrip,trips:Trips,messages:Messages,notifications:Notifications};const Screen=screens[new URLSearchParams(location.search).get('screen')]||Home;createRoot(document.getElementById('root')).render(<SafeAreaProvider><PreferencesProvider><ActivityProvider><ShiftProvider><View style={{flex:1,height:'100%'}}><View style={{flex:1,minHeight:0}}><Screen/></View>{!['startup','welcome','active','home'].includes(new URLSearchParams(location.search).get('screen'))&&<NavigationBar active={new URLSearchParams(location.search).get('screen')==='home'?'index':new URLSearchParams(location.search).get('screen')||'index'} unreadMessages={1} onNavigate={name=>{location.href='/?screen='+(name==='index'?'home':name)}}/>}</View></ShiftProvider></ActivityProvider></PreferencesProvider></SafeAreaProvider>);`);
 await esbuild.build({entryPoints:[entry],bundle:true,outdir:output,platform:'browser',format:'iife',jsx:'automatic',define:{global:'globalThis','process.env.NODE_ENV':'"development"','__DEV__':'true','process.env.EXPO_OS':'"web"','process.env':'{}'},resolveExtensions:['.web.tsx','.tsx','.web.ts','.ts','.web.jsx','.jsx','.web.js','.js','.json'],loader:{'.js':'jsx','.ttf':'file','.png':'file','.jpg':'file'},alias:{'react-native':'react-native-web'},plugins:[{name:'isolated-synthetic-fixtures',setup(b){for(const [filter,name]of [[/^\.\/receipt$/,'receipt'],[/^\.\/push$/,'push'],[/node:async_hooks/,'async'],[/\/session$|^\.\/session$/,'session'],[/^\.\/inbox$/,'inbox'],[/^\.\.\/api$|^\.\/api$/,'api'],[/^\.\.\/DriverMap$/,'map'],[/^expo-location$/,'location'],[/expo-file-system/,'files'],[/expo-secure-store/,'secure'],[/^expo-router$/,'router']])b.onResolve({filter},()=>({path:name,namespace:'qa'}));b.onLoad({filter:/.*/,namespace:'qa'},args=>({contents:fixtures[args.path],loader:'jsx',resolveDir:process.cwd()}));}}]});
 fs.writeFileSync(path.join(output,'index.html'),'<meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0;background:#0d252e}#root{height:100vh;display:flex;flex-direction:column}*{box-sizing:border-box;scrollbar-width:thin;scrollbar-color:#537680 transparent}*:focus-visible{outline:2px solid #537680;outline-offset:3px}</style><div id="root"></div><script src="entry.js"></script>');
 const server=http.createServer((request,response)=>{const filename=path.join(output,path.basename(new URL(request.url,'http://localhost').pathname)||'index.html');if(!fs.existsSync(filename)){response.writeHead(404).end();return;}const ext=path.extname(filename);response.setHeader('Content-Type',ext==='.js'?'text/javascript':ext==='.ttf'?'font/ttf':ext==='.png'?'image/png':ext==='.jpg'?'image/jpeg':'text/html');response.end(fs.readFileSync(filename));});await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:412,height:915},deviceScaleFactor:1,reducedMotion:'reduce'});const errors=[];page.on('pageerror',error=>errors.push(error.message));const origin=`http://127.0.0.1:${server.address().port}`;let addressRequests=0,reverseRequests=0;const addressFixture={features:[{type:'Feature',geometry:{type:'Point',coordinates:[4.5,50.9]},properties:{name:'Demo further',countrycode:'BE'}},{type:'Feature',geometry:{type:'Point',coordinates:[4.351,50.851]},properties:{name:'Demo nearest',countrycode:'BE'}},{type:'Feature',geometry:{type:'Point',coordinates:[4.9,52.38]},properties:{name:'Demo Netherlands',countrycode:'NL'}},{type:'Feature',geometry:{type:'Point',coordinates:[-0.1,51.5]},properties:{name:'Demo unsupported',countrycode:'GB'}}]};await page.route('**/*',route=>{if(route.request().url().startsWith('https://photon.komoot.io/api/')){addressRequests++;return route.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify(addressFixture)});}if(route.request().url().startsWith('https://photon.komoot.io/reverse?')){reverseRequests++;return route.fulfill({status:reverseRequests===2?503:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({features:[addressFixture.features[1]]})});}return route.request().url().startsWith(origin+'/')?route.continue():route.abort();});
 try{
 for(const screen of ['home','active','trips','revenues','messages','notifications','account','settings']){await page.goto(origin+'/?screen='+screen);await page.waitForTimeout(500);await page.screenshot({path:path.join(output,screen+'-ar-dark.png')});assert.ok((await page.locator('body').innerText()).trim().length>40,screen+' must render');}

 await page.setViewportSize({width:360,height:640});
 await page.goto(origin+'/?screen=active');
 const liveMap=page.getByTestId('active-trip-full-map');
 const finish=liveMap.getByRole('button',{name:'إنهاء الرحلة وحفظها',exact:true});
 await finish.waitFor();
 assert.ok((await liveMap.boundingBox()).height>=639);
 const finishBox=await finish.boundingBox();
 assert.ok(finishBox.y+finishBox.height<=640,'Ride completion stays visible over a narrow Mapbox viewport');
 await liveMap.getByRole('button',{name:'تفاصيل الرحلة',exact:true}).click();
 await page.getByRole('textbox',{name:'السعر المتفق عليه (€)',exact:true}).waitFor();
 await page.getByRole('button',{name:'إغلاق',exact:true}).click();
 await finish.waitFor();
 await page.screenshot({path:path.join(output,'active-ar-dark-360.png')});
 await page.setViewportSize({width:412,height:915});

 await page.goto(origin+'/?screen=home&scenario=billing');await page.getByText('تذكير لاشتراك الشركة',{exact:true}).waitFor();await page.getByRole('button',{name:'فهمت، متابعة العمل',exact:true}).click();await page.getByText('تذكير لاشتراك الشركة',{exact:true}).waitFor({state:'detached'});assert.equal(await page.getByText('تذكير لاشتراك الشركة',{exact:true}).count(),0);
 // Real shared navigation, content recovery states, and the opt-in controls.
 await page.goto(origin+'/?screen=home');
 await page.getByTestId('map-menu').click();await page.screenshot({path:path.join(output,'drawer-ar.png')});
 await page.getByRole('button',{name:/فتح الإشعارات/}).click();await page.getByText('تنبيهات الهاتف',{exact:true}).waitFor();await page.getByTestId('nav-trips').click();await page.getByText('#701',{exact:true}).waitFor();
 assert.equal(await page.getByTestId('nav-trips').getAttribute('aria-selected'),'true');
 await page.getByTestId('nav-messages').click();
 await page.getByRole('button',{name:'رسالة تجريبية · Demo message',exact:true}).click();
 await page.getByText('Synthetic reply',{exact:true}).waitFor();
 assert.equal(await page.getByRole('textbox').count(),1,'Thread exposes the existing reply composer');
 await page.getByRole('textbox').fill('Synthetic response');
 await page.getByRole('button',{name:'إرسال',exact:true}).click();
 await page.waitForTimeout(150);assert.equal(await page.getByRole('textbox').inputValue(),'');
 await page.goto(origin+'/?screen=notifications');
 await page.getByText(/تنبيهات الهاتف موقوفة مؤقتًا/).waitFor();
 assert.equal(await page.getByRole('button',{name:'تفعيل تنبيهات الهاتف',exact:true}).count(),0);
 for(const scenario of ['loading','empty','error']){
  await page.goto(origin+'/?screen=trips&scenario='+scenario);await page.waitForTimeout(300);
  await page.screenshot({path:path.join(output,'trips-'+scenario+'-ar-dark.png')});
  assert.equal(await page.getByText('#701',{exact:true}).count(),0,'No fabricated history during '+scenario);
  if(scenario==='loading')await page.getByText('جارٍ التحميل',{exact:true}).waitFor();if(scenario==='empty')await page.getByText('لا توجد رحلات تطابق هذه الفلاتر.',{exact:true}).waitFor();if(scenario==='error')assert.equal(await page.getByRole('alert').count(),1);
 }
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto(origin+'/?screen=home');await page.waitForTimeout(650);
 await page.getByTestId('shift-control').click(); const vehicle=page.getByTestId('route-vehicle');
 const moving=await vehicle.evaluate(el=>getComputedStyle(el).transform);
 await page.waitForTimeout(550);assert.notEqual(await vehicle.evaluate(el=>getComputedStyle(el).transform),moving,'Enabled route art animates');
 await page.goto(origin+'/?screen=settings');await page.getByRole('radio',{name:'تقليل الحركة',exact:true}).click();
 await page.getByTestId('nav-index').click();await page.getByTestId('shift-control').click();await page.waitForTimeout(400);
 const still=await page.getByTestId('route-vehicle').evaluate(el=>getComputedStyle(el).transform);
 await page.waitForTimeout(450);assert.equal(await page.getByTestId('route-vehicle').evaluate(el=>getComputedStyle(el).transform),still,'User motion-off is static');
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto(origin+'/?screen=settings');await page.getByRole('radio',{name:'حركات خفيفة',exact:true}).click();
 await page.getByTestId('nav-index').click();await page.getByTestId('shift-control').click();await page.waitForTimeout(400);
 const reduced=await page.getByTestId('route-vehicle').evaluate(el=>getComputedStyle(el).transform);
 await page.waitForTimeout(450);assert.equal(await page.getByTestId('route-vehicle').evaluate(el=>getComputedStyle(el).transform),reduced,'OS reduced motion overrides the user animation preference');
 await page.goto(origin+'/?screen=newtrip&gps=denied');
 const manual=page.getByRole('textbox',{name:'من أين؟',exact:true});
 await manual.fill('Demo street');
 assert.equal(addressRequests,0,'The debounce suppresses requests while typing');
 await page.getByRole('button',{name:'Demo nearest',exact:true}).waitFor();
 assert.equal(addressRequests,1);
 assert.equal(await page.getByRole('button',{name:/Demo (nearest|further)/}).first().getAttribute('aria-label'),'Demo nearest');
 assert.equal(await page.getByRole('button',{name:'Demo Netherlands',exact:true}).count(),1);
 assert.equal(await page.getByRole('button',{name:'Demo unsupported',exact:true}).count(),0);
 await page.getByRole('button',{name:'Demo nearest',exact:true}).click();
 await page.getByText('العنوان مرتبط بالخريطة',{exact:true}).waitFor();
 assert.equal(await manual.inputValue(),'Demo nearest');
 await page.screenshot({path:path.join(output,'addresses-ar-dark.png')});
 await manual.fill('Changed manually');
 assert.equal(await page.getByText('العنوان مرتبط بالخريطة',{exact:true}).count(),0);
 assert.equal(reverseRequests,0,'No reverse lookup without permission');
 const locate=page.getByRole('button',{name:'استخدم موقعي الحالي للانطلاق',exact:true});
 const pickup=page.getByRole('textbox',{name:'من أين؟',exact:true});
 await page.goto(origin+'/?screen=newtrip');
 await locate.waitFor();

 const inputBox=await pickup.boundingBox(), locateBox=await locate.boundingBox();
 assert.ok(locateBox.y>=inputBox.y+inputBox.height&&locateBox.y-inputBox.y-inputBox.height<=14&&locateBox.width>150,'Labeled GPS action remains directly below the RTL pickup field');
 await page.waitForFunction(()=>document.querySelector('input[aria-label="من أين؟"]')?.value==='Demo nearest');
 assert.equal(reverseRequests,1,'An authorized pickup resolves once without a tap');
 await page.screenshot({path:path.join(output,'pickup-gps-ar-dark.png')});
 const destination=page.getByRole('textbox',{name:'إلى أين؟',exact:true});
 await destination.fill('Demo destination');
 await page.getByRole('button',{name:'ابحث عن العنوان',exact:true}).last().click();
 await page.getByRole('button',{name:'Demo further',exact:true}).click();
 await page.getByRole('button',{name:'T2 · Airport',exact:true}).click();
 assert.equal(await page.getByRole('button',{name:/إعادة تحميل التعرفات|إعادة المحاولة/}).count(),0,'Loaded tariffs need no refresh control');
 await page.getByText(/29[,.٫]50|٢٩٫٥٠/).waitFor();
 await page.screenshot({path:path.join(output,'classic-digital-ar-dark.png')});

 await pickup.fill('Manual pickup');assert.equal(await pickup.inputValue(),'Manual pickup');
 await locate.click();await page.getByText('تعذّر العثور على عنوان.',{exact:false}).waitFor();
 assert.equal(await pickup.inputValue(),'50.85001, 4.35002');
 for(const [mode,message] of [['off','فعّل خدمات الموقع'],['denied','اسمح بالوصول'],['unavailable','تعذّر تحديد الموقع'],['inaccurate','دقة الموقع غير كافية']]){
  await page.goto(origin+'/?screen=newtrip&gps='+mode);
  await locate.click();await page.getByText(message,{exact:false}).waitFor();
  assert.equal(await pickup.inputValue(),'');
 }
 assert.equal(reverseRequests,2,'Unavailable GPS must not reach the address provider');
 await page.goto(origin+'/?screen=settings');
 await page.getByRole('button',{name:'كلمة المرور',exact:true}).click();
 const secret=page.getByLabel('كلمة المرور الحالية',{exact:true});await secret.fill('Synthetic-password-only');
 assert.equal(await secret.evaluate(el=>el.type),'password');
 await page.getByRole('button',{name:'إظهار كلمة المرور',exact:true}).first().click();assert.equal(await secret.evaluate(el=>el.type),'text');assert.equal(await secret.getAttribute('autocapitalize'),'none');assert.equal(await secret.inputValue(),'Synthetic-password-only');
 await page.getByRole('button',{name:'إخفاء كلمة المرور',exact:true}).click();assert.equal(await secret.evaluate(el=>el.type),'password');
 await page.getByRole('radio',{name:'Français',exact:true}).click();
await page.getByRole('radio',{name:'Clair',exact:true}).click();await page.waitForTimeout(300);assert.match(await page.locator('body').innerText(),/Préférences/);await page.screenshot({path:path.join(output,'account-fr-light.png')});await page.reload();await page.getByText('Préférences',{exact:true}).waitFor();assert.equal(JSON.parse(await page.evaluate(()=>localStorage.getItem('jd-ui-preferences-v1'))).theme,'light');await page.setViewportSize({width:360,height:800});await page.goto(origin+'/?screen=home');await page.getByTestId('map-menu').waitFor();await page.getByTestId('map-theme').click();await page.getByTestId('map-theme').click();await page.screenshot({path:path.join(output,'home-fr-light-360.png')});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),360,'No horizontal page overflow at narrow width');

 for(const [language,heading] of [['English','Preferences'],['Nederlands','Voorkeuren']]){
  await page.goto(origin+'/?screen=settings');await page.getByRole('radio',{name:language,exact:true}).click();await page.getByText(heading,{exact:true}).waitFor();
  await page.getByTestId('nav-index').click();await page.waitForTimeout(250);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),360);
  await page.screenshot({path:path.join(output,'home-'+(language==='English'?'en':'nl')+'-light-360.png')});
 }
 await require('./portal-parity.cjs').run(page,origin,output);
 await require('./shifts.cjs').run(page,origin,output);
 await require('./reliability-motion.cjs').run(page,origin,output);
 await require('./welcome.cjs').run(page,origin,output);
 const videoContext=await browser.newContext({viewport:{width:412,height:915},reducedMotion:'no-preference',recordVideo:{dir:path.join(output,'motion-video'),size:{width:412,height:915}}});
 const motionPage=await videoContext.newPage();await motionPage.route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort());
 await motionPage.goto(origin+'/?screen=home');await motionPage.waitForTimeout(700);
 await motionPage.screenshot({path:path.join(output,'home-motion-ar-dark.png')});await motionPage.waitForTimeout(7200);
 const video=motionPage.video();await videoContext.close();await video.saveAs(path.join(output,'driver-home-motion.webm'));
assert.deepEqual(errors,[],'No runtime render errors');fs.writeFileSync(path.join(output,'result.json'),JSON.stringify({status:'passed',shifts:{explicitReadings:true,pauseResume:true,persistentRetry:true,tripLink:true,dutchPdf:true,recordStatus:true,activeTripGuard:true},screenshots:fs.readdirSync(output).filter(name=>name.endsWith('.png')).length,reliabilityMotion:{homeVehicleRemoved:true,settingsVehicleLink:true,missingServerVsOffline:true,startupLoading:true,reducedMotion:true,pushPaused:true},portalParity:{profile:true,vehicleSelection:true,activeTripGuard:true,filters:true,pagination:true,staleRequests:true,invoiceButtons:true,revenue:true},locales:['ar','fr','en','nl'],navigation:true,messageReply:true,pushPausedUI:true,passwordVisibility:true,narrowOverflow:false,historyStates:['loading','empty','error'],motion:{enabled:true,userOff:true,systemReduced:true},addressSearch:{debouncedSuggestions:true,crossBorder:true,permissionAwarePickup:true,nearestFirst:true,editingClearsSelection:true},preferencePersistence:true,network:'local page and intercepted synthetic geocoder fixtures only',scope:'React Native Web visual review; not a native Mapbox or physical-device acceptance'},null,2));
 }catch(error){console.error('Synthetic render errors:',errors);await page.screenshot({path:path.join(output,'qa-failure.png')});throw error;}finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exit(1);});
