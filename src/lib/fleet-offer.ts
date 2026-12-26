export type FleetPlan={id:number;activation:number;monthly:number;driver:number;vehicle:number;discount:number;until:string|null};
export const initialPlan:FleetPlan={id:1,activation:20000,monthly:2500,driver:1000,vehicle:1500,discount:0,until:null};
export function prices(p:FleetPlan){
 const activation=p.activation-p.discount;
 return {...p,activation,first:activation+p.monthly,year:activation+12*p.monthly};
}
export function fleetCopy(lang:'ar'|'fr'|'nl',p:FleetPlan){
 const money=(c:number)=>new Intl.NumberFormat(lang==='ar'?'en-BE':lang+'-BE',{minimumFractionDigits:c%100?2:0,maximumFractionDigits:2}).format(c/100)+' €';
 const q=prices(p),a=money(q.activation),m=money(p.monthly),d=money(p.driver),v=money(p.vehicle),year=money(q.year),first=money(q.first);
 return {
 ar:{m,base:'سائق واحد وسيارة واحدة',tax:'كل الأسعار قبل ضريبة القيمة المضافة (21٪)',setup:'تفعيل لمرة واحدة لتقديم المستندات المطلوبة للبلديات',extra:'لكل سائق إضافي شهرياً',car:'لكل سيارة إضافية شهرياً',a,d,v,
 term:'عقد لمدة سنة يتجدّد تلقائياً كل سنة ما لم يصلنا طلب خطي بعدم التجديد قبل انتهاء العقد بثلاثة أشهر على الأقل.',
 total:'مع سائق واحد وسيارة واحدة، الفاتورة الأولى '+first+' وإجمالي السنة الأولى '+year+' قبل الضريبة.',
 promo:'خصم على التفعيل بقيمة '+money(p.discount)+' حتى '+p.until,
 referral:'ادعُ صديقاً واحصل على شهر مجاني',how:'شارك رمز الإحالة من قسم العقود. عندما يسدّد صديقك رسوم التفعيل والشهر الأول، نخصم اشتراكك الأساسي لشهر واحد. تبقى رسوم الإضافات مستحقة.',code:'رمز الإحالة (اختياري)',
 updates:'خدمات إضافية وتحديثات قادمة',now:'متاح الآن',calc:'حاسبة مستحقات السائق',soon:'قريباً',fines:'إدارة المخالفات المرورية وتقديم معلومات السائق للجهات المختصة',more:'وسنكشف عن المزيد من الخدمات في وقتها.',end:'JOUW DRIVER ليست منصة لإدارة الرحلات فقط، بل صُمّمت لتكون مساعدك في إدارة أسطولك.'},
 fr:{m,base:'Un chauffeur et un véhicule inclus',tax:'Tous les prix sont hors TVA (21 %)',setup:'Activation unique pour le dépôt des documents requis auprès des communes',extra:'Par chauffeur supplémentaire et par mois',car:'Par véhicule supplémentaire et par mois',a,d,v,
 term:'Contrat d’un an renouvelé automatiquement chaque année, sauf notification écrite de non-renouvellement reçue au moins trois mois avant l’échéance.',
 total:'Pour un chauffeur et un véhicule, première facture de '+first+' et première année à '+year+' hors TVA.',
 promo:'Remise de '+money(p.discount)+' sur l’activation jusqu’au '+p.until,
 referral:'Parrainez un ami et profitez d’un mois offert',how:'Partagez le code disponible dans vos contrats. Une fois l’activation et le premier mois réglés par votre filleul, un mois d’abonnement de base vous est offert. Les suppléments restent dus.',code:'Code de parrainage (facultatif)',
 updates:'Services et prochaines mises à jour',now:'Disponible',calc:'Calculer le solde du chauffeur',soon:'À venir',fines:'Gestion des infractions routières et transmission des coordonnées du chauffeur aux autorités compétentes',more:'Nous présenterons les autres nouveautés au fil de leur lancement.',end:'JOUW DRIVER va au-delà du suivi des courses et vous accompagne dans la gestion de votre flotte.'},
 nl:{m,base:'Eén chauffeur en één voertuig inbegrepen',tax:'Alle prijzen zijn exclusief btw (21%)',setup:'Eenmalige activering voor het indienen van de vereiste documenten bij de gemeente',extra:'Per extra chauffeur per maand',car:'Per extra voertuig per maand',a,d,v,
 term:'Jaarcontract met automatische jaarlijkse verlenging, tenzij we uiterlijk drie maanden voor de einddatum schriftelijk bericht ontvangen dat u niet wilt verlengen.',
 total:'Voor één chauffeur en één voertuig bedraagt de eerste factuur '+first+' en het eerste jaar '+year+' exclusief btw.',
 promo:'Korting van '+money(p.discount)+' op de activering tot en met '+p.until,
 referral:'Nodig een vriend uit en krijg een maand gratis',how:'Deel de code uit uw contracten. Zodra uw vriend de activering en de eerste maand heeft betaald, krijgt u één maand basisabonnement gratis. Extra’s blijven betalend.',code:'Verwijzingscode (optioneel)',
 updates:'Extra diensten en komende updates',now:'Nu beschikbaar',calc:'Bereken het chauffeursaldo',soon:'Binnenkort',fines:'Verkeersovertredingen beheren en chauffeursgegevens aan de bevoegde instanties doorgeven',more:'We stellen de overige functies voor zodra ze beschikbaar zijn.',end:'JOUW DRIVER houdt uw ritten bij en helpt u ook uw wagenpark te beheren.'}
 }[lang];
}
