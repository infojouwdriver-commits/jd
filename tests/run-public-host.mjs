// Actual production Next.js middleware behind a preserved proxy Host. Synthetic requests only.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {request} from 'node:http';
// Node fetch normalizes Host to its connection URL; use HTTP request to model Caddy.
const send=(path,host,extra={})=>new Promise((resolve,reject)=>{
 const req=request({hostname:'127.0.0.1',port:3041,path,headers:{host,...extra},signal:AbortSignal.timeout(10000)},res=>{const chunks=[];res.on('data',chunk=>chunks.push(chunk));res.on('end',()=>resolve({status:res.statusCode,headers:new Headers(res.headers),body:Buffer.concat(chunks).toString('utf8')}));});
 req.on('error',reject);req.end();
});
const base='http://127.0.0.1:3041';
const p=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','3041'],{env:{...process.env,APP_ORIGIN:base},stdio:'ignore'});
try {
 let ready=false;for(let n=0;n<60;n++){try{ready=(await fetch(base+'/login')).ok;}catch{}if(ready)break;await new Promise(r=>setTimeout(r,500));}assert.ok(ready);
 for(const host of ['jouww.com','www.jouww.com']) {
  for(const path of ['/','/fr','/nl','/ar']) {
   const r=await send(path,host);
   assert.equal(r.status,200);
   assert.ok(r.body.includes('class="fleet-tour"'),'Public homepage HTML contains the fleet tour before hydration: '+host+path);
   assert.ok(r.body.includes('type="application/ld+json"'),'Public homepage HTML contains structured data: '+host+path);
  }
  for(const locale of ['fr','nl','ar']) {
   for(const resource of ['driver-calculator','faq','flanders-taxi-guide','chiron']) {
    const path='/'+locale+'/solutions/resources/'+resource;
    const r=await send(path,host);
    assert.equal(r.status,200);
    assert.match(r.body, /<h1\b[^>]*>[^<]+<\/h1>/, 'Resource heading must be in the raw public HTML: '+host+path);
    assert.ok(r.body.includes('href="https://jouww.com'+path+'"'), 'Resource canonical missing: '+path);
   }
  }
  for(const path of ['/about','/contact']) {
   const r=await send(path,host);
   assert.equal(r.status,200);
   for(const locale of ['fr','nl','en','ar']) assert.ok(r.body.includes('value="'+locale+'"'),'Locale available on '+host+path);
   for(const link of ['/about','/contact','/privacy-policy']) assert.ok(r.body.includes('href="'+link+'"'),'Navigation available on '+host+path);
  }
  const documents=['terms','privacy','cookies','distance-sales'];
  for(const locale of ['fr','nl','ar']){
   for(const slug of documents){
    const path=`/${locale}/legal/${slug}`;
    const legal=await send(path,host);
    assert.equal(legal.status,200);
    assert.match(legal.body,/0799\.499\.833/);
    assert.ok(legal.body.includes('href="https://jouww.com'+path+'"'),'Legal canonical '+path);
    for(const document of documents) assert.ok(legal.body.includes(`href="/${locale}/legal/${document}"`),'Legal navigation '+path);
   }
  }
  const legacy=await send('/privacy-policy?lang=en',host);
  assert.equal(legacy.status,200);
  assert.match(legacy.body,/<h1[^>]*>Privacy policy<\/h1>/);
  for(const path of ['/about','/contact','/ar/legal/privacy','/nl/legal/privacy']) assert.ok(legacy.body.includes(`href="${path}"`));
  const r=await send('/fr/solutions?utm_source=test&view=all',host,{'x-forwarded-proto':'https'});
  assert.equal(r.status,307);assert.equal(r.headers.get('location'),'https://'+host+'/fr/solutions?view=all');
  assert.equal(r.headers.get('cache-control'),'no-store');
 }
 for(const host of ['app.jouww.com','jouw-driver.duckdns.org','attacker.invalid']) {
  const r=await send('/fr/solutions?utm_source=test&view=all',host,{'x-forwarded-host':'jouww.com','x-forwarded-proto':'https'});
  assert.equal(r.status,200);assert.equal(r.headers.get('location'),null);
 }
 for(const route of ['/driver-login?utm_source=keep','/pay/invoice?utm_source=keep','/documents/receipts/401.token?utm_source=keep']) {
  const r=await send(route,'jouww.com');
  assert.equal(r.headers.get('location'),null,'Secure route query must not be rewritten');
 }
 console.log('Passed public homepage and information HTML, proxy-host and secure-route cases');
}finally{p.kill('SIGTERM')}
