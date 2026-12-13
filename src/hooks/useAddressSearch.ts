"use client";
import {useEffect,useState} from 'react';
import {createPlaceSearch,idleSearch,placeField,placeCopy,reverseBelgianAddress,type NativeAddress,type Place} from '../../driver-app/src/native-addresses';
import type {Coordinate} from '@/lib/mapbox-route';

const token=process.env.NEXT_PUBLIC_SEARCH_STORAGE_ALLOWED==='true'?process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN:undefined;

export function useAddressSearch({language,currentLocation}:{language:'fr'|'nl'|'ar';currentLocation?:Coordinate|null}){
 const [state,publish]=useState(idleSearch);
 const [field]=useState(()=>placeField(createPlaceSearch(token,()=>crypto.randomUUID()),publish));
 useEffect(()=>{field.clear();return field.cancel;},[field,language]);
 return {
  suggestions:state.rows,isSearching:state.status==='busy',
  message:state.status==='failed'?placeCopy[language][3]:state.status==='empty'?placeCopy[language][4]:'',
  search:(text:string)=>field.search(text,language,currentLocation??null),
  pick:(row:Place,select:(point:NativeAddress)=>void)=>field.pick(row,language,select),
  clear:field.clear
 };
}

export function usePickupLabel(point:Coordinate|null,language:string,setLabel:(text:string)=>void){
 const [busy,setBusy]=useState(false);
 useEffect(()=>{
  if(!point){setBusy(false);return;}
  const controller=new AbortController();
  const timer=setTimeout(()=>{controller.abort();setBusy(false);},6500);
  setBusy(true);
  reverseBelgianAddress(point,language,controller.signal).then(result=>{
   if(result&&!controller.signal.aborted)setLabel(result.label);
  }).catch(()=>undefined).finally(()=>{
   clearTimeout(timer);
   if(!controller.signal.aborted)setBusy(false);
  });
  return ()=>{clearTimeout(timer);controller.abort();};
 },[point,language,setLabel]);
 return busy;
}
