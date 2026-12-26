import {z} from 'zod';
import {generateAdminUserToken} from '@/lib/auth';
import {requestMiddleware,validateRequestBody} from '@/lib/api-utils';
import {createPostgrestClient} from '@/lib/postgrest';
import {createSuccessResponse,createErrorResponse} from '@/lib/create-response';
import {todayInBrussels} from '@/lib/contract-terms';
export const dynamic='force-dynamic';
const failure=(status=503)=>createErrorResponse({status,errorMessage:'Pricing unavailable or invalid'});
const db=async()=>createPostgrestClient(await generateAdminUserToken());
export const GET=requestMiddleware(async()=>{
 try{
  const c=await db();
  const {data,error}=await c.from('fleet_rates').select('id,activation,monthly,driver,vehicle,discount,until').order('id',{ascending:false}).limit(1).single();
  if(error||!data)return failure();
  return createSuccessResponse({...data,discount:data.until&&data.until>=todayInBrussels()?data.discount:0});
 }catch{return failure()}
},false);
const cents=z.number().int().min(0).max(1000000);
const edit=z.object({activation:cents,monthly:cents.min(100),driver:cents,vehicle:cents,discount:cents,until:z.iso.date().nullable(),previous:z.number().int().positive()}).strict();
const start=z.object({start:z.number().int().positive(),confirmed:z.literal(true)}).strict();
const notice=z.object({contract:z.number().int().positive(),received:z.iso.date(),reference:z.string().trim().min(3).max(100)}).strict();
export const POST=requestMiddleware(async(req,ctx)=>{
 if(!ctx.payload?.isAdmin)return failure(403);
 try{
  const v=z.union([edit,notice,start]).safeParse(await validateRequestBody(req));
  if(!v.success)return failure(400);
  const c=await db(),actor=Number(ctx.payload.sub);
  if('start' in v.data){
   const r=await c.rpc('security_fleet_start',{p_id:v.data.start,p_actor:actor});
   return r.error?failure(409):createSuccessResponse(r.data);
  }
  if('contract' in v.data){
   const r=await c.rpc('security_fleet_notice',{p_id:v.data.contract,p_received:v.data.received,p_reference:v.data.reference,p_actor:actor});
   return r.error?failure(409):createSuccessResponse(r.data);
  }
  const {until,discount,activation}=v.data;
  if(discount>activation||discount&&(!until||until<todayInBrussels()))return failure(400);
  const r=await c.from('fleet_rates').insert({...v.data,actor}).select('id').single();
  return r.error?failure(409):createSuccessResponse(r.data);
 }catch{return failure()}
},true);
