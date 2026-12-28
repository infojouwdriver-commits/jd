import React from 'react';
import {View} from 'react-native';
import {router} from 'expo-router';
import DriverMap from '../DriverMap';
import BillingReminder from './BillingReminder';
import ShiftCard from './ShiftCard';
import {useSession,useTrip} from './session';
import {usePreferences} from './preferences';
import {useInbox} from './inbox';
import {useShifts} from './shift-state';
import {nativeShiftCopy} from './shift-copy';
import {Button,Card,Icon,IconButton,Label,Notice,Row,Screen,SectionHeading} from './ui';

export default function Home(){
 const {profile,position,error}=useSession();
 const trip=useTrip(),inbox=useInbox(),shift=useShifts();
 const {t,colors,rtl,language}=usePreferences();
 const copy=nativeShiftCopy[language];
 const {company,driver}=profile!;
 const tripDisabled=!trip.trip&&(shift.active?.work_status==='break'||!!shift.pending||shift.busy||trip.pending>0);

 return <Screen>
  <Row style={{justifyContent:'space-between',gap:10}}>
   <View style={{flex:1}}>
    <Label muted size={12}>{t('hello')} · {company.name}</Label>
    <Label size={22} bold>{driver.full_name}</Label>
   </View>
   <IconButton label={`${t('bell')}${inbox.unreadNotifications?` · ${inbox.unreadNotifications}`:''}`}
    icon="notifications-outline" count={inbox.unreadNotifications} onPress={()=>router.push('/notifications')}/>
  </Row>
  <BillingReminder/>
  {company.is_test&&<Notice>{t('trialAccount')}</Notice>}
  <View style={{overflow:'hidden',borderRadius:22,backgroundColor:colors.hero}}>
   <DriverMap compact position={position} showLocate={false}/>
   <Row style={{paddingHorizontal:16,paddingVertical:12,justifyContent:'space-between'}}>
    <Row style={{flex:1,gap:7}}>
     <Icon name="navigate" color={colors.accent} size={16}/>
     <View style={{flex:1}}><Label size={12} bold color={colors.heroText}>JOUW DRIVER</Label></View>
    </Row>
    <View style={{flexShrink:1}}><Label size={13} color={colors.heroMuted}>{t(driver.status==='active'?'activeStatus':'otherStatus')}</Label></View>
   </Row>
  </View>
  {(trip.trip||shift.active)&&<Card style={{borderColor:colors.icon,gap:10,borderRadius:20}}>
   <SectionHeading title={trip.trip?t('active'):copy.nextTrip} icon="navigate-circle-outline"/>
   <Label muted size={14}>{trip.trip?t('syncLocal'):t('readyNote')}</Label>
   <Button label={t(trip.trip?'resume':'start')} icon={trip.trip?'navigate':rtl?'arrow-back':'arrow-forward'}
    disabled={tripDisabled} onPress={()=>router.push('/active')}/>
  </Card>}
  {error&&<Notice error>{t(error==='security'?'securityError':error as 'error')}</Notice>}
  {trip.pending>0&&<Notice>{t('syncPending')}: {trip.pending}</Notice>}
  <ShiftCard/>
  <Card>
   <SectionHeading title={t('messages')} icon="chatbubbles-outline"
    detail={inbox.unreadMessages?`${inbox.unreadMessages} ${t('unread')}`:undefined}/>
   {inbox.messages[0]&&<Label bold size={15}>{inbox.messages[0].subject}</Label>}
   <Label muted size={13}>{t('inboxNote')}</Label>
   <Button secondary label={t('messages')} icon={rtl?'arrow-back':'arrow-forward'} onPress={()=>router.push('/messages')}/>
  </Card>
 </Screen>;
}
