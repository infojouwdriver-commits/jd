import React, {useEffect, useRef, useState} from 'react';
import {View} from 'react-native';
import * as Location from 'expo-location';
import {freshSearchPoint, reverseBelgianAddress, type NativeAddress} from '../native-addresses';
import {usePreferences} from './preferences';
import {Button, Notice} from './ui';

const messages = {
 ar:{label:'استخدم موقعي الحالي للانطلاق', hint:'يُستخدم موقعك لتحويل نقطة الانطلاق إلى عنوان.', off:'فعّل خدمات الموقع ثم أعد المحاولة.', denied:'اسمح بالوصول إلى الموقع أثناء استخدام التطبيق أو اكتب العنوان.', failed:'تعذّر تحديد الموقع. أعد المحاولة أو اكتب العنوان.', accuracy:'دقة الموقع غير كافية. أعد المحاولة في مكان مفتوح.', timeout:'انتهت مهلة تحديد الموقع. أعد المحاولة أو اكتب العنوان.', address:'تعذّر العثور على عنوان. عُرضت الإحداثيات ويمكنك كتابة العنوان.', retry:'إعادة المحاولة'},
 fr:{label:'Utiliser ma position comme départ', hint:'Votre position sert à trouver l’adresse de départ.', off:'Activez la localisation, puis réessayez.', denied:'Autorisez la localisation pendant l’utilisation ou saisissez l’adresse.', failed:'Position indisponible. Réessayez ou saisissez l’adresse.', accuracy:'Position trop imprécise. Réessayez à ciel ouvert.', timeout:'Délai de localisation dépassé. Réessayez ou saisissez l’adresse.', address:'Adresse introuvable. Les coordonnées sont affichées et vous pouvez saisir l’adresse.', retry:'Réessayer'},
 nl:{label:'Mijn locatie als vertrekpunt gebruiken', hint:'Je locatie wordt gebruikt om het vertrekadres te vinden.', off:'Schakel locatievoorzieningen in en probeer opnieuw.', denied:'Sta locatie toe tijdens gebruik of voer het adres in.', failed:'Locatie niet beschikbaar. Probeer opnieuw of voer het adres in.', accuracy:'Locatie is te onnauwkeurig. Probeer het buiten opnieuw.', timeout:'De locatiebepaling duurde te lang. Probeer opnieuw of voer het adres in.', address:'Adres niet gevonden. De coördinaten staan ingevuld. Je kunt het adres zelf invoeren.', retry:'Opnieuw proberen'},
 en:{label:'Use my location as pickup', hint:'Your location is used to find the pickup address.', off:'Turn on location services and try again.', denied:'Allow location while using the app or enter the address.', failed:'Location unavailable. Try again or enter the address.', accuracy:'Location is too imprecise. Try again outdoors.', timeout:'Location request timed out. Try again or enter the address.', address:'Address unavailable. Coordinates are shown and you can enter the address manually.', retry:'Try again'},
};
type Failure = 'off'|'denied'|'failed'|'accuracy'|'timeout'|'address';

