"use client";
import {legalSlugs, legalTitles} from '@/lib/public-legal';
import { resourceHref } from '@/lib/marketing-resources';
import "./cinematic/cinematic.css";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Car,
  Gauge,
  Building2,
  Check,
  Globe2,
  Download,
  Smartphone,
} from "lucide-react";
import { useLanguage, type AppLanguage } from "@/contexts/LanguageContext";
import CompanyRegistrationDialog, { type SocialRegistration } from "@/components/registration/CompanyRegistrationDialog";
import CookiePreferencesButton from "@/components/gdpr/CookiePreferencesButton";
import { portalHref, registrationHandoff } from "@/lib/portal-origin";
import {fleetCopy} from '@/lib/fleet-offer';
import {useFleetPlan} from './useFleetPlan';
import MarketingExplore from "./MarketingExplore";
import Cinema from "./cinematic/Cinema";
import { cinematicCopy } from "./cinematic/copy";
const configuredPortal = process.env.NEXT_PUBLIC_PORTAL_ORIGIN;
const androidDownload = "https://github.com/infojouwdriver-commits/jd/releases/download/android-direct/jouw-driver.apk";

const iosDownload = "https://apps.apple.com/be/app/jouw-driver/id6827506924";

const downloadCopy = {
  ar: {title: "تطبيق السائق", android: "تحميل Android", apk: "ملف APK مباشر", ios: "تحميل للآيفون"},
  fr: {title: "Application chauffeur", android: "Télécharger pour Android", apk: "APK en téléchargement direct", ios: "Télécharger pour iPhone"},
  nl: {title: "Chauffeursapp", android: "Download voor Android", apk: "Directe APK-download", ios: "Download voor iPhone"},
} satisfies Record<AppLanguage, {title: string; android: string; apk: string; ios: string}>;

