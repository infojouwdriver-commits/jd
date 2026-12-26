'use client';
import {useEffect,useState} from 'react';
import {initialPlan,type FleetPlan} from '@/lib/fleet-offer';
export function useFleetPlan(){
 const [plan,setPlan]=useState<FleetPlan>(initialPlan);
 useEffect(()=>{const c=new AbortController();
 fetch('/next_api/company-registrations/pricing',{cache:'no-store',signal:c.signal})
 .then(r=>r.ok?r.json():null).then(x=>{if(x?.data?.id)setPlan(x.data)}).catch(()=>{});
 return ()=>c.abort()},[]);
 return plan;
}
