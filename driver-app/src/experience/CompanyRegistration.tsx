import {inviteHelp,normalizeInvite,fleetCopy,initialPlan,type FleetPlan} from '../registration/fleet-offer';
import React, {useEffect, useRef, useState} from 'react';
import {Alert, Linking, Modal, Pressable, Text} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {randomUUID} from 'expo-crypto';
import {API_ORIGIN, ApiError, driverApi, type CompanyRegistrationReceipt} from '../api';
import {minimalRegistrationCopy,registrationCopy} from '../registration/copy';
import {blankRegistration, chironPortals, companyRegistrationSchema, registrationFields, type CompanyRegistration, type RegistrationField} from '../registration/schema';
import {SUBSCRIPTION_OFFER, subscriptionOfferCopy} from '../registration/subscription-offer';
import {usePreferences} from './preferences';
import {Button, Card, Field, Icon, IconButton, Label, Notice, Row, Screen} from './ui';

const steps = [registrationFields[0],registrationFields[2],registrationFields[3]];
const reviewStep = steps.length;
const englishOffer = {
  title: 'One-year subscription',
  ack: 'I have reviewed the price and term. I will review and sign the contract from my company account after approval.',
};
const passwordField = (name: RegistrationField) => name.endsWith('_password');
const privateField = (name: RegistrationField) => passwordField(name) || name.includes('_client_');

