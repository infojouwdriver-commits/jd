import type {Metadata} from 'next';
import {headers} from 'next/headers';
import {notFound} from 'next/navigation';
import {marketingOrigin as origin, isMarketingLocale} from '@/lib/marketing-content';
import {meterPath, meterLanguages, meterLocales, meterAlternates} from '@/lib/meter-path';
import {guide} from './copy';
import Estimator from './Estimator';

type Props = {params:Promise<{locale:string}>};
export const dynamicParams = false;
export const generateStaticParams = () => meterLocales.map(locale => ({locale}));
async function details({params}:Props) {
  const {locale} = await params;
  const lang = meterLocales.find(l => l === locale);
  if (!lang) notFound();
  return {lang, t:guide[lang], url:origin + meterPath(lang)};
}
export async function generateMetadata(props:Props):Promise<Metadata> {
  const {lang,t,url} = await details(props);
  const title = t.title + ' | JOUW DRIVER';
  return {
    title, description:t.intro,
    alternates:{canonical:url, languages:meterAlternates(origin)},
    openGraph:{title, description:t.intro, url, locale:lang, type:'article', siteName:'JOUW DRIVER',
      images:[origin + '/cinematic/poster.webp']},
    robots:{index:true,follow:true,'max-image-preview':'large'},
  };
}

export default async function MeterPage(props:Props) {
  const {lang,t,url} = await details(props);
  const nonce = (await headers()).get('x-nonce') || undefined;
  const local = isMarketingLocale(lang) ? lang : 'fr';
  const home = local === 'fr' ? '/' : '/' + local;
  const ios = 'https://apps.apple.com/be/app/jouw-driver/id6827506924';
  const android = 'https://github.com/infojouwdriver-commits/jd/releases/download/android-direct/jouw-driver.apk';
  const schema = {
    '@context':'https://schema.org','@type':'WebPage', url, inLanguage:lang,
    name:t.title,description:t.intro,
    about:{'@type':'SoftwareApplication','@id':origin + '/#software',name:'JOUW DRIVER',
      url:origin,applicationCategory:'BusinessApplication',operatingSystem:['iOS','Android','Web'],
      downloadUrl:[ios,android],description:t.intro},
    breadcrumb:{'@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:'JOUW DRIVER',item:origin+home},
      {'@type':'ListItem',position:2,name:t.title,item:url},
    ]},
  };
  return <main lang={lang} dir={lang==='ar'?'rtl':'ltr'} className="min-h-screen bg-[#071324] text-white">
    <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-10">
      <a href={home} className="font-bold tracking-widest text-amber-300">JOUW DRIVER</a>
      <nav className="mt-5 flex flex-wrap gap-x-5 border-b border-slate-700 pb-5 text-sm">
        {meterLocales.map(l => <a key={l} href={meterPath(l)} hrefLang={l} lang={l}
          aria-current={l===lang?'page':undefined} className="py-2 hover:underline aria-[current=page]:text-amber-300">{meterLanguages[l]}</a>)}
      </nav>
      <div className="grid items-start gap-10 py-12 lg:grid-cols-2">
        <article>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-6 text-xl leading-9 text-slate-200">{t.intro}</p>
          <h2 className="mt-8 text-xl font-semibold text-amber-300">{t.question}</h2>
          <p className="mt-2 leading-7 text-slate-300">{t.answer}</p>
          <div className="my-8 flex flex-wrap gap-3">
            <a className="rounded-full bg-amber-300 px-5 py-3 font-semibold text-slate-950" href={ios}>iPhone · App Store</a>
            <a className="rounded-full border border-slate-400 px-5 py-3" href={android}>Android · APK</a>
          </div>
          <h2 className="text-2xl font-semibold">{t.check}</h2>
          <p className="mt-3 leading-7 text-slate-300">{t.steps}</p>
        </article>
        <section className="rounded-3xl border border-slate-700 bg-slate-900 p-5 sm:p-8">
          <h2 className="text-2xl font-semibold">{t.estimate}</h2>
          <p className="my-5 leading-7 text-slate-300">{t.example}</p>
          <Estimator locale={lang} labels={[t.base+' (€)',t.distance,'€/km',t.time,'€/min']} />
          <div className="mt-8 flex flex-col gap-5 border-t border-slate-700 pt-6 underline underline-offset-4">
            <a href={'/'+local+'/solutions/resources/driver-calculator'}>{t.share}{local!==lang?' (FR)':''}</a>
            <a href={home+'#subscription'}>{t.pricing}{local!==lang?' (FR)':''}</a>
          </div>
        </section>
      </div>
    </div>
  </main>;
}
