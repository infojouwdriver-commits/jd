const fs=require('node:fs');
const out='build/visual-review/';
fs.mkdirSync(out,{recursive:true});
const key=process.env.MAP_TOKEN;
if(!key)throw Error('Missing public map configuration');
async function get(path){
 const r=await fetch('https://api.mapbox.com/'+path+'&access_token='+encodeURIComponent(key),{redirect:'error'});
 if(!r.ok)throw Error('Map response '+r.status);
 return r;
}
(async()=>{
 const route=(await (await get('directions/v5/mapbox/driving/4.3572,50.8446;4.3723,50.8278?overview=simplified&geometries=polyline')).json()).routes[0];
 const line=encodeURIComponent(route.geometry).replace(/[!'()*]/g,ch=>'%'+ch.charCodeAt(0).toString(16));
 const overlay='path-10+102136-1('+line+'),path-6+ffd266-1('+line+'),pin-s+102136(4.3723,50.8278),pin-s-car+e89615(4.3572,50.8446)';
 for(const [name,style] of [['jour','streets-v12'],['nuit','navigation-night-v1']]){
 const r=await get('styles/v1/mapbox/'+style+'/static/'+overlay+'/auto/660x924@2x?padding=90,105,90,90');
 fs.writeFileSync(out+name+'.png',Buffer.from(await r.arrayBuffer()));
 }
})().catch(e=>{console.error(e.message.slice(0,55));process.exitCode=1});