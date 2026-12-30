import React,{useState,useCallback} from 'react';
import {View,ScrollView,StyleSheet,useWindowDimensions} from 'react-native';
import {router,useFocusEffect} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import DriverMap from '../DriverMap';
import BillingReminder from './BillingReminder';
import ShiftCard from './ShiftCard';
import {useSession,useTrip} from './session';
import {usePreferences} from './preferences';
import {useShifts} from './shift-state';
import {nativeShiftCopy} from './shift-copy';
import {Button,IconButton,Notice,Screen} from './ui';
import {MapHeader,FarePanel} from './MapChrome';

export default function Home(){
 const {profile,position,error}=useSession();
 const trip=useTrip(),shift=useShifts(),insets=useSafeAreaInsets();
 const {t,colors,language,locale}=usePreferences(),copy=nativeShiftCopy[language];
 const [service,setService]=useState(false),[focused,setFocused]=useState(true);
 const [bottom,setBottom]=useState(270),{height}=useWindowDimensions();
 useFocusEffect(useCallback(()=>{setFocused(true);return ()=>setFocused(false);},[]));
 const status=shift.active?.work_status;
 const needsShift=!trip.trip&&(!shift.active||!!shift.pending||!!shift.error||status==='break');
 const openService=()=>setService(true);
 const go=()=>router.push('/active');
 const active=trip.trip;
 const clock=[Math.floor(trip.seconds/3600),Math.floor(trip.seconds/60)%60,trip.seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
 return <View style={{flex:1,backgroundColor:colors.bg}}>
  <BillingReminder/>
  {service?<Screen title={copy.title} action={<IconButton label={t('map')} icon="close" onPress={()=>setService(false)}/>}>
   <ShiftCard/>
   {shift.active&&<Button label={t(active?'resume':'start')} disabled={!active&&(needsShift||shift.busy||trip.pending>0)} onPress={()=>{setService(false);go();}}/>}
  </Screen>:<>
   {focused&&<View style={StyleSheet.absoluteFill}><DriverMap fullScreen={{top:insets.top+68,bottom:bottom+8}} position={position}/></View>}
   <View style={{position:'absolute',top:insets.top+10,left:16,right:16,gap:8}}>
    <MapHeader service={openService}/>
    <ScrollView style={{maxHeight:height*.2}}>
     {profile?.company.is_test&&<Notice>{t('trialAccount')}</Notice>}
     {!!error&&<Notice error>{t(error==='security'?'securityError':error as 'error')}</Notice>}
     {trip.pending>0&&<Button secondary label={t('syncPending')+' · '+trip.pending} onPress={go}/>}
    </ScrollView>
   </View>
   <View onLayout={e=>setBottom(e.nativeEvent.layout.height)} style={{position:'absolute',bottom:0,left:0,right:0}}>
    <FarePanel status={active?t('active'):status?copy[status]:undefined}
     tariff={active?.tariffQuote?.code} amount={active?.proposedPrice??0}
     clock={active?clock:'00:00'} distance={(active?.meter.distanceKm??0).toLocaleString(locale,{minimumFractionDigits:2,maximumFractionDigits:2})+' '+t('km')}
     third={active?t(active.paymentMethod==='cash'?'cash':'card'):undefined} thirdLabel={active?t('payment'):undefined}
     action={active?t('resume'):needsShift?(shift.pending||shift.error||status==='break'?copy.title:copy.start):t('start')}
     disabled={!active&&!needsShift&&(shift.busy||trip.pending>0||!shift.ready)} onPress={needsShift?openService:go} onShift={openService}/>
   </View>
  </>}
 </View>;
}