export default function PlatformLanding({
  startRegistration = false,
  locale,
  socialRegistration,
}: { startRegistration?: boolean; locale?: AppLanguage; socialRegistration?: SocialRegistration } = {}) {
  const context = useLanguage();
  const setLanguageRef = useRef(context.setLanguage);
  setLanguageRef.current = context.setLanguage;
  const language = locale || context.language;
  const t = cinematicCopy[language];
  const plan=useFleetPlan(), fleet=fleetCopy(language,plan);
  const [drivers,setDrivers]=useState('1'),[cars,setCars]=useState('1');
  const estimate=plan.monthly+Math.max(0,Number(drivers)-1)*plan.driver+Math.max(0,Number(cars)-1)*plan.vehicle;
  const [fleetTitle,driverTitle,carTitle,netTitle,grossTitle]={
    ar:['احسب تكلفة أسطولك شهريًا','السائقون','السيارات','قبل الضريبة','مع الضريبة'],
    nl:['Uw maandbedrag','Chauffeurs','Voertuigen','Excl. btw','Incl. btw'],
    fr:['Votre budget mensuel','Chauffeurs','Véhicules','Hors TVA','TVA comprise']
  }[language];
  const formatPrice=(cents:number)=>new Intl.NumberFormat(language==='ar'?'en-BE':language+'-BE',{style:'currency',currency:'EUR'}).format(cents/100);
  const downloads = downloadCopy[language];
  const rtl = language === "ar";
  const [registration, setRegistration] = useState(startRegistration);
  useEffect(()=>{
    function handleInvite(){
      const hash=location.hash;
      if(!/^#invite-[a-f0-9]{12}$/i.test(hash))return;
      const destination=registrationHandoff(location.origin,language,configuredPortal);
      if(destination){location.replace(destination+hash);return;}
      setRegistration(true);
    }
    handleInvite();
    window.addEventListener('hashchange',handleInvite);
    return ()=>window.removeEventListener('hashchange',handleInvite);
  },[language]);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!startRegistration) return;
    const l = new URLSearchParams(location.search).get("lang");
    if (l === "ar" || l === "fr" || l === "nl") setLanguageRef.current(l);
  }, [startRegistration]); // Existing registration handoff owns its URL preference.
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("jd-in");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    root.current
      ?.querySelectorAll("[data-reveal]")
      .forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);
  function openRegistration(e: React.MouseEvent<HTMLButtonElement>) {
    const destination = registrationHandoff(
      location.origin,
      language,
      configuredPortal,
    );
    if (destination) {
      location.assign(destination);
      return;
    }
    if (context.language !== language) context.setLanguage(language);
    trigger.current = e.currentTarget;
    setRegistration(true);
  }
  function closeRegistration() {
    setRegistration(false);
    requestAnimationFrame(() => trigger.current?.focus());
  }
  return (
    <div className="jd" ref={root} dir={rtl ? "rtl" : "ltr"} lang={language}>
      <a className="jd-skip-focus" href="#platform">
        {t.skip}
      </a>
      <header className="jd-header">
        <Link
          className="jd-brand"
          href={locale ? `/${locale}` : "/"}
          aria-label="JOUW DRIVER"
        >
          <Car size={25} />
          <span>
            JOUW <b>DRIVER</b>
          </span>
        </Link>
        <nav className="jd-links" aria-label={t.experience}>
          <a href="#experience">{t.experience}</a>
          <a href="#platform">{t.drivers}</a>
          <Link href={resourceHref(language, 'driver-calculator')}>{{ fr: 'Calculateur', nl: 'Calculator', ar: 'الحاسبة' }[language]}</Link>
          <Link href={resourceHref(language, 'faq')}>{t.faq}</Link>
        </nav>
        <nav className="jd-languages" aria-label={t.language}>
          {(["fr", "nl", "ar"] as const).map((l) => (
            <Link
              key={l}
              href={`/${l}`}
              hrefLang={l}
              lang={l}
              aria-current={language === l ? "page" : undefined}
            >
              {l.toUpperCase()}
            </Link>
          ))}
        </nav>
        <button
          className="jd-header-register"
          onClick={openRegistration}
          aria-label={t.register}
        >
          <span>{t.register}</span>
          <ArrowUpRight size={18} />
        </button>
        <a className="jd-login" aria-label={t.login} href={portalHref("/login", configuredPortal)}>
          {t.login}
          <ArrowUpRight size={15} />
        </a>
      </header>
      <main>
        <Cinema key={language} t={t} locale={language} onRegister={openRegistration} />
        <section className="jd-platform jd-section" id="platform" data-reveal>
          <div className="jd-section-intro">
            <p className="jd-eyebrow">JOUW DRIVER / {t.drivers}</p>
            <h2>{t.driverTitle}</h2>
            <p>{t.driverText}</p>
          </div>
          <div className="jd-app-downloads" id="driver-app-downloads" aria-labelledby="driver-app-downloads-title">
            <h3 id="driver-app-downloads-title">{downloads.title}</h3>
            <div className="jd-app-download-options">
              <a className="jd-app-download" href={androidDownload} rel="noreferrer">
                <Image src="/cinematic/android-head.svg" alt="" width={40} height={30} unoptimized />
                <span><strong>{downloads.android}</strong><small>{downloads.apk}</small></span>
                <Download aria-hidden="true" size={18} />
              </a>
              <a className="jd-app-download" href={iosDownload} rel="noreferrer">
                <Smartphone aria-hidden="true" size={31} />
                <span><strong>App Store</strong><small>{downloads.ios}</small></span>
                <Download aria-hidden="true" size={18} />
              </a>
            </div>
            <small className="jd-app-credit" lang="en">
              The Android robot is reproduced from work created and shared by Google and used under the{" "}
              <a href="https://creativecommons.org/licenses/by/3.0/" rel="noreferrer">Creative Commons 3.0 Attribution License</a>.
            </small>
          </div>
          <div className="jd-platform-grid">
            <div className="jd-instrument" aria-hidden="true">
              <Gauge size={40} />
              <span>JOUW DRIVER</span>
              <div className="jd-dial">
                <i />
                <strong>
                  128 640<small>km</small>
                </strong>
              </div>
              <p>{t.demo}</p>
              <b>{t.active}</b>
            </div>
            <div className="jd-feature-list">
              {t.driverItems.map((s, i) => (
                <div key={s}>
                  <span>0{i + 1}</span>
                  <h3>{s}</h3>
                  <Check size={18} />
                </div>
              ))}
              <a
                className="jd-text-link"
                href={portalHref("/driver-login", configuredPortal)}
              >
                {t.driverLogin}
                <ArrowUpRight size={20} />
              </a>
            </div>
          </div>
        </section>
        <section className="jd-section jd-company" id="companies" data-reveal>
          <div className="jd-section-intro">
            <p className="jd-eyebrow">
              <Building2 size={18} /> {t.companies}
            </p>
            <h2>{t.companyTitle}</h2>
            <p>{t.companyText}</p>
          </div>
          <div className="jd-company-network">
            <span className="jd-network-brand">JOUW DRIVER</span>
            <div className="jd-network-lines" aria-hidden="true" />
            {t.companyItems.map((item, i) => (
              <article key={item}>
                <span className="jd-node" aria-hidden="true" />
                <small>0{i + 1}</small>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
          <a
            className="jd-text-link"
            href={portalHref("/login?portal=company", configuredPortal)}
          >
            {t.companyLogin}
            <ArrowUpRight size={20} />
          </a>
        </section>
        <section className="jd-section jd-belgium" id="belgium" data-reveal>
          <div className="jd-section-intro">
            <p className="jd-eyebrow">
              <Globe2 size={18} /> BE / AR · FR · NL
            </p>
            <h2>{t.belgium}</h2>
            <p>{t.belgiumText}</p>
          </div>
          <div className="jd-connection-list">
            {t.connections.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          className="jd-section jd-pricing"
          id="subscription"
          data-reveal
        >
          <div>
            <p className="jd-eyebrow">{t.subscription}</p>
            <h2>{t.priceTitle}</h2>
            <p>{fleet.base}</p>
            <dl className="mt-6 divide-y divide-white/20">
              {[[fleet.setup,fleet.a],[fleet.extra,fleet.d],[fleet.car,fleet.v]].map(([label,amount])=>
                <div key={label} className="flex items-center justify-between gap-5 py-4">
                  <dt>{label}</dt><dd className="whitespace-nowrap font-semibold text-amber-200" dir="ltr">{amount}</dd>
                </div>)}
            </dl>
            <fieldset className="jd-estimate">
              <legend>{fleetTitle}</legend>
              <div>{([ [driverTitle,drivers,setDrivers],[carTitle,cars,setCars] ] as const).map(([label,amount,update])=>
                <label key={label}>{label}<input type="number" inputMode="numeric" min={1} max={9999} value={amount} dir="ltr"
                 onChange={event=>{const n=event.target.value;if(/^(?:[1-9]\d{0,3})?$/.test(n))update(n)}}
                 onBlur={()=>{if(!amount)update('1')}}/></label>)}</div>
              <output aria-live="polite">
               <span>{netTitle}<bdi dir="ltr">{cars&&drivers?formatPrice(estimate):'—'}</bdi></span>
               <span>{grossTitle}<bdi dir="ltr">{cars&&drivers?formatPrice(Math.round(estimate*121/100)):'—'}</bdi></span>
              </output>
            </fieldset>
            {plan.discount>0&&<p className="text-amber-200">{fleet.promo}</p>}
          </div>
          <div className="jd-price">
            <p>
              <strong dir="ltr">{fleet.m}</strong>
              <span>{t.month}</span>
            </p>
            <span>{fleet.tax}</span>
            <h3>{fleet.total}</h3>
            <p>{fleet.term}</p>
            <small>{t.priceNote}</small>
            <button className="jd-button" onClick={openRegistration}>
              {t.register}
              <ArrowUpRight size={20} />
            </button>
          </div>
        </section>
        <section className="jd-section jd-pricing" id="services">
          <div>
            <p className="jd-eyebrow">{fleet.now}</p>
            <h2>{fleet.referral}</h2><p>{fleet.how}</p>
          </div>
          <div className="space-y-5">
            <h3 className="text-2xl font-semibold">{fleet.updates}</h3>
            <Link className="jd-button jd-outline" href={resourceHref(language,'driver-calculator')}>{fleet.calc}<ArrowUpRight size={18}/></Link>
            <p className="jd-eyebrow">{fleet.soon}</p><p>{fleet.fines}</p><p>{fleet.more}</p>
          </div>
        </section>
        <div className="jd-explore">
          <MarketingExplore locale={language} />
        </div>
        <section className="jd-section jd-faq" id="faq" data-reveal>
          <p className="jd-eyebrow">JOUW DRIVER</p>
          <h2>{t.faq}</h2>
          <div>
            {t.questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="jd-section jd-final" id="contact" data-reveal>
          <span className="jd-final-line" aria-hidden="true" />
          <p className="jd-eyebrow">JOUW DRIVER</p>
          <h2>{t.finalTitle}</h2>
          <p>{fleet.end}</p>
          <div className="jd-actions">
            <button className="jd-button" onClick={openRegistration}>
              {t.register}
              <ArrowUpRight size={20} />
            </button>
            <a
              className="jd-button jd-outline"
              href={portalHref("/login", configuredPortal)}
            >
              {t.login}
              <ArrowUpRight size={20} />
            </a>
          </div>
        </section>
      </main>
      <footer className="jd-footer">
        <div>
          <span className="jd-brand">
            JOUW <b>DRIVER</b>
          </span>
          <p>{t.footer}</p>
        </div>
        <div>
          {legalSlugs.map((slug, index) => {
            const legalLocale = language === "ar" || language === "nl" ? language : "fr";
            return <Link key={slug} href={`/${legalLocale}/legal/${slug}`}>{legalTitles[legalLocale][index]}</Link>;
          })}
          <CookiePreferencesButton />
        </div>
        <small dir="ltr">© {new Date().getFullYear()} JOUW DRIVER BV · BE0799499833 · Oude Heerweg 2, 9160 Lokeren · <a href="mailto:jouw2023@gmail.com">jouw2023@gmail.com</a> · <a href="tel:+32465555596">+32 465 55 55 96</a></small>
      </footer>
      {registration && (
        <CompanyRegistrationDialog
          open={registration}
          onClose={closeRegistration}
          social={socialRegistration}
        />
      )}
    </div>
  );
}
