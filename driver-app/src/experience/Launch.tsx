import React,{useEffect,useState} from 'react';
import {Animated,Pressable,StyleSheet,View} from 'react-native';
import Svg,{Path} from 'react-native-svg';
import {Brand} from './MapChrome';
import {usePreferences} from './preferences';

const Road=Animated.createAnimatedComponent(Path);
export default function Launch(){
 const {animate,loaded,language}=usePreferences();
 const [done,setDone]=useState(false);
 const [progress]=useState(()=>new Animated.Value(0));
 useEffect(()=>{
  if(!loaded||done)return;
  if(!animate){const id=setTimeout(()=>setDone(true),0);return ()=>clearTimeout(id);}
  const a=Animated.timing(progress,{toValue:1,duration:2600,useNativeDriver:false});
  a.start(({finished})=>{if(finished)setDone(true);});
  return ()=>a.stop();
 },[progress,animate,loaded,done]);
 useEffect(()=>{const timer=setTimeout(()=>setDone(true),3500);return ()=>clearTimeout(timer);},[]);
 if(done)return null;
 const tween=(inputRange:number[],outputRange:number[])=>progress.interpolate({inputRange,outputRange,extrapolate:'clamp'});
 return <Animated.View style={[StyleSheet.absoluteFill,{zIndex:100,backgroundColor:'#102537',opacity:tween([.85,1],[1,0])}]}>
  <Pressable style={{flex:1,justifyContent:'center',alignItems:'center'}} accessibilityRole="button" accessibilityLabel={{ar:'تخطّي',fr:'Passer',nl:'Overslaan',en:'Skip'}[language]} onPress={()=>setDone(true)}>
   <View style={StyleSheet.absoluteFill}>
    <Svg width="100%" height="100%" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
     {[-15,0,15].map(offset=><Road key={offset} transform={'translate('+offset+' 0)'} d="M-60 810 C0 430 370 540 240 310 S400 110 470 -30" fill="none" stroke="#ffce62" strokeWidth={2.2} strokeDasharray={[1300,1300]} strokeDashoffset={tween([0,.42,.71],[1300,0,-1300])}/>)}
    </Svg>
   </View>
   <Animated.View style={{opacity:tween([.38,.63],[0,1]),transform:[{translateY:tween([.35,.67],[18,0])},{scale:1.55}]}}><Brand/></Animated.View>
  </Pressable>
 </Animated.View>;
}
