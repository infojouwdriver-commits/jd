export const androidDownload = 'https://github.com/infojouwdriver-commits/jd/releases/download/android-direct/jouw-driver.apk';
export const iosDownload = 'https://apps.apple.com/be/app/jouw-driver/id6827506924';

const labels = {
  ar: ['تحميل للآيفون', 'ملف APK مباشر'],
  fr: ['Télécharger pour iPhone', 'Téléchargement APK direct'],
  nl: ['Download voor iPhone', 'Directe APK-download'],
  en: ['Download for iPhone', 'Direct APK download'],
  de: ['Für iPhone laden', 'APK direkt laden'],
  es: ['Descargar para iPhone', 'Descarga directa de APK'],
  it: ['Scarica per iPhone', 'Download APK diretto'],
  pt: ['Baixar para iPhone', 'Download direto do APK'],
  tr: ['iPhone için indir', 'Doğrudan APK indir'],
  ro: ['Descarcă pentru iPhone', 'Descărcare directă APK'],
};

export default function DownloadBadges({lang}: {lang: keyof typeof labels}) {
  const [iphone, apk] = labels[lang];
  const badge = 'inline-flex min-h-14 max-w-full items-center justify-center gap-3 rounded-xl border border-white/40 bg-black px-4 py-2 text-white hover:border-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300';
  return <>
    <a className={badge} href={iosDownload} rel="noreferrer" aria-label={iphone + ' · App Store'}>
      <svg data-store="app-store" aria-hidden="true" width="36" height="36" viewBox="0 0 40 40" className="shrink-0">
        <rect width="40" height="40" rx="9" fill="#087afb"/>
        <path d="M17 8l3 5m3-5L13 25M8 25h15m-12 4-1 2m12-14 8 14m-3-6h5" stroke="white" fill="none" strokeWidth="3.6" strokeLinecap="round"/>
      </svg>
      <span className="text-sm font-semibold leading-tight">{iphone}</span>
    </a>
    <a className={badge} href={androidDownload} rel="noreferrer" aria-label={'Android · ' + apk}>
      <svg data-store="google-play" aria-hidden="true" width="36" height="36" viewBox="0 0 36 36" className="shrink-0">
        <path fill="#4285f4" d="M4 3Q3 4 3 6v24q0 2 1 3l16-15Z"/>
        <path fill="#34a853" d="M4 3q1-2 5 0l16 9-6 7Z"/>
        <path fill="#ea4335" d="M4 33q2 2 5 0l16-9-6-6Z"/>
        <path fill="#fbbc04" d="M19 18l6-6 7 4q3 2 0 4l-7 4Z"/>
      </svg>
      <span className="text-sm font-semibold leading-tight">{apk}</span>
    </a>
  </>;
}
