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
for(const v of versions.slice(0,3)){
const list=await locales(v.id);
console.log('ASC locales',v.attributes.versionString,list.map(l=>l.attributes.locale).join(','));
for(const l of list.filter(l=>l.attributes.locale==='fr-FR')){
for(const set of await sets(l.id)){
const files=await shots(set.id);
console.log('ASC set',v.attributes.versionString,set.attributes.screenshotDisplayType,files.length,files.map(f=>f.attributes.fileName?.slice(0,48)).join(','));
}}}