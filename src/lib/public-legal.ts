export const legalSlugs = ['terms', 'privacy', 'cookies', 'distance-sales'] as const;
export type LegalSlug = typeof legalSlugs[number];
export const legalLocales = ['fr', 'nl', 'ar'] as const;
export type LegalLocale = typeof legalLocales[number];

export const legalTitles = {
 fr: ['Conditions d’utilisation', 'Politique de confidentialité', 'Politique relative aux cookies', 'Informations précontractuelles et vente à distance'],
 nl: ['Gebruiksvoorwaarden', 'Privacybeleid', 'Cookiebeleid', 'Precontractuele informatie en verkoop op afstand'],
 ar: ['شروط الخدمة', 'سياسة الخصوصية', 'سياسة ملفات تعريف الارتباط', 'معلومات ما قبل التعاقد والبيع عن بُعد'],
} as const;

export const legalSections: Record<LegalLocale, Record<LegalSlug, [string, string][]>> = {
 fr: {
  terms: [
   ["Parrainage et facturation", "Le code est facultatif. Une entreprise nouvelle et distincte peut indiquer un seul parrain actif avant l’envoi de la demande. Après paiement de l’activation et du premier mois, le parrain bénéficie d’un mois de base, au plus un par facture à partir de son deuxième mois. Les véhicules et chauffeurs supplémentaires restent dus. Aucune auto-invitation."],
   ['La plateforme', 'JOUW DRIVER propose aux professionnels du taxi des outils de gestion des chauffeurs, véhicules, courses, services et factures. Les fonctionnalités disponibles dépendent du compte et des intégrations configurées.'],
   ['Comptes et usage', 'Gardez vos identifiants personnels et signalez tout accès suspect. L’exploitant vérifie ses données, ses autorisations et le résultat des déclarations. La disponibilité d’un outil de préparation ne prouve pas la réception d’une déclaration officielle.'],
   ['Estimations et assistance', 'Les itinéraires, durées et données de circulation sont indicatifs. Utilisez la page Contact pour signaler une anomalie ou demander de l’aide. Les modalités commerciales de l’abonnement figurent dans la fiche précontractuelle et dans l’offre soumise à signature.'],
  ],
  privacy: [
   ["Parrainage et facturation", "JOUW DRIVER BV utilise le code facultatif, les identifiants des entreprises, les règlements et le mois crédité pour appliquer l’offre et éviter les doublons. Le parrain partage lui-même le lien. Son tableau affiche le nombre de mois utilisés, sans le nom ni les factures du filleul. Nous conservons les justificatifs avec la facturation pendant les durées applicables. Pour une rectification, contactez-nous ci-dessous."],
   ['Flotte et analyse', 'Le partage de position avec la flotte est limité au service actif hors pauses. Le relevé du trajet est distinct. Pour les règlements, préférez la saisie manuelle. Si une analyse externe est autorisée, seul le texte choisi après accord est envoyé à OpenAI. Retirez les données identifiantes. Les résultats nécessitent une vérification humaine.'],
   ['Compte et activité', 'Nous utilisons les coordonnées du compte, les données professionnelles, les courses et la facturation pour fournir le service ou, lorsque votre société est cliente, pour notre intérêt légitime à gérer les accès et les opérations demandées. Les contrôles de sécurité protègent la plateforme. Les données exigées par la loi sont traitées pour respecter ces obligations. Les informations peuvent aussi provenir de votre exploitant. Sans les données nécessaires au compte ou à la course, la fonction correspondante ne peut pas être fournie.'],
   ['Localisation et destinataires', 'Les fonctions de trajet utilisent la localisation avec l’autorisation de l’appareil. Les outils concernés transmettent des requêtes à Mapbox, Photon/OpenStreetMap, Nominatim ou BigDataCloud. Les services configurés peuvent transmettre des déclarations à Chiron, envoyer des e-mails via notre prestataire et ouvrir le paiement chez Stripe. L’exploitant et les équipes habilitées accèdent aux données selon leur rôle. L’hébergement utilise OVHcloud.'],
   ['Signalements routiers', 'Lorsque vous signalez un danger ou répondez à un signalement, le service utilise votre position et votre identifiant pour localiser le signalement, gérer les confirmations et limiter les abus. Les chauffeurs proches voient le type, le point et la durée du signalement. Votre identité ne leur est pas communiquée. Les signalements expirent après 30 à 90 minutes et les enregistrements expirés sont purgés par lots lors du traitement de nouveaux signalements.'],
   ['Documents et conservation', 'La preuve de signature peut comprendre l’identité déclarée, l’e-mail, l’horodatage, l’adresse IP et l’empreinte du document. Les données sont conservées pendant l’utilisation du compte, puis selon les obligations applicables, la finalité et les délais nécessaires à la défense de droits. Contactez-nous pour connaître les garanties applicables à un éventuel transfert hors EEE.'],
   ['Vos droits', 'Demandez l’accès, la rectification, l’effacement, la limitation, l’opposition ou la portabilité selon les conditions du RGPD. Vous pouvez retirer un consentement à tout moment et introduire une plainte auprès de l’Autorité de protection des données belge. Le centre de confidentialité permet aussi d’obtenir votre relevé et de déposer une demande.'],
  ],
  cookies: [
   ['gdpr_cookie_consent', 'JOUW DRIVER conserve le choix des catégories dans le cookie gdpr_cookie_consent et le stockage local pendant 180 jours. Vous pouvez le modifier dans les préférences du pied de page.'],
   ['Session et préférences', 'La session authentifiée et ses mécanismes de sécurité nécessitent des cookies. Le choix de confidentialité est conservé dans le stockage du navigateur et, lorsque disponible, dans le cookie gdpr_cookie_consent pendant 180 jours. Le stockage local peut également conserver la langue et les réglages demandés.'],
   ['Votre choix', 'Les catégories facultatives sont désactivées par défaut. Vous pouvez revoir vos choix ou retirer votre consentement depuis les préférences de cette page.'],
  ],
  'distance-sales': [
   ['Offre professionnelle', 'L’abonnement logiciel s’adresse aux exploitants professionnels. Il donne accès aux outils décrits dans l’offre et aux fonctions disponibles pour le compte concerné. Consultez les éléments de votre commande puis signez l’offre pour conclure le contrat.'],
   ['Prix et durée', 'Les tarifs hors TVA présentés lors de l’inscription couvrent un chauffeur et un véhicule. L’activation pour le dossier communal est facturée une seule fois. Tout chauffeur ou véhicule supplémentaire est facturé mensuellement. Le contrat est renouvelé chaque année sauf avis écrit reçu au moins trois mois avant son échéance. Le contrat signé fixe les montants applicables.'],
   ['Demandes et rétractation', 'Contactez-nous pour une question de facturation, d’exécution ou de réclamation. Si vous contractez en qualité de consommateur et que le régime légal de vente à distance s’applique, le droit de rétractation légal est en principe de 14 jours après la conclusion d’un contrat de services. Adressez votre décision sans ambiguïté au contact indiqué ci-dessous. Les exceptions et règles de commencement anticipé dépendent du contrat et de la loi.'],
  ],
 },
 nl: {
  terms: [
   ["Uitnodigingen en facturatie", "Een nieuw, afzonderlijk bedrijf kan vóór indiening één optionele code van een actieve klant opgeven. Na betaling van de activering en de eerste maand krijgt de aanbrenger een gratis basismaand, maximaal één per factuur vanaf de tweede maand. Extra voertuigen en chauffeurs blijven betalend. U kunt uzelf niet uitnodigen."],
   ['Het platform', 'JOUW DRIVER biedt taxiprofessionals software voor chauffeurs, voertuigen, ritten, diensten en facturen. Beschikbare functies hangen af van het account en de ingestelde koppelingen.'],
   ['Toegang en gebruik', 'Houd uw inloggegevens persoonlijk en meld verdachte toegang. De exploitant controleert gegevens, vergunningen en de uitkomst van aangiften. De mogelijkheid een aangifte voor te bereiden bewijst geen ontvangst door de overheid.'],
   ['Ramingen en ondersteuning', 'Routes, reistijden en verkeersgegevens zijn indicatief. Meld fouten of vraag hulp via Contact. De commerciële bepalingen staan in de precontractuele informatie en het aanbod dat u ondertekent.'],
  ],
  privacy: [
   ["Uitnodigingen en facturatie", "JOUW DRIVER BV gebruikt de optionele code, bedrijfsidentificaties, betalingen en de verrekende maand om de afspraak uit te voeren en dubbele kortingen te voorkomen. U deelt de link zelf. De aanbrenger ziet het aantal gebruikte maanden, geen namen of facturen van andere bedrijven. Bewijs volgt de toepasselijke bewaartermijn voor facturatie. Vraag correcties via de contactgegevens hieronder."],
   ['Vloot en analyse', 'De locatie wordt alleen tijdens een actieve dienst buiten pauzes gedeeld met de vloot. Ritmeting staat daar los van. Handmatige invoer is beschikbaar. Als externe analyse is toegestaan, ontvangt OpenAI na toestemming alleen de gekozen tekst. Verwijder identificerende gegevens. Controleer het resultaat zelf.'],
   ['Account en activiteit', 'Wij verwerken contactgegevens, beroepsgegevens, ritten en facturatie om de dienst te leveren of, wanneer uw onderneming klant is, vanuit ons gerechtvaardigd belang om toegang en aangevraagde activiteiten te beheren. Beveiliging beschermt het platform. Wettelijk vereiste gegevens worden voor die verplichtingen verwerkt. Gegevens kunnen ook van uw exploitant komen. Zonder verplichte account- of ritgegevens werkt de betrokken functie niet.'],
   ['Locatie en ontvangers', 'Ritfuncties gebruiken locatie met toestemming op het toestel. Kaartfuncties kunnen gegevens doorgeven aan Mapbox, Photon/OpenStreetMap, Nominatim of BigDataCloud. Ingestelde diensten kunnen ritten melden aan Chiron, e-mail via onze leverancier sturen of betalen via Stripe aanbieden. Exploitanten en bevoegde medewerkers hebben toegang volgens hun rol. OVHcloud verzorgt hosting.'],
   ['Wegmeldingen', 'Wanneer u een gevaar meldt of op een melding reageert, gebruikt de dienst uw locatie en account-ID om de melding te plaatsen, bevestigingen te beheren en misbruik te beperken. Chauffeurs in de buurt zien het type, de locatie en de looptijd van de melding. Uw identiteit wordt hun niet getoond. Meldingen verlopen na 30 tot 90 minuten. Verlopen records worden in batches verwijderd bij verwerking van nieuwe meldingen.'],
   ['Documenten en bewaring', 'Bewijs van ondertekening kan de opgegeven identiteit, e-mail, tijd, IP-adres en de vingerafdruk van het document omvatten. Wij bewaren gegevens tijdens het gebruik van het account en daarna volgens wettelijke termijnen, het doel en de noodzakelijke verdediging van rechten. Vraag ons naar de waarborgen voor eventuele doorgifte buiten de EER.'],
   ['Uw rechten', 'U kunt inzage, correctie, wissing, beperking, bezwaar en overdraagbaarheid vragen volgens de AVG. U kunt toestemming intrekken en een klacht indienen bij de Belgische Gegevensbeschermingsautoriteit. In het privacycentrum kunt u uw overzicht downloaden en een verzoek indienen.'],
  ],
  cookies: [
   ['gdpr_cookie_consent', 'JOUW DRIVER bewaart de categoriekeuze in de cookie gdpr_cookie_consent en lokale opslag gedurende 180 dagen. U kunt ze via de voorkeuren onderaan wijzigen.'],
   ['Sessie en voorkeuren', 'Aanmelden en sessiebeveiliging gebruiken noodzakelijke cookies. Uw privacykeuze wordt opgeslagen in de browser en, wanneer beschikbaar, 180 dagen in de cookie gdpr_cookie_consent. Lokale opslag kan ook de taal en gevraagde instellingen onthouden.'],
   ['Uw keuze', 'Optionele categorieën staan standaard uit. U kunt uw keuzes aanpassen of uw toestemming intrekken via de voorkeuren op deze pagina.'],
  ],
  'distance-sales': [
   ['Zakelijk aanbod', 'Het softwareabonnement is bestemd voor professionele exploitanten. Het geeft toegang tot de aangeboden hulpmiddelen en de functies die voor het account beschikbaar zijn. Controleer uw bestelling en onderteken het aanbod om de overeenkomst te sluiten.'],
   ['Prijs en looptijd', 'De tarieven bij inschrijving zijn exclusief btw en omvatten één chauffeur en één voertuig. De activering voor het gemeentedossier wordt eenmaal aangerekend. Extra chauffeurs en voertuigen worden maandelijks aangerekend. Het jaarcontract wordt jaarlijks verlengd tenzij wij minstens drie maanden voor de einddatum een schriftelijke opzegging ontvangen. Het ondertekende contract bepaalt de prijzen.'],
   ['Vragen en herroeping', 'Neem contact op bij vragen over facturatie, uitvoering of klachten. Sluit u als consument een dienstenovereenkomst waarop de wettelijke regels voor verkoop op afstand van toepassing zijn, dan geldt in beginsel een herroepingstermijn van 14 dagen na sluiting. Meld uw besluit ondubbelzinnig via onderstaande contactgegevens. Uitzonderingen en vervroegde uitvoering volgen de overeenkomst en de wet.'],
  ],
 },
 ar: {
  terms: [
   ["الإحالات والفوترة", "الرمز اختياري. يمكن لشركة جديدة مستقلة تسجيل رمز واحد لعميل نشط قبل إرسال الطلب. بعد سداد التفعيل وأول اشتراك، يحصل الداعي على شهر أساسي مجاني واحد عن كل شركة، بحد أقصى شهر واحد لكل فاتورة بدءًا من شهره الثاني. تبقى رسوم السائقين والمركبات الإضافية مستحقة. لا تُقبل الإحالة الذاتية."],
   ['المنصة', 'يوفّر JOUW DRIVER أدوات لمشغّلي سيارات الأجرة لإدارة السائقين والمركبات والرحلات والورديات والفواتير. تختلف الميزات المتاحة حسب الحساب والتكاملات المفعّلة.'],
   ['الحساب والاستخدام', 'حافظ على خصوصية بيانات الدخول وأبلغ عن أي دخول مشبوه. يتحقق المشغّل من البيانات والتراخيص ونتيجة إرسال التصاريح. إمكانية إعداد تصريح لا تثبت استلامه لدى الجهة الرسمية.'],
   ['التقديرات والدعم', 'المسارات والأوقات وحالة المرور تقديرية. استخدم صفحة التواصل للإبلاغ عن مشكلة أو طلب المساعدة. تفاصيل الاشتراك التجارية موجودة في معلومات ما قبل التعاقد والعرض المقدّم للتوقيع.'],
  ],
  privacy: [
   ["الإحالات والفوترة", "تستخدم JOUW DRIVER BV الرمز الاختياري ومعرّفات الشركتين وسجل السداد وشهر الخصم لتنفيذ العرض ومنع تكرار المكافأة. يشارك الداعي الرابط بنفسه ويظهر له عدد الأشهر التي استفاد منها دون أسماء الشركات المدعوة أو فواتيرها. تُحفظ أدلة الخصم ضمن سجلات الفوترة للمدة المنطبقة عليها. لطلب التصحيح استخدم بيانات التواصل أدناه."],
   ['الأسطول والتحليل', 'تقتصر مشاركة الموقع مع الأسطول على الوردية النشطة خارج الاستراحة. قياس الرحلة منفصل. يتوفر الإدخال اليدوي للتسوية. عند تفعيل التحليل الخارجي، يُرسل النص المختار بعد الموافقة إلى OpenAI. احذف بيانات التعريف وراجع النتائج بنفسك.'],
   ['الحساب والنشاط', 'نستخدم بيانات الحساب والعمل والرحلات والفواتير لتقديم الخدمة، أو وفق مصلحتنا المشروعة في إدارة الوصول والعمليات المطلوبة عندما تكون شركتك هي العميل. تستخدم المنصة ضوابط أمان لحماية الحسابات وتعالج البيانات المطلوبة قانونًا للوفاء بتلك الالتزامات. قد ترد بيانات من مشغّل الأسطول. غياب البيانات الضرورية يمنع توفير الوظيفة المرتبطة بها.'],
   ['الموقع والجهات المستلمة', 'تستخدم وظائف الرحلات موقع الجهاز بإذنه. قد ترسل وظائف الخرائط طلبات إلى Mapbox أو Photon/OpenStreetMap أو Nominatim أو BigDataCloud. حسب إعدادات الحساب، تُرسل التصاريح إلى Chiron والرسائل عبر مزوّد البريد، ويُفتح الدفع لدى Stripe. يصل المشغّل والموظفون المخوّلون للبيانات وفق صلاحياتهم. يستخدم النظام استضافة OVHcloud.'],
   ['بلاغات الطريق', 'عند إرسال بلاغ أو الرد عليه، تستخدم الخدمة موقعك ومعرّف حسابك لتحديد مكان البلاغ وإدارة التأكيدات والحد من الإساءة. يرى السائقون القريبون نوع البلاغ ومكانه ومدته من دون إظهار هويتك لهم. تنتهي البلاغات بعد 30 إلى 90 دقيقة، وتُزال السجلات المنتهية على دفعات عند معالجة بلاغات جديدة.'],
   ['المستندات والاحتفاظ', 'قد يتضمن إثبات التوقيع الاسم المصرّح به والبريد والتوقيت وعنوان IP وبصمة المستند. تُحفظ البيانات أثناء استخدام الحساب وبعده حسب الغرض والالتزامات القانونية والمدد اللازمة للدفاع عن الحقوق. تواصل معنا للاستفسار عن ضمانات أي نقل خارج المنطقة الاقتصادية الأوروبية.'],
   ['حقوقك', 'يمكنك طلب الوصول أو التصحيح أو المحو أو التقييد أو الاعتراض أو نقل البيانات حسب شروط اللائحة العامة لحماية البيانات. يمكنك سحب الموافقة وتقديم شكوى إلى سلطة حماية البيانات البلجيكية. يتيح مركز الخصوصية تنزيل كشف الحساب وتقديم طلب.'],
  ],
  cookies: [
   ['gdpr_cookie_consent', 'يحفظ JOUW DRIVER اختيار الفئات في ملف gdpr_cookie_consent والتخزين المحلي لمدة 180 يوماً. يمكن تعديل الاختيار من تفضيلات أسفل الصفحة.'],
   ['الجلسة والتفضيلات', 'يستخدم تسجيل الدخول وأمان الجلسة ملفات تعريف ارتباط ضرورية. يُحفظ اختيار الخصوصية في تخزين المتصفح، وعند توفره في ملف gdpr_cookie_consent لمدة 180 يومًا. قد يحفظ التخزين المحلي اللغة والإعدادات المطلوبة أيضًا.'],
   ['خياراتك', 'الفئات الاختيارية معطّلة افتراضيًا. يمكنك مراجعة اختياراتك أو سحب الموافقة من إعدادات ملفات تعريف الارتباط في هذه الصفحة.'],
  ],
  'distance-sales': [
   ['العرض المهني', 'اشتراك البرمجيات مخصّص لمشغّلي سيارات الأجرة المهنيين. يتيح استخدام الأدوات الواردة في العرض والوظائف المتاحة للحساب. راجع تفاصيل الطلب ووقّع العرض لإبرام العقد.'],
   ['السعر والمدة', 'تشمل الأسعار المعروضة قبل الضريبة عند التسجيل سائقاً وسيارة. تُفرض رسوم التفعيل لتقديم الوثائق للبلديات مرة واحدة وتُحسب الإضافات شهرياً. يتجدد العقد سنوياً ما لم نتلقّ طلباً خطياً بعدم التجديد قبل انتهائه بثلاثة أشهر على الأقل. تُعتمد أسعار العقد الموقّع.'],
   ['الاستفسارات والعدول', 'تواصل معنا بشأن الفوترة أو تنفيذ العقد أو الشكاوى. إذا تعاقدت كمستهلك وانطبقت قواعد البيع عن بُعد، فمهلة العدول عن عقد الخدمات تكون من حيث المبدأ 14 يومًا من إبرامه. أبلغنا بقرارك بوضوح باستخدام بيانات التواصل أدناه. تخضع الاستثناءات والبدء المبكر للعقد والقانون.'],
  ],
 },
};


