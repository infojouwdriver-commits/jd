'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {Check,ChevronLeft,ChevronRight,Loader2,ShieldCheck} from 'lucide-react';
import {Dialog,DialogContent,DialogTitle,DialogDescription} from '@/components/ui/dialog';
import {AlertDialog,AlertDialogContent,AlertDialogTitle,AlertDialogDescription,AlertDialogCancel,AlertDialogAction,AlertDialogFooter} from '@/components/ui/alert-dialog';
import {Button,buttonVariants} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {useLanguage} from '@/contexts/LanguageContext';
import {blankRegistration as blank,chironPortals,registrationFields as groups,type RegistrationField as Field,type CompanyRegistration} from '@/lib/company-registration';
import {inviteHelp,normalizeInvite,fleetCopy} from '@/lib/fleet-offer';
import {useFleetPlan} from '@/components/landing/useFleetPlan';
import {SUBSCRIPTION_OFFER,subscriptionOfferCopy} from '@/lib/subscription-offer';
import {Checkbox} from '@/components/ui/checkbox';
import {registrationCopy} from './copy';
import {minimalRegistrationCopy} from '../../../driver-app/src/registration/copy';
import {webCompanyRegistrationSchema} from '@/lib/web-company-registration';
import type {CompanyProvider} from '@/lib/company-social';
import {CompanySignInOptions} from './CompanySignInOptions';
import {CompanyRegistryLookup,type RegistryCompany} from './CompanyRegistryLookup';

export type SocialRegistration = {providers:CompanyProvider[];email?:string;identityStatus?:'failed'|'pending'};
const webSteps = {
 ar:{intro:'سجّل الشركة وأول مركبة وسائق. يمكنك إعداد Chiron بعد التسجيل.',chiron:'إعداد Chiron الآن (اختياري)',email:'البريد المؤكّد',useEmail:'التسجيل ببريد آخر',failed:'تعذر تسجيل الدخول بحساب Google أو Apple. أعد المحاولة أو أكمل التسجيل بالبريد.',pending:'حساب الشركة غير متاح للدخول حاليًا. إذا أرسلت الطلب للتو، فهو بانتظار المراجعة.'},
 fr:{intro:'Inscrivez votre société, son premier véhicule et chauffeur. Vous pourrez configurer Chiron après l’inscription.',chiron:'Configurer Chiron maintenant (facultatif)',email:'E-mail vérifié',useEmail:'Utiliser une autre adresse e-mail',failed:'La connexion Google ou Apple a échoué. Réessayez ou inscrivez-vous par e-mail.',pending:'Ce compte ne peut pas encore se connecter. Si vous venez de déposer une demande, elle est en cours de vérification.'},
 nl:{intro:'Registreer uw bedrijf en het eerste voertuig en de eerste chauffeur. U kunt Chiron na registratie instellen.',chiron:'Chiron nu instellen (optioneel)',email:'Geverifieerd e-mailadres',useEmail:'Een ander e-mailadres gebruiken',failed:'Aanmelden met Google of Apple is mislukt. Probeer opnieuw of registreer met e-mail.',pending:'Dit account kan momenteel niet inloggen. Een zojuist ingediende aanvraag wacht op beoordeling.'},
};
const steps=[groups[0],groups[2],groups[3]];
const reviewStep=steps.length;

