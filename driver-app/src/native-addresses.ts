import type {RouteCoordinate} from './native-route';
export interface NativeAddress extends RouteCoordinate {label:string;title?:string;subtitle?:string;category?:string;distanceKm?:number}
export function freshSearchPoint(point: {lat:number;lon:number;timestamp:number;accuracy?:number|null}|null|undefined, now=Date.now()):RouteCoordinate|null {
 return point && [point.lat,point.lon,point.timestamp,point.accuracy].every(Number.isFinite) && Math.abs(point.lat)<=90 && Math.abs(point.lon)<=180 && point.accuracy!>=0 && point.accuracy!<=50 && now-point.timestamp>=-5000 && now-point.timestamp<=30000 ? {lat:point.lat,lon:point.lon}:null;
}
const coordinate=(p:RouteCoordinate)=>Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180;
const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
const categories: Record<string,string> = {
 airport:'aerodrome', airports:'aerodrome', aeroport:'aerodrome', aeroports:'aerodrome', luchthaven:'aerodrome', luchthavens:'aerodrome', 'مطار':'aerodrome',
 hotel:'hotel', hotels:'hotel', 'فندق':'hotel', restaurant:'restaurant', restaurants:'restaurant', 'مطعم':'restaurant',
 station:'station', gare:'station', 'محطة':'station',
};
function rank(row: NativeAddress, query: string, category?: string) {
 const words=(value:string)=>normalize(value).replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const name=words(row.title??row.label),phrase=words(query);
 if(category)return row.category===category?4:name===phrase?2:0;
 if(!phrase||!name)return 0;
 if(name===phrase)return 6;
 // Brussels street names can be returned as "French - Dutch 12".
 const number=name.match(/ (\d+[a-z]?)$/)?.[1];
 if(number&&row.title?.split(/\s+-\s+/).some(part=>words(part)===phrase||words(part)+' '+number===phrase))return 6;
 const label=words(row.label);
 const terms=phrase.split(' ');
 const matches=terms.filter(term=>label.includes(term)).length;
 if(matches===terms.length){
  if(phrase.startsWith(name+' ')||name.startsWith(phrase))return 5;
  return name.includes(phrase)?4:3;
 }
 return matches/terms.length;
}

export function parseBelgianAddresses(payload:unknown,near?:RouteCoordinate|null, input?:string, allowed=['BE']):NativeAddress[] {
 if(!payload||typeof payload!=='object'||!Array.isArray((payload as {features?:unknown}).features))throw Error('Address response invalid');
 const rows:NativeAddress[]=[];const seen=new Set<string>();
 for(const item of (payload as {features:unknown[]}).features.slice(0,50)) {
  if(!item||typeof item!=='object')continue;
  const f=item as {geometry?:{type?:unknown;coordinates?:unknown};properties?:Record<string,unknown>},p=f.properties,c=f.geometry?.coordinates;
  if(typeof p?.countrycode!=='string'||!allowed.includes(p.countrycode.toUpperCase())||f.geometry?.type!=='Point'||!Array.isArray(c)||c.length!==2||!coordinate({lon:c[0],lat:c[1]}))continue;
  const text=(v:unknown)=>typeof v==='string'?v.trim().replace(/[\r\n\t]/g,' ').slice(0,250):'';
  const street=[text(p.street),text(p.housenumber)].filter(Boolean).join(' '),city=[text(p.postcode),text(p.city)||text(p.town)||text(p.village)].filter(Boolean).join(' ');
  const name=text(p.name);
  const title=street && (!name || normalize(name) === normalize(text(p.street)) || normalize(name) === normalize(street)) ? street : name || street || city;
  const subtitle=[street,city,text(p.country)].filter(part=>part && normalize(part)!==normalize(title)).join(', ');
  const label=[title,subtitle].filter(Boolean).join(', ');
  const category=text(p.osm_value);
  if(!label||label.length>500)continue;const key=`${label.toLowerCase()}:${c[0]}:${c[1]}`;if(seen.has(key))continue;seen.add(key);
  let distanceKm:number|undefined;
  if(near&&coordinate(near)){const rad=(v:number)=>v*Math.PI/180;const a=Math.sin(rad(c[1]-near.lat)/2)**2+Math.cos(rad(near.lat))*Math.cos(rad(c[1]))*Math.sin(rad(c[0]-near.lon)/2)**2;distanceKm=6371*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,a))));}
  rows.push({label,title,subtitle,category,lon:c[0],lat:c[1],...(distanceKm!==undefined?{distanceKm}:{})});
 }
 const query = input ? normalize(input) : '';
 const category = Object.prototype.hasOwnProperty.call(categories,query)?categories[query]:undefined;
 if (query || near) rows.sort((a,b)=>(query ? rank(b,query,category)-rank(a,query,category) : 0) || (a.distanceKm??0)-(b.distanceKm??0));
 return rows.slice(0,6);
}
export function buildBelgianSearchUrl(query:string,language:string,near?:RouteCoordinate|null) {
  const url=new URL('https://photon.komoot.io/api/');const category=Object.prototype.hasOwnProperty.call(categories,normalize(query))?categories[normalize(query)]:undefined;url.searchParams.set('q',category === 'aerodrome' ? 'airport' : category === 'station' ? 'station' : category || query);url.searchParams.set('countrycode','BE');url.searchParams.set('bbox','2.5,49.49,6.41,51.51');url.searchParams.set('limit','12');if(language!=='nl')url.searchParams.set('lang',language==='en'?'en':'fr');
  if(near&&coordinate(near)){url.searchParams.set('lat',near.lat.toFixed(3));url.searchParams.set('lon',near.lon.toFixed(3));url.searchParams.set('location_bias_scale','0.1');}
 return url;
}

