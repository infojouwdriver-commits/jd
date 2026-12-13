import * as Location from 'expo-location';
import {createPlaceSearch,type Place} from '../native-addresses';

// Only try the OS after an unsuccessful network search. Never request GPS
// permission while typing, or use a cached destination as a search result.
export function withDeviceSearch(provider:ReturnType<typeof createPlaceSearch>){
 return {...provider,async suggest(...args:Parameters<typeof provider.suggest>):Promise<Place[]>{
  const [query,,,signal]=args;
  let failed=false;
  try{
   const rows=await provider.suggest(...args);
   if(rows.length)return rows;
  }catch{failed=true;}
  const text=query.trim();
  if(signal.aborted||text.length<3||text.length>200||/[\u0000-\u001f]/.test(text))return [];
  let timer:ReturnType<typeof setTimeout>|undefined;
  let expired=false;
  async function lookup():Promise<Place[]>{
   if(!(await Location.getForegroundPermissionsAsync()).granted||expired||signal.aborted)return [];
   const [match]=await Location.geocodeAsync(text);
   if(!match||expired||signal.aborted)return [];
   const {latitude:lat,longitude:lon}=match;
   if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return [];
   const [address]=await Location.reverseGeocodeAsync({latitude:lat,longitude:lon});
   if(!address||expired||signal.aborted||!['BE','NL','FR','LU','DE'].includes(address.isoCountryCode?.toUpperCase()??''))return [];
   const title=[address.street,address.streetNumber].filter(Boolean).join(' ')||address.name;
   if(!title)return [];
   const subtitle=[address.postalCode,address.city,address.country].filter(Boolean).join(' ');
   const label=[title,subtitle].filter(Boolean).join(', ');
   if(label.length>500)return [];
   const point={lat,lon,label,title,subtitle};
   return [{...point,point}];
  }
  try{
   const results=await Promise.race([lookup(),new Promise<Place[]>(resolve=>{timer=setTimeout(()=>resolve([]),5000);})]);
   if(results.length)return results;
  }catch{ /* Preserve the original search status. */ }
  finally{expired=true;clearTimeout(timer);}
  if(failed)throw Error('Address search unavailable');
  return [];
 }};
}
