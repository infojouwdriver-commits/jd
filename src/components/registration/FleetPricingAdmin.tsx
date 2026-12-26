'use client';
import {useState} from 'react';
import {api} from '@/lib/api-client';
import {Button} from '@/components/ui/button';
import {useFleetPlan} from '@/components/landing/useFleetPlan';
const fields={activation:'تفعيل لمرة واحدة',monthly:'الاشتراك الشهري',driver:'سائق إضافي',vehicle:'سيارة إضافية',discount:'خصم التفعيل'};
export default function FleetPricingAdmin(){
 const plan=useFleetPlan();
 const [msg,setMsg]=useState(''),[busy,setBusy]=useState(false),[version,setVersion]=useState(0);
 async function submit(e:React.FormEvent<HTMLFormElement>,notice=false){
  e.preventDefault();if(busy)return;
  const f=new FormData(e.currentTarget);
  setBusy(true);setMsg('');
  try{
   const payload=notice?{contract:Number(f.get('contract')),received:f.get('received'),reference:f.get('reference')}:
    {...Object.fromEntries(Object.keys(fields).map(k=>[k,Math.round(Number(f.get(k))*100)])),previous:version||plan.id,until:f.get('until')||null};
   const saved=await api.post<{id:number;end_date?:string}>('/company-registrations/pricing',payload);
   if(!notice)setVersion(saved.id);
   setMsg(notice?'سُجّل الطلب. ينتهي الاشتراك في '+saved.end_date:'تم نشر التسعيرة للتسجيلات الجديدة.');
  }catch{setMsg('تعذّر الحفظ. تحقق من القيم والتاريخ ثم حدّث الصفحة.')}
  finally{setBusy(false)}
 }
 async function startService(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy)return;
  const form=new FormData(e.currentTarget);
  setBusy(true);
  try{
   const r=await api.post<{started:string}>('/company-registrations/pricing',{start:Number(form.get('start')),confirmed:form.has('confirm')});
   setMsg('بدأ الاشتراك بتاريخ '+r.started);
  }catch{setMsg('لم يبدأ الاشتراك. تحقّق من توقيع العقد وتسديد فاتورة التفعيل وإعداد الفواتير.')}
  finally{setBusy(false)}
 }
 const css="block min-h-11 w-full rounded-lg border bg-background px-3";
 return <details className="rounded-2xl border p-5">
  <summary className="cursor-pointer font-semibold">الأسعار والعروض وتجديد العقود</summary>
  <p className="my-4">الأسعار باليورو قبل الضريبة. تسري التعديلات على الطلبات الجديدة فقط. يشمل الاشتراك سائقاً وسيارة.</p>
  <form key={plan.id} className="grid gap-4 sm:grid-cols-3" onSubmit={e=>submit(e)}>
   {Object.entries(fields).map(([k,label])=><label key={k}>{label}<input required className={css} type="number" step="0.01" min={k==='monthly'?1:0} max={10000} name={k} defaultValue={plan[k as keyof typeof fields]/100}/></label>)}
   <label>آخر يوم للخصم<input name="until" type="date" className={css} defaultValue={plan.until||''}/></label>
   <Button disabled={busy}>نشر الأسعار والعرض</Button>
  </form>
  <h3 className="mt-6 font-semibold">بدء الخدمة بعد التفعيل</h3>
  <form className="mt-3 grid gap-4 sm:grid-cols-3" onSubmit={startService}>
   <label>معرّف العقد<input className={css} name="start" type="number" min="1" required/></label>
   <label><input type="checkbox" required name="confirm"/> أؤكد بدء تقديم الخدمة اليوم وإعداد فاتورة الشهر الأول بشكل مستقل.</label>
   <Button disabled={busy}>تأكيد بدء الخدمة</Button>
  </form>
  <h3 className="mt-6 font-semibold">تسجيل طلب خطي بعدم التجديد</h3>
  <form className="mt-3 grid gap-4 sm:grid-cols-3" onSubmit={e=>submit(e,true)}>
   <label>معرّف العقد<input className={css} required type="number" min="1" name="contract"/></label>
   <label>تاريخ استلام الطلب<input className={css} required type="date" name="received"/></label>
   <label>مرجع الطلب الخطي<input className={css} required minLength={3} maxLength={100} name="reference"/></label>
   <Button disabled={busy} variant="outline">تسجيل عدم التجديد</Button>
  </form>
  <p role="status">{msg}</p>
 </details>
}
