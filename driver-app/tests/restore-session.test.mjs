import test from 'node:test';
import assert from 'node:assert/strict';
import {createDriverApi,ApiError,canRetrySession} from '../src/api.ts';

const result=(status,data)=>Response.json({success:status===200,data},{status});
test('cold launch after expiry renews once and reads a fresh identity',async()=>{
 const paths=[];
 const api=createDriverApi(async(url,init)=>{
   assert.equal(init.credentials,'include');
   const path=new URL(url).pathname;
   paths.push(path);
   if(path==='/next_api/auth/refresh'){
     assert.equal(init.headers['X-JD-Session'],'driver-app');
     assert.equal(init.method,'POST');
     assert.equal(init.body,'{}');
     return result(200,true);
   }
   return paths.length===1?result(401):result(200,{driver:{id:8}});
 });
 const [one,two]=await Promise.all([api.profile(),api.profile()]);
 assert.equal(one.driver.id,8);
 assert.deepEqual(one,two);
 assert.deepEqual(paths,['/next_api/drivers/me','/next_api/auth/refresh','/next_api/drivers/me']);
});
test('outage during refresh does not replay the write or force login',async()=>{
 let count=0;
 const api=createDriverApi(async()=>result(++count===1?401:503));
 await assert.rejects(api.profile(),canRetrySession);
 assert.equal(count,2);
 for(const status of [0,408,429,502])assert.equal(canRetrySession(new ApiError(status)),true);
 for(const status of [401,403])assert.equal(canRetrySession(new ApiError(status)),false);
});
test('revoked refresh ends restoration',async()=>{
 let calls=0;
 const api=createDriverApi(async()=>{calls++;return result(401)});
 await assert.rejects(api.profile(),e=>e.status===401&&!canRetrySession(e));
 assert.equal(calls,2);
});