// Explicit searches only: no request for each keystroke, no credentials, no persistent search cache.
export function createAddressSearch(request:typeof fetch=fetch,clock:()=>number=Date.now) {
 let last=-Infinity;
 return async(query:string,language:string,near?:RouteCoordinate|null,signal?:AbortSignal):Promise<NativeAddress[]>=>{
  const q=query.trim();if(q.length<3||q.length>200||/[\r\n\x00-\x1f]/.test(q))throw Error('Invalid address query');
  if(signal?.aborted)throw Error('Cancelled');if(clock()-last<1500)throw Error('Wait before searching again');last=clock();
  const controller=new AbortController(),cancel=()=>controller.abort();signal?.addEventListener('abort',cancel,{once:true});const timer=setTimeout(cancel,10000);
  const url=buildBelgianSearchUrl(q,language,near);
  try{const response=await request(url.toString(),{credentials:'omit',redirect:'error',signal:controller.signal,headers:{Accept:'application/json'}});if(!response.ok)throw Error('Unavailable');const payload=await response.json();if(controller.signal.aborted)throw Error('Cancelled');return parseBelgianAddresses(payload,near,q);}
  catch{throw Error('Address search unavailable');}finally{clearTimeout(timer);signal?.removeEventListener('abort',cancel);}
 };
}
export const searchBelgianAddresses=createAddressSearch();

export async function reverseBelgianAddress(point: RouteCoordinate, language: string, signal: AbortSignal, request: typeof fetch = fetch): Promise<NativeAddress | null> {
 if (!coordinate(point) || signal.aborted) throw Error('Reverse geocoding unavailable');
 const url = new URL('https://photon.komoot.io/reverse');
 url.searchParams.set('lat', String(point.lat));
 url.searchParams.set('lon', String(point.lon));
 url.searchParams.set('limit', '1');
 if (language !== 'nl') url.searchParams.set('lang', language === 'en' ? 'en' : 'fr');
 const response = await request(url.toString(), {credentials:'omit', redirect:'error', signal, headers:{Accept:'application/json'}});
 if (!response.ok || signal.aborted) throw Error('Reverse geocoding unavailable');
 const [address] = parseBelgianAddresses(await response.json(),point,'',countries);
 if (signal.aborted) throw Error('Reverse geocoding unavailable');
 // Keep the measured position. The geocoder may return the centre of a building.
 return address && (address.distanceKm??Infinity)<=0.15 ? {...point, label:address.label} : null;
}

// A suggestion without coordinates must be retrieved before it can enter a route.
export type Place = Pick<NativeAddress,'label'|'title'|'subtitle'|'distanceKm'> &
 ({point:NativeAddress}|{id:string;session:string});
