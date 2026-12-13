import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createPlaceSearch,placeField,rememberPlace,reverseBelgianAddress} from '../src/native-addresses.ts';
const signal=new AbortController().signal;
const near={lat:50.84712,lon:4.35212};
const feature={geometry:{type:'Point',coordinates:[4.9,52.38]},properties:{name:'Station',countrycode:'NL',mapbox_id:'poi:123'}};
const response=()=>Response.json({features:[feature]});
test('Search Box retrieves only selected suggestion, per-field session and approximate proximity',async()=>{
 const urls=[];
 const client=createPlaceSearch('pk.fixture',()=> 'session-A',async (u,o)=>{
  urls.push(new URL(u));assert.equal(o.credentials,'omit');
  return urls.length===1?Response.json({suggestions:[{name:'Station',place_formatted:'Amsterdam',mapbox_id:'poi:123'}]}):response();
 });
 const [row]=await client.suggest('Station','nl',near,signal);
 assert.equal(urls.length,1);assert.equal(row.subtitle,'Amsterdam');
 assert.equal(urls[0].searchParams.get('proximity'),'4.352,50.847');
 const place=await client.resolve(row,'nl',signal);
 assert.equal(place.lat,52.38);assert.equal(place.lon,4.9);
 assert.equal(urls[1].searchParams.get('session_token'),'session-A');
 assert.match(urls[1].pathname,/retrieve\/poi%3A123$/);
 await assert.rejects(client.resolve(row,'nl',signal));
});
test('provider rejection falls back to cross-border Photon without token or account data',async()=>{
 let calls=0;
 const provider=createPlaceSearch('pk.fixture',()=> 'unique',async url=>{
  if(++calls===1)return new Response('',{status:403});
  assert.equal(new URL(url).hostname,'photon.komoot.io');
  assert.ok(!url.includes('fixture'));
  assert.ok(new URL(url).searchParams.getAll('countrycode').includes('NL'));
  return response();
 });
 const rows=await provider.suggest('Amsterdam','ar',near,signal);
 assert.equal(rows[0].point.lat,52.38);assert.equal(calls,2);
});
test('airport shortcuts are local, distinct from terminal, available offline',async()=>{
 const provider=createPlaceSearch(undefined,()=>'',async()=>{throw Error('offline');});
 const [first]=await provider.suggest('Brussels Airport P1','fr',null,signal);
 const [drop]=await provider.suggest('Brussels Airport Drop-off','ar',null,signal);
 assert.equal(first.title,'P1 Front Park');assert.equal(drop.title,'Drop Off zone');
 assert.notEqual(first.point.lat,drop.point.lat);
 assert.equal((await provider.suggest('air','en',null,signal))[0].title,'Brussels Airport Terminal');
 assert.equal(rememberPlace([first.point],first.point).length,1);
});
test('late suggestions and late retrieval cannot overwrite manual edits or a cleared field',async()=>{
 let release;
 const old=new Promise(resolve=>{release=resolve;});
 const states=[];
 const field=placeField({reset(){},suggest:q=>q==='old'?old:Promise.resolve([{label:q}]),resolve:()=>old},s=>states.push(s));
 const tick=()=>new Promise(resolve=>setTimeout(resolve,10));
 field.search('old','fr',null,0);await tick();
 field.search('new','fr',null,0);await tick();
 assert.equal(states.at(-1).rows[0].label,'new');
 const picking=field.pick({},'fr',()=>assert.fail('stale selection'));
 field.clear();release([{label:'old'}]);await picking;
 assert.equal(states.at(-1).status,'idle');
});
test('reverse lookup accepts a nearby Dutch address but rejects a distant result',async()=>{
 assert.equal((await reverseBelgianAddress({lat:52.38,lon:4.9},'nl',signal,response)).label,'Station');
 assert.equal(await reverseBelgianAddress(near,'fr',signal,response),null);
});
test('a square and city outrank a nearer unrelated shop despite hyphenation',async()=>{
 const poi=(name,lon)=>({...feature,properties:{name,city:'Bruxelles',countrycode:'BE'},geometry:{type:'Point',coordinates:[lon,50.847]}});
 const client=createPlaceSearch(undefined,()=>'',async()=>Response.json({features:[poi('Galler',4.352),poi('Grand-Place',4.36)]}));
 const rows=await client.suggest('Grand Place Bruxelles','fr',near,signal);
 assert.equal(rows[0].title,'Grand-Place');
});
test('live search precedes airport shortcuts and sends the actual query',async()=>{
 const provider=createPlaceSearch(undefined,()=>'',async url=>{
  assert.equal(new URL(url).searchParams.get('q'),'Brussels Airport P1');
  return response();
 });
 const rows=await provider.suggest('Brussels Airport P1','fr',near,signal);
 assert.equal(rows[0].title,'Station');
 assert.equal(rows.at(-1).title,'P1 Front Park');
});
test('empty or unavailable primary falls back without disclosing GPS or account',async()=>{
 for(const primary of [()=>Response.json({features:[]}),()=>new Response(null,{status:503})]){
  const provider=createPlaceSearch(undefined,()=>'',async (url,options)=>{
   const u=new URL(url);
   if(u.hostname==='photon.komoot.io')return primary();
   assert.equal(u.origin,'https://geo.api.vlaanderen.be');
   assert.deepEqual([...u.searchParams],[['q','Wetstraat 16 Brussel'],['c','6']]);
   assert.equal(options.credentials,'omit');
   const hit={FormattedAddress:'Wetstraat 16, 1000 Brussel',Location:{Lat_WGS84:50.84616,Lon_WGS84:4.36652}};
   return Response.json({LocationResult:[null,{...hit,Location:{Lat_WGS84:0,Lon_WGS84:0}},hit,hit]});
  });
  const rows=await provider.suggest('Wetstraat 16 Brussel','nl',near,signal);
  assert.equal(rows.length,1);
  assert.equal(rows[0].point.lat,50.84616);
  assert.equal(rows[0].title,'Wetstraat 16');
 }
});
test('a bilingual exact street and number beat a nearer similarly named street without Object.hasOwn',async()=>{
 const house=(street,lon)=>({geometry:{type:'Point',coordinates:[lon,50.85]},properties:{street,housenumber:'12',city:'Molenbeek-Saint-Jean',countrycode:'BE'}});
 const provider=createPlaceSearch(undefined,()=>'',async url=>{
  assert.equal(new URL(url).searchParams.get('q'),'rue de la carpe 12');
  return {ok:true,json:async()=>({features:[house('Rue du Pont de la Carpe - Karperbrug',4.352),house('Rue de la Carpe - Karperstraat',4.332)]})};
 });
 const saved=Object.hasOwn;
 try{
  Object.hasOwn=undefined;
  for(const query of ['rue de la carpe 12','rue de la carpe ١٢']){
   const rows=await provider.suggest(query,'nl',near,signal);
   assert.equal(rows[0].point.lon,4.332);
  }
 }finally{Object.hasOwn=saved;}
});
