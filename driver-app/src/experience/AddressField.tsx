import {withDeviceSearch} from './device-search';
import React,{useEffect,useState} from 'react';
import {Linking,Pressable,View} from 'react-native';
import {randomUUID} from 'expo-crypto';
import {airportQueries,createPlaceSearch,freshSearchPoint,idleSearch,placeField,type NativeAddress} from '../native-addresses';
import type {MeterPoint} from '../trip-meter';
import {usePreferences} from './preferences';
import PickupLocation from './PickupLocation';
import {Button,Field,Icon,Label,Notice,Row} from './ui';

const token=process.env.EXPO_PUBLIC_SEARCH_STORAGE_ALLOWED==='true'?process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN:undefined;

export default function AddressField({label,value,onChange,onSelect,selected,position,disabled,locatePickup=false}:{label:string;value:string;onChange:(value:string)=>void;onSelect:(address:NativeAddress)=>void;selected?:NativeAddress|null;position?:MeterPoint|null;disabled:boolean;locatePickup?:boolean}){
 const {t,colors,language}=usePreferences();
 const [state,setState]=useState(idleSearch);
 const [field]=useState(()=>placeField(withDeviceSearch(createPlaceSearch(token,randomUUID)),setState));
 useEffect(()=>{field.clear();return field.cancel;},[field,language]);
 useEffect(()=>{if(disabled||selected)field.clear();},[field,language,disabled,selected]);
 const search=(text:string,delay?:number)=>field.search(text,language,freshSearchPoint(position),delay);
 const change=(text:string)=>{onChange(text);search(text);};
 return <View style={{gap:10}}>
 <PickupLocation enabled={locatePickup} value={value} disabled={disabled} onSelect={point=>{field.clear();onSelect(point);}}>
  {accessory=><Field autoComplete="off" autoCorrect={false} importantForAutofill="no" accessory={accessory} label={label} value={value} maxLength={500} editable={!disabled} onChangeText={change} returnKeyType="search" onSubmitEditing={()=>search(value,0)}/>}
 </PickupLocation>
 {!value&&!locatePickup&&<Row style={{flexWrap:'wrap'}}>{airportQueries.map(q=><Pressable key={q} accessibilityRole="button" disabled={disabled} onPress={()=>change(q)} style={{padding:10,backgroundColor:colors.raised,borderRadius:12}}><Label size={12}>{q}</Label></Pressable>)}</Row>}
 {state.rows.map((row,index)=><Pressable key={row.label+index} accessibilityRole="button" accessibilityLabel={row.label} disabled={disabled} onPress={()=>void field.pick(row,language,onSelect)} style={{backgroundColor:colors.raised,padding:14,borderRadius:14,gap:5,borderWidth:1,borderColor:index===0?colors.accent:colors.line}}>
  <Row><Icon name="location-outline" color={colors.icon}/><View style={{flex:1,minWidth:0,gap:3}}><Label bold size={15}>{row.title || row.label}</Label>{row.subtitle && <Label muted size={13}>{row.subtitle}</Label>}</View>
  {row.distanceKm!==undefined&&<Label muted size={12}>{row.distanceKm.toFixed(1)} km</Label>}</Row>
 </Pressable>)}
 {state.status==='empty'&&<Notice>{t('addressEmpty')}</Notice>}{state.status==='failed'&&<Notice error>{t('addressError')}</Notice>}
 {selected&&selected.label===value?<Row><Icon name="location" color={colors.icon}/><Label muted size={12}>{t('addressSelected')}</Label></Row>:
 <Button secondary label={t('searchAddress')} icon="search-outline" disabled={disabled||value.trim().length<3||value.trim().length>200} busy={state.status==='busy'} onPress={()=>search(value,0)}/>}
 <Pressable accessibilityRole="link" onPress={()=>{void Linking.openURL('https://www.openstreetmap.org/copyright').catch(()=>undefined);}}><Label muted size={10}>{token?'Mapbox · ':''}{t('addressProvider')} · Digitaal Vlaanderen</Label></Pressable>
 </View>;
}