const countries = ['BE','NL','FR','LU','DE'];
const clean = (value:unknown) => typeof value==='string'?value.replace(/[\u0000-\u001f]/g,' ').trim().slice(0,240):'';
export function createPlaceSearch(token:string|undefined, uuid:()=>string, request:typeof fetch=fetch){
 let session='', started=0, count=0;
 function reset(){session='';count=0;}
 async function json(url:URL,signal:AbortSignal){
  if(signal.aborted)throw Error('Cancelled');
  const controller=new AbortController();
  const abort=()=>controller.abort();
  signal.addEventListener('abort',abort);
  const timeout=setTimeout(abort,10000);
  try{
   const response=await request(url.toString(),{credentials:'omit',signal:controller.signal,redirect:'error'});
   if(!response.ok)throw Error();
   const data=await response.json();
   if(controller.signal.aborted||signal.aborted)throw Error();
   return data;
  }catch{throw Error('Address search unavailable');}
  finally{clearTimeout(timeout);signal.removeEventListener('abort',abort);}
 }
 function endpoint(path:string,language:string){
  const url=new URL('https://api.mapbox.com/search/searchbox/v1/'+path);
  url.searchParams.set('access_token',token!);
  url.searchParams.set('session_token',session);
  url.searchParams.set('language',['nl','fr','en'].includes(language)?language:'fr');
  return url;
 }
 async function suggest(input:string,language:string,near:RouteCoordinate|null,signal:AbortSignal):Promise<Place[]>{
  const q=input.trim().replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)%16));
  if(q.length<3||q.length>200||/[\u0000-\u001f]/.test(q)||signal.aborted)return [];
  const local=localAirports(q);

  if(token?.startsWith('pk.')){
   try{
    if(!session||Date.now()-started>150000||count>=45){session=uuid();started=Date.now();count=0;}
    count++;
    const key=session;
    const url=endpoint('suggest',language);
    url.searchParams.set('country',countries.join(','));
    url.searchParams.set('types','address,street,poi,place,locality');
    url.searchParams.set('q',categories[normalize(q)]==='aerodrome'?'airport':Object.prototype.hasOwnProperty.call(categories,normalize(q))?categories[normalize(q)]:q);
    url.searchParams.set('proximity',near&&coordinate(near)?near.lon.toFixed(3)+','+near.lat.toFixed(3):'4.352,50.847');
    const data=await json(url,signal);
    const rows:Place[]=[];
    for(const entry of data.suggestions.slice(0,8)){
     const id=clean(entry?.mapbox_id),title=clean(entry?.name);
     const subtitle=[clean(entry?.address),clean(entry?.place_formatted)].filter(x=>x&&x!==title).join(', ');
     const label=[title,subtitle].filter(Boolean).join(', ');
     if(id&&id!=='.'&&id!=='..'&&title&&label.length<=500&&!rows.some(r=>r.label===label))rows.push({id,session:key,title,subtitle,label});
    }
    if(rows.length)return [...local.slice(0,1),...rows];
   }catch{if(signal.aborted)throw Error('Cancelled');}
  }
  const url=buildBelgianSearchUrl(q,language,near);
  url.searchParams.delete('bbox');url.searchParams.delete('countrycode');
  for(const code of countries)url.searchParams.append('countrycode',code);
  if(!near){url.searchParams.set('lat','50.847');url.searchParams.set('lon','4.352');}
  let primaryFailed=false;
  try{
   const rows=parseBelgianAddresses(await json(url,signal),near,q,countries);
   if(rows.length)return [...rows.map(point=>({...point,point})),...local.filter(l=>'point' in l&&!rows.some(p=>l.point.lat===p.lat&&l.point.lon===p.lon))];
  }catch{primaryFailed=true;}
  if(signal.aborted)throw Error('Cancelled');
  if(local.length)return local;
  // Only the typed query goes to the fallback, never GPS coordinates or trip metadata.
  const backup=new URL('https://geo.api.vlaanderen.be/geolocation/v4/Location');
  backup.searchParams.set('q',q);
  backup.searchParams.set('c','6');
  try{
   const data=await json(backup,signal);
   if(!Array.isArray(data?.LocationResult))throw Error();
   const rows:Place[]=[];
   for(const hit of data.LocationResult.slice(0,6)){
    const label=clean(hit?.FormattedAddress);
    const lat=hit?.Location?.Lat_WGS84,lon=hit?.Location?.Lon_WGS84;
    if(!label||!coordinate({lat,lon})||lat<49.49||lat>51.51||lon<2.5||lon>6.41||rows.some(r=>r.label===label))continue;
    const [title,...parts]=label.split(', ');
    const point={label,title,subtitle:parts.join(', '),lat,lon};
    rows.push({...point,point});
   }
   if(rows.length||!primaryFailed)return rows;
  }catch{if(!primaryFailed&&!signal.aborted)return [];}
  throw Error('Address search unavailable');
 }
 async function resolve(row:Place,language:string,signal:AbortSignal):Promise<NativeAddress>{
  if(signal.aborted)throw Error('Cancelled');
  if('point' in row){reset();return row.point;}
  if(!session||row.session!==session)throw Error('Expired suggestion');
  const url=endpoint('retrieve/'+encodeURIComponent(row.id),language);
  reset();
  const data=await json(url,signal);
  const feature=data?.features?.[0],coords=feature?.geometry?.coordinates;
  if(feature?.geometry?.type!=='Point'||!Array.isArray(coords)||!coordinate({lat:coords[1],lon:coords[0]})||
    feature.properties?.mapbox_id!==row.id)throw Error('Invalid place');
  return {lat:coords[1],lon:coords[0],label:row.label,title:row.title,subtitle:row.subtitle};
 }
 return {suggest,resolve,reset};
}

