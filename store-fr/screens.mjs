import {sign} from 'node:crypto';
const {key, key_id, issuer_id} = JSON.parse(process.env.IOS_SIGNING_JSON);
const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
const origin = 'https://api.appstoreconnect.apple.com';
const version = process.env.JD_IOS_BUILD_NUMBER;
async function api(path,method='GET',body) {
  const now = Math.floor(Date.now() / 1000);
  const header = encode({alg:'ES256', kid:key_id, typ:'JWT'});
  const payload = encode({iss:issuer_id, iat:now, exp:now+120, aud:'appstoreconnect-v1'});
  const message = header + '.' + payload;
  const signature = sign('sha256', Buffer.from(message), {key, dsaEncoding:'ieee-p1363'}).toString('base64url');
  const url = new URL(path, origin);

  const response = await fetch(url, {
    method,body:body?JSON.stringify(body):undefined,headers:{'Content-Type':'application/json',Authorization:'Bearer ' + message + '.' + signature},
    redirect:'error',
    signal:AbortSignal.timeout(15000),
  });
  const res=response.status===204?{}:await response.json();
  if(!response.ok)throw Error(method+' '+path+' '+response.status+' '+JSON.stringify(res.errors?.map(e=>[e.code,e.detail?.slice(0,200)])));
  return res.data;
}

const app='6827506924';
const info=await api('/v1/apps/'+app);
if(info.attributes.bundleId!=='be.jouwdriver.driver')throw Error('Unexpected bundle');
const versions=await api('/v1/apps/'+app+'/appStoreVersions?filter[platform]=IOS&limit=20');
const fields=v=>[v.id,v.attributes.versionString,v.attributes.appStoreState,v.attributes.appVersionState];
console.log('ASC versions',JSON.stringify(versions.map(fields)));
const locales=id=>api('/v1/appStoreVersions/'+id+'/appStoreVersionLocalizations?limit=50');
const sets=id=>api('/v1/appStoreVersionLocalizations/'+id+'/appScreenshotSets?limit=50');
const shots=id=>api('/v1/appScreenshotSets/'+id+'/appScreenshots?limit=20');

import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {setTimeout as wait} from 'node:timers/promises';
const expected=["c46bafc51ba2b56c565b10f088738ae2e8c35ef51910997021a4c2b1db7dc206","403e3f6e2846e44d983c1fef9a4674492a07092f1ff3a5d383dfdd04fd5a3883","133f4ba47dcae76d82612788628f6ca57e7e30eed1dcaf66a9a2765ea02d4c01","16ef45273351466ba6b2a4e5becf5bbfb89f85931b54101ef5e401a1ff333e4a","1d7152ab55720985c279a778d5527002bf2ef14c4f0678827a810e198147f62e","4dc886c09c5caf649c5831fb0474ddd0990070a1cb9f663aad1e536807c4f800"];
const names=["JD-Duo-FR-01.png","JD-Duo-FR-02.png","JD-Duo-FR-03.png","JD-Duo-FR-04.png","JD-Duo-FR-05.png","JD-Duo-FR-06.png"];
const files=names.map((name,i)=>{
 const bytes=readFileSync('store-fr/'+name);
 if(createHash('sha256').update(bytes).digest('hex')!==expected[i]||bytes.readUInt32BE(16)!==1320||bytes.readUInt32BE(20)!==2868||bytes[25]!==2)throw Error('PNG validation failed');
 return {bytes,name,md5:createHash('md5').update(bytes).digest('hex')};
});
const post=(type,attributes,relation,parent,id)=>api('/v1/'+type,'POST',{data:{type,attributes,relationships:{[relation]:{data:{type:parent,id}}}}});
let v=versions.find(v=>v.attributes.versionString==='1.3');
if(!v){
 if(versions[0].attributes.versionString!=='1.2'||versions[0].attributes.appStoreState!=='READY_FOR_SALE')throw Error('Unexpected published version');
 v=await post('appStoreVersions',{platform:'IOS',versionString:'1.3'},'app','apps',app);
}
console.log('ASC draft',JSON.stringify(fields(v)));
if(v.attributes.appStoreState!=='PREPARE_FOR_SUBMISSION')throw Error('Not editable draft');
let loc;
for(let n=0;n<12&&!loc;n++){
 loc=(await locales(v.id)).find(l=>l.attributes.locale==='fr-FR');
 if(!loc)await wait(3000);
}
if(!loc)throw Error('French metadata not ready');
const kind='APP_IPHONE_67';
const groups=await sets(loc.id);
console.log('ASC groups',groups.map(x=>x.attributes.screenshotDisplayType).join(','));
const set=groups.find(g=>g.attributes.screenshotDisplayType===kind)||await post('appScreenshotSets',{screenshotDisplayType:kind},'appStoreVersionLocalization','appStoreVersionLocalizations',loc.id);
const existing=await shots(set.id);
if(existing.some(item=>!names.includes(item.attributes.fileName)))throw Error('Preserve existing screenshots');
const ids=[];
for(const {name,bytes,md5} of files){
 let shot=existing.find(x=>x.attributes.fileName===name);
 if(!shot)shot=await post('appScreenshots',{fileName:name,fileSize:bytes.length},'appScreenshotSet','appScreenshotSets',set.id);
 const path='/v1/appScreenshots/'+shot.id;
 if(shot.attributes.assetDeliveryState?.state==='AWAITING_UPLOAD'){
 const ops=shot.attributes.uploadOperations;
 if(ops.reduce((a,x)=>a+x.length,0)!==bytes.length)throw Error('Unexpected upload size');
 for(const op of ops){
 if(!op.url.startsWith('https://')||op.method!=='PUT')throw Error('Unexpected upload operation');
 const result=await fetch(op.url,{method:op.method,headers:Object.fromEntries(op.requestHeaders.map(h=>[h.name,h.value])),body:bytes.subarray(op.offset,op.offset+op.length),redirect:'error',signal:AbortSignal.timeout(60000)}).catch(()=>{throw Error('Asset transfer interrupted')});
 if(!result.ok)throw Error('Transfer HTTP '+result.status);
 }
 shot=await api(path,'PATCH',{data:{type:'appScreenshots',id:shot.id,attributes:{uploaded:true,sourceFileChecksum:md5}}});
 }
 ids.push(shot.id);
 console.log('ASC image',name,shot.attributes.assetDeliveryState?.state);
}
for(let n=0;n<55;n++){
 let uploaded=await shots(set.id);
 if(uploaded.some(s=>s.attributes.assetDeliveryState.state==='FAILED'))throw Error(JSON.stringify(uploaded.map(s=>s.attributes.assetDeliveryState.errors)).slice(0,400));
 if(uploaded.length===6&&uploaded.every(s=>s.attributes.assetDeliveryState.state==='COMPLETE')){
 if(uploaded.some((f,i)=>f.id!==ids[i])){
 await api('/v1/appScreenshotSets/'+set.id+'/relationships/appScreenshots','PATCH',{data:ids.map(id=>({type:'appScreenshots',id}))});
 uploaded=await shots(set.id);
 }
 if(!uploaded.every((s,i)=>s.id===ids[i]&&s.attributes.fileName===names[i]&&s.attributes.fileSize===files[i].bytes.length&&s.attributes.imageAsset?.width===1320&&s.attributes.imageAsset?.height===2868))throw Error('Final image verification failed');
 console.log('ASC verified fr-FR',kind,uploaded.map(s=>s.attributes.fileName).join(','),JSON.stringify(fields(await api('/v1/appStoreVersions/'+v.id))));
 break;
 }
 if(n===54)throw Error('Processing timeout');
 await wait(5000);
}