export default function PickupLocation({enabled, value, disabled, onSelect, children}: {
 enabled:boolean; value:string; disabled:boolean;
 onSelect:(address:NativeAddress)=>void; children:(accessory?:React.ReactNode)=>React.ReactNode;
}) {
 const {language} = usePreferences();
 const copy = messages[language];
 const request = useRef<AbortController | null>(null);
 const [busy, setBusy] = useState(false);
 const [failure, setFailure] = useState<{kind:Failure;value:string} | null>(null);
 const expected=useRef(value);
 const latest=useRef(onSelect);
 const attempted=useRef(false);
 useEffect(()=>{latest.current=onSelect;},[onSelect]);
 useEffect(()=>()=>request.current?.abort(),[language,disabled,enabled]);
 useEffect(()=>{
  if(value!==expected.current)request.current?.abort();
  if(value)attempted.current=true;
 },[value]);
 useEffect(()=>{
  if(!enabled||disabled||value||attempted.current)return;
  const timer=setTimeout(()=>{attempted.current=true;void locate(true);},100);
  return ()=>clearTimeout(timer);
 });

 async function locate(automatic=false) {
  expected.current=value;
  if (request.current || disabled) return;
  const controller = new AbortController();
  request.current = controller;
  setBusy(true);
  setFailure(null);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let failureKind: Failure = 'failed';
  try {
   if (!await Location.hasServicesEnabledAsync()) {failureKind = 'off'; throw Error();}
   if (controller.signal.aborted) return;
   const current = await Location.getForegroundPermissionsAsync();
   if (controller.signal.aborted) return;
   if(automatic&&!current.granted)return;
   const permission = current.granted ? current : await Location.requestForegroundPermissionsAsync();
   if (!permission.granted) {failureKind = 'denied'; throw Error();}
   if (controller.signal.aborted) return;
   const read=(position:Location.LocationObject|null)=>position&&!position.mocked
    ? freshSearchPoint({lat:position.coords.latitude,lon:position.coords.longitude,accuracy:position.coords.accuracy,timestamp:position.timestamp}):null;
   const show=(point:{lat:number;lon:number})=>{
    expected.current=point.lat.toFixed(5)+', '+point.lon.toFixed(5);
    latest.current({...point,label:expected.current});
   };
   const cached=automatic?Location.getLastKnownPositionAsync({maxAge:10000,requiredAccuracy:30}).then(read).catch(()=>null):Promise.resolve(null);
   let provisional:ReturnType<typeof read>=null;
   let waiting=true;
   void cached.then(last=>{
    if(last&&waiting&&!controller.signal.aborted){provisional=last;show(last);}
   });
   const position=await Promise.race([
    Location.getCurrentPositionAsync({accuracy:Location.Accuracy.High,mayShowUserSettingsDialog:!automatic}).catch(()=>null),
    new Promise<null>(resolve=>{timer=setTimeout(()=>{failureKind='timeout';resolve(null);},12000);}),
   ]);
   waiting=false;
   clearTimeout(timer);
   if(controller.signal.aborted)return;
   const point=read(position)??provisional;
   if(!point){if(position)failureKind='accuracy';throw Error();}
   show(point);
   const lookup = new AbortController();
   const cancelLookup = () => lookup.abort();
   controller.signal.addEventListener('abort', cancelLookup, {once:true});
   let address:NativeAddress|null = null;
   try {
    address = await Promise.race([
     reverseBelgianAddress(point, language, lookup.signal),
     new Promise<never>((_, reject) => {timer = setTimeout(() => {lookup.abort(); reject(Error());}, 8000);}),
    ]);
   } catch { /* The measured coordinates remain available for the route. */ }
   finally {controller.signal.removeEventListener('abort', cancelLookup);}
   if (controller.signal.aborted) return;
   if(!address){
    clearTimeout(timer);
    try{
     const [item]=await Promise.race([
      Location.reverseGeocodeAsync({latitude:point.lat,longitude:point.lon}),
      new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(Error()),4000);}),
     ]);
     if(item){
      const street=[item.street,item.streetNumber].filter(Boolean).join(' ');
      const city=[item.postalCode,item.city].filter(Boolean).join(' ');
      const label=[street||item.name,city,item.country].filter(Boolean).join(', ');
      if((street||item.name||city)&&label.length<=500)address={...point,label};
     }
    }catch{ /* Keep the measured GPS point when the OS has no address. */ }
   }
   if(controller.signal.aborted)return;
   if(address){expected.current=address.label;latest.current(address);}
   else setFailure({kind:'address',value:expected.current});
  } catch {
   if (!controller.signal.aborted) setFailure({kind:failureKind, value});
  } finally {
   clearTimeout(timer);
   if (request.current === controller) {request.current = null; setBusy(false);}
  }
 }

 if (!enabled) return children();
 return <View style={{gap:8}}>
  {children()}
  <Button secondary label={copy.label} icon="locate-outline" busy={busy} disabled={disabled||busy} onPress={() => void locate()}/>
  {failure?.value===value && <Notice error>{copy[failure.kind]}</Notice>}

 </View>;
}