export default function CompanyRegistrationScreen({onClose}: {onClose: () => void}) {
  const {language, colors, animate} = usePreferences();
  const t = registrationCopy[language];
  const m = minimalRegistrationCopy[language];
  const offer = language === 'en' ? englishOffer : subscriptionOfferCopy[language];
  const [requestId] = useState(randomUUID);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(blankRegistration);
  const [sameCompanyPhone,setSameCompanyPhone] = useState(false);
  const [lookupBusy,setLookupBusy] = useState(false);
  const [lookupFailed,setLookupFailed] = useState(false);
  const importedCompany = useRef<{name?:string;address?:string;vat?:string}>({});
  const [showChiron,setShowChiron] = useState(false);
  const titles = [t.steps[0],t.steps[2],t.steps[3],t.steps[4]];
  const [invalid, setInvalid] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [emailCode, setEmailCode] = useState('');
  const [resendAt, setResendAt] = useState(0);
  const [codeSent, setCodeSent] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [rates,setRates]=useState<FleetPlan|null>(null);
  const [referral,setReferral]=useState('');
  const quote=fleetCopy(language,rates||initialPlan);
  useEffect(()=>{
    let live=true;
    driverApi.fleetOffer().then(p=>{if(live&&p?.id){setRates(p);setAcknowledged(false)}}).catch(()=>{});
    return ()=>{live=false};
  },[]);
  const [busy, setBusy] = useState<'code' | 'submit' | null>(null);
  const [uncertain, setUncertain] = useState(false);
  const [receipt, setReceipt] = useState<CompanyRegistrationReceipt | null>(null);
  const inFlight = useRef(false);
  const submitted = useRef<CompanyRegistration | null>(null);

  useEffect(() => {
    if (!resendAt) return;
    const timer = setTimeout(() => setResendAt(0), Math.max(0, resendAt - Date.now()));
    return () => clearTimeout(timer);
  }, [resendAt]);

  function close() {
    if (inFlight.current) return;
    if (receipt || !Object.values(values).some(Boolean)) onClose();
    else Alert.alert(t.discardTitle, t.discardNote, [
      {text: t.stay, style: 'cancel'}, {text: t.discard, style: 'destructive', onPress: onClose},
    ]);
  }

  function draft(): CompanyRegistration {
    return {...values, driver_phone:sameCompanyPhone?'':values.driver_phone,same_company_phone:sameCompanyPhone, request_id: requestId, language, subscription_offer: SUBSCRIPTION_OFFER, subscription_acknowledged: true};
  }

  function validate(all: boolean) {
    const result = companyRegistrationSchema.safeParse(draft());
    const issues = result.success ? [] : result.error.issues.map(issue => String(issue.path[0]));
    if (Boolean(values.chiron_prod_client_id.trim()) !== Boolean(values.chiron_prod_client_secret.trim())) {
      issues.push(values.chiron_prod_client_id.trim() ? 'chiron_prod_client_secret' : 'chiron_prod_client_id');
    }
    const fields = all ? issues : issues.filter(name => steps[step]?.some(field => field === name));
    setInvalid(fields);
    if (!fields.length) return true;
    if (all) {
      const first = steps.findIndex(group => group.some(field => fields.includes(field)));
      if (first >= 0) setStep(first);
      if (fields.some(name=>name.startsWith('chiron_'))) setShowChiron(true);
    }
    setMessage(t.invalid);
    return false;
  }

  function change(name: RegistrationField, value: string) {
    if(name==='kbo_number'){
      const imported=importedCompany.current;
      importedCompany.current={};
      setLookupFailed(false);
      setValues(current=>({...current,kbo_number:value,
        company_name:current.company_name===imported.name?'':current.company_name,
        vat_number:current.vat_number===imported.vat?'':current.vat_number,
        company_address:current.company_address===imported.address?'':current.company_address}));
    }else{
      setValues(current=>({...current,[name]:value}));
      if(name==='vat_number')delete importedCompany.current.vat;
      if(name==='company_name')delete importedCompany.current.name;
      if(name==='company_address')delete importedCompany.current.address;
    }
    setInvalid(current => current.filter(field => field !== name));
    if (name === 'company_email') {
      setEmailCode('');
      setCodeSent(false);
      setResendAt(0);
    }
  }

  async function lookupCompany() {
    if (lookupBusy || !values.kbo_number.trim()) return;
    setLookupBusy(true);
    setLookupFailed(false);
    try {
      const data=await driverApi.lookupCompanyRegistration(values.kbo_number,language==='nl'?'nl':'fr');
      const name=values.company_name.trim()?'':data.name??'';
      const address=values.company_address.trim()?'':data.address??'';
      const vat=values.vat_number.trim()?'':'BE'+data.kbo_number;
      importedCompany.current={vat:vat||undefined,name:name||undefined,address:address||undefined};
      setValues(current=>({...current,kbo_number:data.kbo_number,
        company_name:name||current.company_name,company_address:address||current.company_address,vat_number:vat||current.vat_number}));
      setInvalid(current=>current.filter(field=>field!=='kbo_number'&&!(field==='vat_number'&&vat)&&!(field==='company_name'&&name)&&!(field==='company_address'&&address)));
    } catch {
      setLookupFailed(true);
    } finally {
      setLookupBusy(false);
    }
  }

  async function sendCode() {
    if (inFlight.current || uncertain || Date.now() < resendAt || !validate(true)) return;
    inFlight.current = true;
    setBusy('code');
    setMessage('');
    setCodeSent(false);
    try {
      await driverApi.sendCompanyRegistrationCode({email: values.company_email.trim().toLowerCase(), request_id: requestId, language});
      setEmailCode('');
      setCodeSent(true);
      setResendAt(Date.now() + 60000);
    } catch (error) {
      setMessage(error instanceof ApiError && error.status === 429 ? t.rateLimit : t.codeError);
    } finally {
      inFlight.current = false;
      setBusy(null);
    }
  }

  async function advance() {
    if (inFlight.current) return;
    setMessage('');
    if (step < reviewStep) {
      if (validate(false)) setStep(step + 1);
      return;
    }
    if (!submitted.current && (!validate(true) || !acknowledged || !/^\d{6}$/.test(emailCode))) return;
    if(!rates)return;
    if (!submitted.current && referral && !/^[A-F0-9]{12}$/.test(normalizeInvite(referral))) {setMessage(inviteHelp[language]);return;}
    const body = submitted.current ?? {...draft(),plan_id:rates.id,activation_quote:rates.activation-rates.discount,referral:normalizeInvite(referral),email_code:emailCode};
    submitted.current = body;
    inFlight.current = true;
    setBusy('submit');
    try {
      const result = await driverApi.registerCompany(body);
      setReceipt(result);
      setValues(blankRegistration());
      setEmailCode('');
      submitted.current = null;
    } catch (error) {
      const status = error instanceof ApiError ? error.status : 0;
      if ([400, 403, 409, 422].includes(status) || (status === 429 && !uncertain)) submitted.current = null;
      setUncertain(submitted.current !== null);
      if (status === 403) {
        setEmailCode('');
        setCodeSent(false);
        setResendAt(0);
      }
      setMessage(status === 422 ? inviteHelp[language] : status === 400 ? t.invalid : status === 403 ? t.codeError
        : status === 409 ? t.duplicate : status === 429 ? t.rateLimit : t.serverError);
    } finally {
      inFlight.current = false;
      setBusy(null);
    }
  }

  function field(name: RegistrationField) {
    const email = name === 'company_email';
    const phone = name.endsWith('_phone');
    const password = passwordField(name);
    const secret = password || name.endsWith('_client_secret');
    const hint = password ? t.passwordHint : name === 'driver_phone' ? t.phoneHint : name === 'kbo_number' ? t.kboHint : '';
    return <React.Fragment key={name}>
      <Field label={name==='bestuurderspas'?m.optionalCard:name==='driver_password'?m.optionalPassword:t[name]}
        value={name==='driver_phone'&&sameCompanyPhone?values.company_phone:values[name]}
        onChangeText={value => change(name, value)} editable={!busy&&!lookupBusy&&!(name==='driver_phone'&&sameCompanyPhone)}
        secureTextEntry={secret} keyboardType={email ? 'email-address' : phone ? 'phone-pad' : 'default'}
        autoComplete={password ? 'new-password' : email ? 'email' : phone ? 'tel' : 'off'}
        autoCapitalize={email || privateField(name) ? 'none' : 'sentences'}
        autoCorrect={false} maxLength={password ? 72 : secret ? 2048 : name.includes('_client_id') ? 512 : 400}/>
      {invalid.includes(name) ? <Label size={13} color={colors.danger}>{t.fieldError} {hint}</Label>
        : !!hint && <Label muted size={13}>{hint}</Label>}
      {name==='driver_password'&&<Label muted size={13}>{m.passwordLater}</Label>}
    </React.Fragment>;
  }

  function openReference(url: string) {
    void Linking.openURL(url).catch(() => setMessage(t.serverError));
  }

  return <Modal animationType={animate ? "slide" : "none"} onRequestClose={close}>
    <SafeAreaProvider>
      <Screen key={receipt ? 'receipt' : step} title={receipt ? t.success : t.start} icon={receipt ? 'checkmark-circle-outline' : 'business-outline'}
        action={<IconButton label={t.close} icon="close-outline" onPress={close} disabled={!!busy}/>}>
        {receipt ? <Card>
          <Notice>{receipt.status === 'pending' ? t.successNote : receipt.status === 'approved' ? t.approved : t.rejected}</Notice>
          <Label muted size={13}>{t.reference}</Label>
          <Text selectable style={{color: colors.text, writingDirection: 'ltr'}}>{receipt.request_id}</Text>
          <Button label={t.driverLogin} onPress={onClose}/>
        </Card> : <>
          <Row><Label size={14} muted numeric>{step + 1} / {titles.length}</Label><Label bold size={20}>{titles[step]}</Label></Row>
          {step === 0 && <>
            <Label muted size={14}>{t.intro}</Label>
            <Button secondary label={m.social} icon="open-outline" disabled={lookupBusy}
              onPress={()=>openReference(API_ORIGIN+'/register-company?lang='+(language==='en'?'fr':language))}/>
          </>}
          {step < reviewStep ? <Card>
            {step===0&&<>
              {field('kbo_number')}
              <Button secondary label={m.registry} icon="search-outline" busy={lookupBusy}
                disabled={lookupBusy||!values.kbo_number.trim()} onPress={()=>void lookupCompany()}/>
              {lookupFailed&&<Label muted size={13}>{m.manual}</Label>}
            </>}
            {steps[step].filter(name=>name!=='kbo_number').map(name=>name==='driver_phone'?
              <React.Fragment key={name}>
                <Pressable accessibilityRole="checkbox" accessibilityLabel={m.samePhone}
                  accessibilityState={{checked:sameCompanyPhone}}
                  onPress={()=>{setSameCompanyPhone(value=>!value);setInvalid(current=>current.filter(field=>field!=='driver_phone'));}}>
                  <Row style={{minHeight:44}}><Icon name={sameCompanyPhone?'checkbox-outline':'square-outline'} color={colors.icon}/>
                    <Label size={14}>{m.samePhone}</Label></Row>
                </Pressable>
                {field(name)}
              </React.Fragment>:field(name))}
          </Card> : <>
            <Card>
              <Button secondary label={t.steps[1]} icon="settings-outline" disabled={!!busy||uncertain}
                onPress={()=>setShowChiron(value=>!value)}/>
              {showChiron&&<>
                <Label muted size={13}>{t.secretNote}</Label>
                <Button secondary label={t.testLink} icon="open-outline" onPress={()=>openReference(chironPortals.test)}/>
                <Button secondary label={t.prodLink} icon="open-outline" onPress={()=>openReference(chironPortals.production)}/>
                {registrationFields[1].map(field)}
              </>}
            </Card>
            <Card>
              <Label bold>{offer.title}</Label>
              {rates?<><Label bold>{quote.setup} · {quote.a}</Label>
              <Label muted>{quote.base} · {quote.m} / {{ar:'شهر',fr:'mois',nl:'maand',en:'month'}[language]}</Label>
              <Label muted>{quote.extra} · {quote.d}</Label><Label muted>{quote.car} · {quote.v}</Label>
              <Label muted>{quote.tax}</Label><Label muted>{quote.total}</Label><Label muted>{quote.term}</Label>
              <Label muted>{quote.how}</Label><Field label={quote.code} value={referral} editable={!busy&&!uncertain} onChangeText={value=>setReferral(normalizeInvite(value))} maxLength={128} autoCapitalize="characters" autoCorrect={false}/>
              </>:<Label>{API_ORIGIN}/register-company</Label>}
              <Pressable accessibilityRole="checkbox" accessibilityLabel={offer.ack}
                accessibilityState={{checked: acknowledged, disabled: !!busy || uncertain}}
                disabled={!!busy || uncertain} onPress={() => setAcknowledged(value => !value)}>
                <Row style={{minHeight: 44}}><Icon name={acknowledged ? 'checkbox-outline' : 'square-outline'} color={colors.icon}/>
                  <Label size={14}>{offer.ack}</Label></Row>
              </Pressable>
            </Card>
            <Card>
              <Label bold>{t.emailCode}</Label>
              <Label direction="ltr" muted size={14}>{values.company_email}</Label>
              <Button secondary label={t.sendCode} icon="mail-outline" busy={busy === 'code'}
                disabled={!!busy || !!resendAt || uncertain} onPress={() => void sendCode()}/>
              {codeSent && <Label muted size={13}>{t.codeSent}</Label>}
              <Field label={t.emailCode} value={emailCode} onChangeText={value => setEmailCode(value.replace(/[^0-9]/g, ''))}
                maxLength={6} keyboardType="number-pad" autoComplete="one-time-code" editable={!busy && !uncertain}/>
            </Card>
            <Card>
              <Label bold>{titles[reviewStep]}</Label>
              {(['company_name', 'kbo_number', 'vehicle_brand', 'vehicle_model', 'driver_name'] as const).map(name =>
                <Row key={name} style={{flexWrap: 'wrap'}}>
                  <Label muted size={13}>{t[name]}</Label><Label size={14}>{values[name]}</Label>
                </Row>)}
              <Label muted size={13}>{t.reviewNote}</Label>
            </Card>
          </>}
          {!!message && <Notice error>{message}</Notice>}
          <Button label={step < reviewStep ? t.next : uncertain ? t.retry : t.submit} icon="arrow-forward" busy={busy === 'submit'}
            disabled={!!busy || lookupBusy || (step === reviewStep && !uncertain && (!rates || !acknowledged || emailCode.length !== 6))}
            onPress={() => void advance()}/>
          {step > 0 && <Button secondary label={t.back} disabled={!!busy || uncertain}
            onPress={() => {setMessage(''); setInvalid([]); setStep(step - 1);}}/>}
          {step === reviewStep && <Button secondary label={t.privacy} icon="open-outline" onPress={() => openReference(API_ORIGIN + '/privacy-policy')}/>}
        </>}
      </Screen>
    </SafeAreaProvider>
  </Modal>;
}
