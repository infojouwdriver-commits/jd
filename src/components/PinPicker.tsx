'use client';
import {useState} from 'react';
import {placeCopy} from '../../driver-app/src/native-addresses';
import type {Coordinate} from '@/lib/mapbox-route';

const token=process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;
const center={lat:50.847,lon:4.352};
export default function PinPicker({language,labels,start,end,choose}:{
 language:'ar'|'nl'|'fr';labels:string[];start:Coordinate|null;end:Coordinate|null;
 choose:(index:number,p:Coordinate)=>void;
}){
 const [index,setIndex]=useState(-1);
 const [point,setPoint]=useState(center);
 const [zoom,setZoom]=useState(14);
 const [loaded,setLoaded]=useState('');
 const [failed,setFailed]=useState('');
 if(!token)return null;
 const copy=placeCopy[language];
 const url='https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/'+point.lon+','+point.lat+','+zoom+'/640x400?access_token='+encodeURIComponent(token);
 const ready=loaded===url;
 return <div className="space-y-2 text-sm">
  <div className="flex flex-wrap gap-2">{labels.map((label,i)=><button type="button" className="rounded-xl border p-2" aria-pressed={i===index} key={i} onClick={()=>{
   const focus=(i?end:start)??start;
   setPoint(focus??center);setZoom(focus?16:11);setIndex(i);
  }}>{copy[5]} · {label}</button>)}</div>
  {index>=0&&<>
   <div className="relative overflow-hidden rounded-xl">
    {/* Static imagery has a 512px world at zoom zero. Recenter on the tapped pixel. */}
    <button type="button" className="block w-full cursor-crosshair" disabled={!ready} aria-label={copy[5]} onClick={event=>{
     const box=event.currentTarget.getBoundingClientRect();
     const scale=512*2**zoom;
     const dx=((event.clientX-box.left)/box.width-.5)*640/scale;
     const dy=((event.clientY-box.top)/box.height-.5)*400/scale;
     const y=Math.asinh(Math.tan(point.lat*Math.PI/180))-dy*2*Math.PI;
     setPoint({lat:Math.max(-85,Math.min(85,Math.atan(Math.sinh(y))*180/Math.PI)),lon:(point.lon+360*dx+540)%360-180});
    }}>
     {/* eslint-disable-next-line @next/next/no-img-element */}
     <img key={url} alt={labels[index]} src={url} width={640} height={400} className="w-full" onLoad={()=>setLoaded(url)} onError={()=>setFailed(url)}/>
    </button>
    <span className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-red-600 w-4 h-4 shadow"/>
   </div>
   {failed===url&&<p role="alert">{copy[3]}</p>}
   <div className="flex items-center gap-3 flex-wrap">
    <button type="button" className="p-3" disabled={zoom<=6} onClick={()=>setZoom(zoom-1)}>−</button>
    <button type="button" className="p-3" disabled={zoom>=19} onClick={()=>setZoom(zoom+1)}>+</button>
    <button type="button" className="rounded-xl border p-3" disabled={!ready} onClick={()=>{choose(index,point);setIndex(-1);}}>{copy[6]} · {labels[index]}</button>
    <button type="button" onClick={()=>setIndex(-1)}>{copy[7]}</button>
   </div>
  </>}
 </div>;
}