import './registration.css';
function RegistrationField({name,label,value,onChange,error,disabled,hint,show,hide}:{name:Field;label:string;value:string;onChange:(v:string)=>void;error?:string;disabled:boolean;hint?:string;show:string;hide:string}){
 const [revealed,setRevealed]=useState(false);const secret=/password|client_/.test(name),optional=name.startsWith('chiron_')||name==='bestuurderspas'||name==='driver_password';
 return <div className={`cr-field ${name==='company_address'?'cr-wide':''}`}><Label htmlFor={`registration-${name}`}>{label}{!optional&&<span aria-hidden="true"> *</span>}</Label><div className="cr-input"><Input id={`registration-${name}`} name={name} value={value} required={!optional} disabled={disabled} maxLength={secret?name.includes('password')?72:2048:400} autoCapitalize={secret?'none':undefined} autoCorrect={secret?'off':undefined} autoComplete={name.includes('password')?'new-password':secret?'off':name==='company_email'?'email':name.includes('phone')?'tel':name==='company_address'?'street-address':'off'} type={secret&&!revealed?'password':name==='company_email'?'email':name.includes('phone')?'tel':'text'} dir={secret||/email|phone|vin|plate|number/.test(name)?'ltr':undefined} onChange={e=>onChange(e.target.value)} aria-invalid={!!error} aria-describedby={hint||error?`help-${name}`:undefined}/>{secret&&<Button type="button" variant="ghost" disabled={disabled} aria-label={`${revealed?hide:show} ${label}`} aria-pressed={revealed} onClick={()=>setRevealed(v=>!v)}>{revealed?hide:show}</Button>}</div>{(hint||error)&&<p id={`help-${name}`} className={error?'cr-field-error':'cr-hint'}>{error||hint}</p>}</div>;
}
export default function CompanyRegistrationDialog({open,onClose,social}:{open:boolean;onClose:()=>void;social?:SocialRegistration}){
 const {language}=useLanguage(),t=registrationCopy[language],w=webSteps[language],offer=subscriptionOfferCopy[language],rtl=language==='ar';const titles=[t.steps[0],t.steps[2],t.steps[3],t.steps[4]];const [useEmail,setUseEmail]=useState(false);const verifiedEmail=useEmail?undefined:social?.email;const [acknowledged,setAcknowledged]=useState(false);const [step,setStep]=useState(0),[values,setValues]=useState(()=>({...blank(),company_email:verifiedEmail??''})),[errors,setErrors]=useState<Record<string,string>>({}),[error,setError]=useState(''),[busy,setBusy]=useState(false),[uncertain,setUncertain]=useState(false),[discard,setDiscard]=useState(false),[receipt,setReceipt]=useState<{request_id:string;status:string}|null>(null);const [requestId]=useState(()=>crypto.randomUUID());const form=useRef<HTMLFormElement>(null),heading=useRef<HTMLHeadingElement>(null),flight=useRef(false),sent=useRef<CompanyRegistration|null>(null),alive=useRef(true);
 const plan=useFleetPlan(),pricing=fleetCopy(language,plan);
 const [referral,setReferral]=useState('');
 useEffect(()=>{
  const read=()=>{const match=/^#invite-([A-F0-9]{12})$/i.exec(location.hash);if(match)setReferral(match[1].toUpperCase())};
  read();window.addEventListener('hashchange',read);return ()=>window.removeEventListener('hashchange',read);
 },[]);
 useEffect(()=>{setAcknowledged(false)},[plan.id,plan.discount]);
 const m=minimalRegistrationCopy[language];
 const [sameCompanyPhone,setSameCompanyPhone]=useState(false);
 const [showChiron,setShowChiron]=useState(false);
 const [emailCode,setEmailCode]=useState(''),[codeSending,setCodeSending]=useState(false),[codeSent,setCodeSent]=useState(false),[codeCooldown,setCodeCooldown]=useState(0);
 useEffect(()=>{if(codeCooldown<=0)return;const timer=setTimeout(()=>setCodeCooldown(n=>n-1),1000);return()=>clearTimeout(timer);},[codeCooldown]);
 async function sendEmailCode(){if(codeSending||codeCooldown>0||busy||uncertain)return;setCodeSending(true);setError('');try{const r=await fetch('/next_api/auth/send-verification',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({email:values.company_email,type:'company-registration',request_id:requestId,language}),signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error();if(alive.current){setCodeSent(true);setCodeCooldown(60);}}catch{if(alive.current)setError(t.codeError);}finally{if(alive.current)setCodeSending(false);}}
 const trigger=useRef<HTMLElement|null>(typeof document==='undefined'?null:document.activeElement as HTMLElement);
 useEffect(()=>{if(receipt)heading.current?.focus();},[receipt]);
 const dirty=Object.entries(values).some(([field,value])=>field==='company_email'?value!==(verifiedEmail??''):Boolean(value))&&!receipt;
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;};},[]);
 useEffect(()=>{if(!dirty)return;const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue='';};window.addEventListener('beforeunload',warn);return()=>window.removeEventListener('beforeunload',warn);},[dirty]);
 function close(){if(busy)return;if(dirty)setDiscard(true);else onClose();}
 function validate(all=false){const p=webCompanyRegistrationSchema.safeParse({...values,driver_phone:sameCompanyPhone?'':values.driver_phone,same_company_phone:sameCompanyPhone,request_id:requestId,language,subscription_offer:SUBSCRIPTION_OFFER,subscription_acknowledged:acknowledged});const relevant=p.success?[]:p.error.issues.filter(i=>all||steps[step]?.includes(i.path[0] as Field));if(!verifiedEmail&&(all||step===0)&&!values.company_password)relevant.push({code:'custom',path:['company_password'],message:t.fieldError});if(all&&Boolean(values.chiron_prod_client_id.trim())!==Boolean(values.chiron_prod_client_secret.trim()))relevant.push({code:'custom',path:['chiron_prod_client_id'],message:t.fieldError});const next=Object.fromEntries(relevant.map(i=>[i.path[0],t.fieldError]));setErrors(next);if(relevant.length){if(relevant.some(i=>String(i.path[0]).startsWith('chiron_')))setShowChiron(true);if(all){const target=steps.findIndex(g=>g.includes(relevant[0].path[0] as Field));if(target>=0)setStep(target);}setError(t.invalid);requestAnimationFrame(()=>form.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus());return false;}setError('');return true;}
 async function submit(e:React.FormEvent){e.preventDefault();if(flight.current)return;if(step<reviewStep){if(validate()){setStep(n=>n+1);requestAnimationFrame(()=>heading.current?.focus());}return;}if(!uncertain&&referral&&!/^[A-F0-9]{12}$/.test(normalizeInvite(referral))){setError(inviteHelp[language]);return;}if(!uncertain&&!validate(true))return;if(!uncertain&&!verifiedEmail&&!/^\d{6}$/.test(emailCode)){setError(t.codeError);return;}flight.current=true;setBusy(true);setError('');const body=sent.current??{...values,driver_phone:sameCompanyPhone?'':values.driver_phone,same_company_phone:sameCompanyPhone,request_id:requestId,language,subscription_offer:SUBSCRIPTION_OFFER,subscription_acknowledged:true as const,plan_id:plan.id,activation_quote:plan.activation-plan.discount,referral:normalizeInvite(referral),email_code:verifiedEmail?undefined:emailCode};sent.current=body;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
 try{const r=await fetch('/next_api/company-registrations',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'same-origin',signal:controller.signal});if(!r.ok){if(r.status===422){sent.current=null;setUncertain(false);setError(inviteHelp[language]);return;}if([400,403,409,429].includes(r.status)){sent.current=null;setUncertain(false);throw new Error(r.status===403?(verifiedEmail?w.failed:t.codeError):r.status===409?t.duplicate:r.status===429?t.rateLimit:t.invalid);}throw Error(t.serverError);}const result=await r.json();if(result.success!==true||result.data?.request_id!==requestId||!['pending','approved','rejected'].includes(result.data.status))throw Error(t.serverError);if(alive.current){setReceipt(result.data);setValues(blank());setEmailCode('');sent.current=null;setUncertain(false);}}
 catch(e){if(alive.current){if(sent.current)setUncertain(true);setError(e instanceof Error&&new Set<string>([t.duplicate,t.rateLimit,t.invalid,t.codeError,w.failed]).has(e.message)?e.message:t.serverError);}}finally{clearTimeout(timer);flight.current=false;if(alive.current)setBusy(false);}
 }
 const importedCompany=useRef<Pick<Partial<RegistryCompany>,'name'|'address'>&{vat?:string}>({});
 function applyRegistryCompany(number:string,company:RegistryCompany){
  if(values.kbo_number!==number)return;
  const updated={
   kbo_number:company.kbo_number,
   name:!values.company_name.trim()?company.name:undefined,
   address:!values.company_address.trim()?company.address:undefined,
  };
  const vat=values.vat_number.trim()?'':'BE'+company.kbo_number;
  if(vat)importedCompany.current.vat=vat;
  if(updated.name)importedCompany.current.name=updated.name;
  if(updated.address)importedCompany.current.address=updated.address;
  setValues(old=>({...old,kbo_number:updated.kbo_number,company_name:updated.name??old.company_name,
   company_address:updated.address??old.company_address,vat_number:vat||old.vat_number}));
  setErrors(old=>({...old,kbo_number:'',company_name:updated.name?'':old.company_name,
   company_address:updated.address?'':old.company_address,vat_number:vat?'':old.vat_number}));
 }
 function changeField(name:Field,value:string){
  if(name==='kbo_number'){
   const imported=importedCompany.current;
   importedCompany.current={};
   setValues(old=>({...old,kbo_number:value,
    company_name:old.company_name===imported.name?'':old.company_name,
    vat_number:old.vat_number===imported.vat?'':old.vat_number,
    company_address:old.company_address===imported.address?'':old.company_address}));
  }else{
   setValues(old=>({...old,[name]:value}));
   if(name==='vat_number')delete importedCompany.current.vat;
   if(name==='company_name')delete importedCompany.current.name;
   if(name==='company_address')delete importedCompany.current.address;
  }
  if(name==='company_email'){setEmailCode('');setCodeSent(false);setCodeCooldown(0);}
  setErrors(old=>({...old,[name]:''}));
 }
 const hints=(key:Field)=>key.includes('password')?t.passwordHint:key==='driver_phone'?t.phoneHint:key==='kbo_number'?t.kboHint:undefined;
 const field=(name:Field)=><RegistrationField key={name} name={name} label={name==='bestuurderspas'?m.optionalCard:name==='driver_password'?m.optionalPassword:t[name]} value={name==='driver_phone'&&sameCompanyPhone?values.company_phone:values[name]} onChange={value=>changeField(name,value)} error={errors[name]} disabled={busy||uncertain||(name==='driver_phone'&&sameCompanyPhone)} hint={name==='driver_password'?`${t.passwordHint} ${m.passwordLater}`:hints(name)} show={t.show} hide={t.hide}/>;
 return <><Dialog open={open} onOpenChange={next=>{if(!next)close();}}><DialogContent onCloseAutoFocus={e=>{e.preventDefault();if(trigger.current?.isConnected)trigger.current.focus();}} className="cr-dialog" dir={rtl?'rtl':'ltr'} closeLabel={t.close} closeDisabled={busy} onOpenAutoFocus={e=>{e.preventDefault();heading.current?.focus();}}><header className="cr-header"><span className="cr-brand">JOUW DRIVER</span><DialogTitle ref={heading} tabIndex={-1}>{receipt?t.success:t.title}</DialogTitle><DialogDescription>{receipt?(receipt.status==='pending'?t.successNote:receipt.status==='approved'?t.approved:t.rejected):w.intro}</DialogDescription></header>
 {receipt?<div className="cr-success"><ShieldCheck size={48}/><p>{receipt.status==='pending'?t.reviewNote:receipt.status==='approved'?t.approved:t.rejected}</p><small>{t.reference}</small><code dir="ltr">{receipt.request_id}</code><div className="cr-actions"><Link className={buttonVariants()} href="/login?portal=company">{t.login}</Link><Link className={buttonVariants({variant:"outline"})} href="/driver-login">{t.driverLogin}</Link></div></div>:<form ref={form} noValidate onSubmit={submit} className="cr-form"><ol className="cr-steps" aria-label={t.title}>{titles.map((s,i)=><li key={s} aria-current={step===i?'step':undefined}><span>{i<step?<Check size={15}/>:i+1}</span><b>{s}</b></li>)}</ol><div className="cr-body" key={step}><h3>{titles[step]}</h3>{step===reviewStep?<><section className="cr-environment"><h4>{offer.title}</h4><p>{pricing.setup} · {pricing.a}</p><p>{pricing.base} · {pricing.m} / {language==='ar'?'شهر':language==='fr'?'mois':'maand'}</p><p>{pricing.extra} · {pricing.d}</p><p>{pricing.car} · {pricing.v}</p><p>{pricing.tax}</p><p>{pricing.total}</p><p>{pricing.term}</p>
 <p>{pricing.how}</p><label>{pricing.code}<input className="block rounded border bg-transparent p-2" dir="ltr" maxLength={12} value={referral} disabled={busy||uncertain} autoComplete="off" spellCheck={false} onPaste={e=>{const code=normalizeInvite(e.clipboardData.getData('text'));if(/^[A-F0-9]{12}$/.test(code)){e.preventDefault();setReferral(code)}}} onChange={e=>setReferral(normalizeInvite(e.target.value))}/></label><div className="flex items-start gap-3"><Checkbox id="subscription-ack" checked={acknowledged} disabled={busy||uncertain} onCheckedChange={v=>setAcknowledged(v===true)} aria-invalid={!!errors.subscription_acknowledged}/><Label htmlFor="subscription-ack">{offer.ack}</Label></div></section>{!verifiedEmail&&<section className="cr-environment"><Label htmlFor="registration-email-code">{t.emailCode}</Label><p dir="ltr">{values.company_email}</p><div className="cr-input"><Input id="registration-email-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={emailCode} disabled={busy||uncertain} onChange={e=>setEmailCode(e.target.value.replace(/[^0-9]/g,''))} aria-describedby="registration-code-note"/><Button type="button" variant="outline" disabled={busy||uncertain||codeSending||codeCooldown>0} onClick={sendEmailCode}>{codeSending?<Loader2 size={16} className="animate-spin"/>:t.sendCode}{codeCooldown>0?` (${codeCooldown})`:''}</Button></div><p id="registration-code-note" role="status">{codeSent?t.codeSent:''}</p></section>}<section className="cr-environment"><Button type="button" variant="outline" aria-expanded={showChiron} aria-controls={showChiron?'registration-chiron-options':undefined} disabled={busy||uncertain} onClick={()=>setShowChiron(value=>!value)}>{w.chiron}</Button>{showChiron&&<div id="registration-chiron-options" className="mt-4"><p><a href={chironPortals.test} target="_blank" rel="noopener noreferrer" className="underline">{t.testLink}</a> · <a href={chironPortals.production} target="_blank" rel="noopener noreferrer" className="underline">{t.prodLink}</a></p><div className="cr-grid">{groups[1].map(field)}</div><p>{t.secretNote}</p></div>}</section><div className="cr-review">{steps.map((g,i)=><section key={i}><h4>{titles[i]}</h4>{g.filter(k=>!/password|client_/.test(k)).map(k=><div key={k}><span>{t[k]}</span><strong dir={/phone|vin|plate|number|email/.test(k)?'ltr':undefined}>{(k==='driver_phone'&&sameCompanyPhone?values.company_phone:values[k])||'—'}</strong></div>)}</section>)}</div><p className="cr-review-note"><ShieldCheck size={22}/>{t.reviewNote}</p></>:<>{step===0&&<>{social?.identityStatus&&<p className="cr-error" role="alert">{w[social.identityStatus]}</p>}{verifiedEmail?<div className="cr-environment"><p>{w.email} <bdi>{verifiedEmail}</bdi></p><Button type="button" variant="outline" onClick={()=>{setUseEmail(true);setValues(old=>({...old,company_email:'',company_password:''}));}}>{w.useEmail}</Button></div>:<CompanySignInOptions providers={social?.providers??[]}/>}</>}<div className="cr-grid">{step===0&&<CompanyRegistryLookup number={values.kbo_number} language={language} disabled={busy||uncertain} onFound={applyRegistryCompany}>{field('kbo_number')}</CompanyRegistryLookup>}{steps[step].filter(name=>name!=='kbo_number'&&(!verifiedEmail||!['company_email','company_password'].includes(name))).map(name=>name==='driver_phone'?<div key={name} className="grid gap-2">
  <div className="flex items-center gap-2"><Checkbox id="registration-same-phone" checked={sameCompanyPhone} disabled={busy||uncertain}
   onCheckedChange={value=>{setSameCompanyPhone(value===true);setErrors(old=>({...old,driver_phone:''}));}}/><Label htmlFor="registration-same-phone">{m.samePhone}</Label></div>
  {field(name)}
 </div>:field(name))}</div></>}{error&&<div className="cr-error" role="alert">{error}</div>}</div><footer className="cr-footer"><Link href="/privacy-policy" target="_blank" rel="noopener noreferrer">{t.privacy}</Link><div>{step>0&&<Button type="button" variant="outline" disabled={busy||uncertain} onClick={()=>{setStep(n=>n-1);setError('');requestAnimationFrame(()=>heading.current?.focus());}}><ChevronLeft size={16}/>{t.back}</Button>}<Button type="submit" disabled={busy} aria-busy={busy}>{busy?<Loader2 size={16} className="animate-spin"/>:<ChevronRight size={16}/>} {step<reviewStep?t.next:uncertain?t.retry:t.submit}</Button></div></footer></form>}
 </DialogContent></Dialog><AlertDialog open={discard} onOpenChange={setDiscard}><AlertDialogContent dir={rtl?'rtl':'ltr'}><AlertDialogTitle>{t.discardTitle}</AlertDialogTitle><AlertDialogDescription>{t.discardNote}</AlertDialogDescription><AlertDialogFooter><AlertDialogCancel>{t.stay}</AlertDialogCancel><AlertDialogAction onClick={()=>{setDiscard(false);setValues({...blank(),company_email:verifiedEmail??''});sent.current=null;onClose();}}>{t.discard}</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog></>;
}