// Public POI centres, © OpenStreetMap contributors via Photon (Zaventem).
// These are landmarks for preview, not access permissions or taxi stand entrances.
const airportPlaces:NativeAddress[]=[
 ['Brussels Airport Terminal',4.4832587,50.8983361],
 ['P1 Front Park',4.4806458,50.8967009],
 ['Drop Off zone',4.4799273,50.8976899],
 ['P2 Economy',4.4828739,50.8961746],
 ['P3 Holiday',4.4832204,50.895038],
].map(([name,lon,lat])=>({title:String(name),subtitle:'Brussels Airport · 1930 Zaventem',label:name+', 1930 Zaventem',lon:Number(lon),lat:Number(lat)}));
export const airportQueries=['Brussels Airport','Brussels Airport P1','Brussels Airport Drop-off'];
function localAirports(q:string):Place[]{
 const value=normalize(q);
 const parking=value.match(/^(?:brussels airport |bru |zaventem )(p[123]|drop[ -]?off)$/);
 const places=parking?airportPlaces.filter(p=>p.title!.toLowerCase().startsWith(parking[1][0]==='p'?parking[1]:'drop')):
 ['air','airp','airpo','airpor','airport','aeroport','luchthaven','مطار','bru','brussels airport','zaventem','مطار بروكسل'].includes(value)?airportPlaces:[];
 return places.map(point=>({...point,point}));
}
export function rememberPlace(list:NativeAddress[],place:NativeAddress){
 return [place,...list.filter(item=>item.lat!==place.lat||item.lon!==place.lon)].slice(0,6);
}

export type SearchState={rows:Place[];status:'idle'|'busy'|'empty'|'failed'|'ready'};
export const idleSearch:SearchState={rows:[],status:'idle'};
export function placeField(provider:ReturnType<typeof createPlaceSearch>,publish:(state:SearchState)=>void){
 let pending:AbortController|undefined,timer:ReturnType<typeof setTimeout>|undefined;
 function cancel(){clearTimeout(timer);pending?.abort();pending=undefined;}
 function clear(){cancel();provider.reset();publish(idleSearch);}
 function search(q:string,language:string,near:RouteCoordinate|null,delay=450){
  cancel();
  if(q.trim().length<3||q.trim().length>200){clear();return;}
  const {signal}=pending=new AbortController();
  publish({rows:[],status:'busy'});
  timer=setTimeout(async()=>{
   try{
    const rows=await provider.suggest(q,language,near,signal);
    if(!signal.aborted)publish({rows,status:rows.length?'ready':'empty'});
   }catch{if(!signal.aborted)publish({rows:[],status:'failed'});}
  },delay);
 }
 async function pick(row:Place,language:string,select:(point:NativeAddress)=>void){
  cancel();
  const {signal}=pending=new AbortController();
  publish({rows:[],status:'busy'});
  try{
   const point=await provider.resolve(row,language,signal);
   if(!signal.aborted){clear();select(point);}
  }catch{if(!signal.aborted)publish({rows:[],status:'failed'});}
 }
 return {cancel,clear,search,pick};
}
export const placeCopy={
 ar:['المفضلة','الأخيرة','اضغط مطولاً على الخريطة لتحديد','تعذّر البحث، حاول مجدداً','لا توجد نتائج','تحديد على الخريطة','تأكيد','إلغاء'],
 fr:['Favoris','Récents','Appui long sur la carte pour choisir','Recherche indisponible, réessayez','Aucun résultat','Choisir sur la carte','Confirmer','Annuler'],
 nl:['Favorieten','Recent','Druk lang op de kaart voor','Zoeken mislukt, probeer opnieuw','Geen resultaten','Kies op de kaart','Bevestigen','Annuleren'],
 en:['Favorites','Recent','Long press the map to set','Search unavailable, try again','No results','Choose on map','Confirm','Cancel']
};
