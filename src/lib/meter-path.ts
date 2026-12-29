export const meterLanguages = {
  fr: 'Français', nl: 'Nederlands', ar: 'العربية', en: 'English', de: 'Deutsch',
  es: 'Español', it: 'Italiano', pt: 'Português', tr: 'Türkçe', ro: 'Română',
} as const;
export type MeterLocale = keyof typeof meterLanguages;
export const meterLocales = Object.keys(meterLanguages) as MeterLocale[];
export const meterPath = (locale: MeterLocale) => '/' + locale + '/solutions/gps-taximeter';
export function meterLocale(path: string) {
  return meterLocales.find(l => path === meterPath(l) || path === meterPath(l) + '/');
}
export const meterAlternates = (origin: string) => Object.fromEntries([
  ...meterLocales.map(l => [l, origin + meterPath(l)]),
  ['x-default', origin + meterPath('en')],
]);
