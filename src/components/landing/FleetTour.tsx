"use client";
import {useState,type MouseEventHandler} from 'react';
import {ArrowUpRight, ArrowDown, MapPin, Car, ReceiptText} from 'lucide-react';
import type {AppLanguage} from '@/contexts/LanguageContext';
import type {CinematicText} from './cinematic/copy';

const copy={
 ar:['أسطول التاكسي','بين يديك.','تابع السائقين على الخريطة، راجع الرحلات، واحسب مستحقات كل سائق من مكان واحد.','احسب التكلفة','وردية','رحلة','إيرادات','بداية الوردية','إلى المطار','إجمالي الرحلة','المسافة','طريقة الدفع','بطاقة','عداد البداية'],
 fr:['Votre flotte de taxis,','à portée de main.','Localisez vos chauffeurs, suivez les courses et calculez le solde de chacun au même endroit.','Calculer le tarif','Service','Course','Recettes','Début de service','Vers l’aéroport','Total de la course','Distance','Paiement','Carte','Compteur initial'],
 nl:['Uw taxivloot,','binnen handbereik.','Volg chauffeurs op de kaart, bekijk ritten en bereken het saldo per chauffeur op één plek.','Bereken uw prijs','Dienst','Rit','Omzet','Start dienst','Naar de luchthaven','Ritbedrag','Afstand','Betaling','Kaart','Beginstand']
};
export default function FleetTour({locale,t,onRegister}:{locale:AppLanguage;t:CinematicText;onRegister:MouseEventHandler<HTMLButtonElement>}){
 const [step,select]=useState(1);
 const c=copy[locale];
 return <section id="experience" className="fleet-tour">
  <div className="tour-copy">
   <p className="jd-eyebrow"><span aria-hidden="true"/> JOUW DRIVER &nbsp; / &nbsp; BELGIUM</p>
   <h1>{c[0]} <em>{c[1]}</em></h1>
   <p>{c[2]}</p>
   <div><button className="jd-button" onClick={onRegister}>{t.register}<ArrowUpRight size={18}/></button>
    <a href="#subscription">{c[3]} <ArrowDown size={16}/></a></div>
  </div>
  <div className="tour-board">
   <div className="tour-switch">{[MapPin,Car,ReceiptText].map((Icon,i)=>
    <button type="button" key={i} aria-pressed={i===step} aria-controls="tour-detail" onClick={()=>select(i)}><Icon size={17}/>{c[4+i]}</button>)}</div>
   <svg viewBox="0 0 560 330" dir="ltr" aria-hidden="true" className="tour-map">
    <defs>
     <pattern id="blocks" width="102" height="76" patternUnits="userSpaceOnUse" patternTransform="rotate(-26)">
      <path d="M0 0H102V76H0ZM21 0V76M62 0V76M0 25H62M21 57H102M80 0V57M62 38H102" fill="none" stroke="#28465b" strokeWidth="2"/>
     </pattern>
    </defs>
    <rect width="560" height="330" fill="url(#blocks)"/>
    <path d="M-20 247L107 190 190 106 174 60 246 -10" fill="none" stroke="#395f71" strokeWidth="13"/>
    <g fill="none" stroke="#446075" strokeWidth="4">
     <path d="M-8 131L204 248 351 226 567 308M46 330L109 216 284 100 490 -20M0 51L92 78 257 288 307 335M95 0L376 138 491 330M256 0L274 84 555 183M425 0L384 184 270 331"/>
     <path d="M109 216L140 140 270 84 383 130 404 197 287 289 204 288Z"/>
    </g>
    <path d="M120 226L174 210 214 164 280 164 322 125 379 125 438 70" fill="none" stroke="#0c2032" strokeWidth="12"/>
    <path className="tour-road" key={step} d="M120 226L174 210 214 164 280 164 322 125 379 125 438 70" fill="none" stroke="#f4c778" strokeWidth="6" strokeLinejoin="round"/>
    <g fill="#fffaf0" fontSize="18" fontWeight="600">
     <text x="52" y="266">Bruxelles</text><text x="333" y="44">Zaventem</text>
     <circle cx="120" cy="226" r="8"/><circle cx="438" cy="70" r="8"/>
    </g>
    <g transform={['translate(120 226)','translate(280 164)','translate(438 70)'][step]}>
     <circle r="34" fill="#f3c874" opacity=".22"/><circle r="23" fill="#ffda90"/>
     <path d="M-12 9L11 -12 6 15 0 5Z" fill="#112639"/>
    </g>
   </svg>
   <div id="tour-detail" aria-live="polite">
    <div><small>{c[7+step]}</small><strong dir="ltr">{['07:30','BRU · 08:15','€ 42,00'][step]}</strong></div>
    <div><small>{c[[13,10,11][step]]}</small><strong><bdi>{['85 302 km','14,8 km',c[12]][step]}</bdi></strong></div>
   </div>
   <small>{t.demo}</small>
  </div>
 </section>;
}