export const legacyEnglishPrivacy: [string, string][] = [
 ["Referrals and billing", "JOUW DRIVER BV uses the optional code, company identifiers, payments and credited month to fulfil the offer and prevent duplicates. You share the link yourself. The referrer sees the number of months used, without names or invoices of invited companies. Supporting records follow the applicable billing retention period. Use the contact details below to request corrections."],
 ['Fleet location and analysis', 'Fleet sharing is limited to active shifts outside breaks. Trip measurement is separate. Manual entry remains available. When enabled, external analysis sends selected text to OpenAI only after consent. Remove identifiers and review the result.'],
 ['Accounts and activity', 'We use account and professional details, trips and billing data to provide the service, or our legitimate interest in administering access and requested operations when your company is the customer. We use security controls to protect accounts and process legally required data to meet those obligations. Details may come from your fleet operator. The relevant feature requires its account or trip information.'],
 ['Location and recipients', 'Trip features use device location with permission. Map features can send requests to Mapbox, Photon/OpenStreetMap, Nominatim or BigDataCloud. Configured services may send declarations to Chiron, deliver email or open a payment with Stripe. Fleet operators and authorized staff have role-based access. OVHcloud provides hosting.'],
 ['Road reports', 'When you submit or respond to a report, we use your location and account ID to place the report, process confirmations and prevent abuse. Nearby drivers see the report type, location and expiry time. Your identity is kept private from those drivers. Reports expire after 30 to 90 minutes. Expired records are purged in batches when new reports are processed.'],
 ['Documents and retention', 'Signature evidence may include the declared identity, email, timestamp, IP address and document fingerprint. We keep account data while it is in use and afterward according to the purpose, legal duties and the time needed to defend legal claims. Ask us about safeguards for any transfer outside the EEA.'],
 ['Your rights', 'You can request access, correction, erasure, restriction, objection or portability under the applicable GDPR conditions. You can withdraw consent and complain to the Belgian Data Protection Authority. The privacy centre provides your account report and a way to submit a request.'],
];
