import React,{useState,useRef,useEffect} from 'react';
import {Animated,Modal,Pressable,ScrollView,Text,View,useWindowDimensions} from 'react-native';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {usePreferences} from './preferences';
import {useSession,useTrip} from './session';
import {useInbox} from './inbox';
import {Icon,type IconName} from './ui';
import {navigationItems} from './NavigationBar';
import {nativeShiftCopy} from './shift-copy';
const gold='#ffce62',navy='#102537';
const labels={
 fr:['Menu','Fermer','Mode jour / nuit','Attente','Taximètre','Hors service'],
 nl:['Menu','Sluiten','Dag / nacht','Wachttijd','Taximeter','Buiten dienst'],
 en:['Menu','Close','Day / night','Waiting','Taximeter','Off duty'],
 ar:['القائمة','إغلاق','الوضع الليلي والنهاري','الانتظار','العدّاد','خارج الوردية'],
};
export function Brand(){
 return <View style={{flexDirection:'row',direction:'ltr',backgroundColor:navy,alignItems:'center',borderRadius:16,paddingHorizontal:14,height:44,gap:9}}>
  <View style={{flexDirection:'row',gap:3,transform:[{skewX:'-23deg'}]}}>{[1,2,3].map(i=><View key={i} style={{width:4,height:17,backgroundColor:gold}}/>)}</View>
  <Text maxFontSizeMultiplier={1.12} style={{color:'white',fontSize:15,fontWeight:'900'}}>JOUW <Text style={{color:gold}}>DRIVER</Text></Text>
 </View>;
}
export function MapHeader({service}:{service?:()=>void}){
 const {language,rtl,animate,isDark,colors,update,t}=usePreferences(),insets=useSafeAreaInsets();
 const {profile}=useSession(),inbox=useInbox(),trip=useTrip();
 const words=labels[language], [open,setOpen]=useState(false);
 const progress=useRef(new Animated.Value(0)).current;
 const width=Math.min(useWindowDimensions().width*.84,360);
 useEffect(()=>{
  if(!open||!animate){progress.setValue(open?1:0);return;}
  const a=Animated.timing(progress,{toValue:1,duration:260,useNativeDriver:true});
  a.start();return ()=>a.stop();
 },[open,progress,animate]);
 const toggle=()=>update({theme:isDark?'light':'dark'});
 function item(icon:IconName,label:string,action:()=>void,count=0){
  return <Pressable key={label} accessibilityRole="button" accessibilityLabel={label} onPress={()=>{setOpen(false);action();}} style={({pressed})=>({flexDirection:rtl?'row-reverse':'row',alignItems:'center',gap:14,minHeight:52,paddingHorizontal:12,borderRadius:14,backgroundColor:pressed?'#264862':'transparent'})}>
   <Icon name={icon} color={gold} size={22}/><Text style={{flex:1,color:'white',fontSize:16,textAlign:rtl?'right':'left'}}>{label}</Text>{count>0&&<Text style={{color:gold}}>{count}</Text>}
  </Pressable>;
 }
 const circle={width:46,height:46,borderRadius:16,backgroundColor:colors.surface,alignItems:'center' as const,justifyContent:'center' as const,elevation:4,shadowOpacity:.12,shadowRadius:8,shadowOffset:{width:0,height:3}};
 return <View style={{flexDirection:rtl?'row-reverse':'row',justifyContent:'space-between',alignItems:'center'}}>
  <Pressable testID="map-menu" accessibilityLabel={words[0]} accessibilityRole="button" style={circle} onPress={()=>setOpen(true)}><Icon name="menu" color={colors.text}/>{(inbox.unreadMessages+inbox.unreadNotifications)>0&&<View style={{position:'absolute',right:6,top:6,width:9,height:9,borderRadius:5,backgroundColor:'#ed623c'}}/>}</Pressable>
  <Brand/>
  <Pressable testID="map-theme" accessibilityRole="button" accessibilityLabel={words[2]} style={circle} onPress={toggle}><Icon name={isDark?'sunny-outline':'moon-outline'} color={colors.text}/></Pressable>
  {open&&<Modal transparent onRequestClose={()=>setOpen(false)}>
   <View style={{flex:1,flexDirection:rtl?'row-reverse':'row',backgroundColor:'#07152188'}}>
    <Animated.View style={{width,backgroundColor:navy,paddingHorizontal:14,paddingTop:insets.top+12,paddingBottom:insets.bottom+12,borderTopEndRadius:24,borderBottomEndRadius:24,transform:[{translateX:progress.interpolate({inputRange:[0,1],outputRange:[rtl?width:-width,0]})}]}}>
     <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><Brand/><Pressable accessibilityRole="button" accessibilityLabel={words[1]} style={{padding:12}} onPress={()=>setOpen(false)}><Icon name="close" color="white"/></Pressable></View>
     <ScrollView>
      <View style={{padding:14,borderBottomColor:'#ffffff25',borderBottomWidth:1,marginBottom:8,gap:5}}>
       <Text style={{fontWeight:'700',fontSize:19,color:'white'}}>{profile?.driver.full_name}</Text>
       <Text style={{color:'#aec2d5'}}>{profile?.company.name}</Text>
      </View>
      {trip.trip&&item('navigate',t('resume'),()=>router.push('/active'))}
      {navigationItems.map(([name,label,icon])=>item(icon,t(label),()=>router.push(name==='index'?'/':('/'+name) as '/trips'|'/revenues'|'/messages'|'/account'),name==='messages'?inbox.unreadMessages:0))}
      {item('notifications-outline',t('bell'),()=>router.push('/notifications'),inbox.unreadNotifications)}
      {item('time-outline',nativeShiftCopy[language].title,service??(()=>router.push('/shifts')))}
      {item('settings-outline',{fr:'Préférences',nl:'Voorkeuren',en:'Preferences',ar:'التفضيلات'}[language],()=>router.push('/settings'))}
      {item(isDark?'sunny-outline':'moon-outline',words[2],toggle)}
     </ScrollView>
    </Animated.View>
    <Pressable style={{flex:1}} accessibilityLabel={words[1]} onPress={()=>setOpen(false)}/>
   </View>
  </Modal>}
 </View>;
}
type Props={status?:string;amount?:number;clock:string;distance:string;tariff?:string;action:string;disabled:boolean;onPress:()=>void;children?:React.ReactNode;onShift?:()=>void;third?:string;thirdLabel?:string};
export function FarePanel({status,amount,clock,distance,tariff,action,disabled,onPress,children,onShift,third,thirdLabel}:Props){
 const {language,locale,rtl,t}=usePreferences(),words=labels[language];
 const small=useWindowDimensions().height<740, inset=useSafeAreaInsets();
 const row=rtl?'row-reverse':'row';
 return <View style={{backgroundColor:'#0e2538',paddingHorizontal:18,paddingTop:10,paddingBottom:Math.max(14,inset.bottom),borderTopLeftRadius:31,borderTopRightRadius:31,gap:small?6:11}}>
  <View style={{width:42,height:4,alignSelf:'center',backgroundColor:'#ffffff47',borderRadius:3}}/>
  <View style={{flexDirection:row,alignItems:'center',justifyContent:'space-between'}}>
   <Pressable testID="shift-control" disabled={!onShift} accessibilityRole={onShift?'button':undefined} onPress={onShift} hitSlop={8} style={{flexDirection:row,alignItems:'center',gap:7,minHeight:28,flexShrink:1}}>
    <View style={{width:9,height:9,borderRadius:5,backgroundColor:status?'#55db99':gold}}/>
    <Text style={{color:status?'#8ee9b7':gold,fontSize:14,flexShrink:1}}>{status??words[5]}</Text>
    {onShift&&<Icon name="chevron-up" color="white" size={16}/>}
   </Pressable>
   <Text numberOfLines={1} style={{color:'#bed0df',maxWidth:'44%'}}>{tariff||words[4]}</Text>
  </View>
  <Text numberOfLines={1} adjustsFontSizeToFit style={{textAlign:'center',fontSize:small?42:54,fontWeight:'800',color:'white',fontVariant:['tabular-nums']}}>{Number.isFinite(amount)?Number(amount).toLocaleString(locale,{minimumFractionDigits:2,maximumFractionDigits:2}):'—'}<Text style={{color:gold,fontSize:28}}> €</Text></Text>
  <View style={{flexDirection:row,marginBottom:4}}>
   {[[clock,t('duration')],[distance,t('distance')],[third??'00:00',thirdLabel??words[3]]].map(([value,label],i)=><View key={label} style={{flex:1,alignItems:'center',gap:3,borderColor:'#ffffff25',borderLeftWidth:i===1?1:0,borderRightWidth:i===1?1:0}}>
    <Text numberOfLines={1} adjustsFontSizeToFit style={{fontVariant:['tabular-nums'],color:'white',fontSize:16,fontWeight:'700'}}>{value}</Text>
    <Text style={{color:'#b6c8d8',fontSize:12}}>{label}</Text>
   </View>)}
  </View>
  {children}
  <Pressable accessibilityRole="button" accessibilityLabel={action} disabled={disabled} onPress={onPress} style={({pressed})=>({backgroundColor:gold,opacity:disabled?.55:pressed?.8:1,borderRadius:17,minHeight:52,alignItems:'center',justifyContent:'center',padding:9})}><Text style={{fontSize:17,fontWeight:'700',color:navy,textAlign:'center'}}>{action}</Text></Pressable>
 </View>;
}
