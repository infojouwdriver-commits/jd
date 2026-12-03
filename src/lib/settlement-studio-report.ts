import type { MarketingLocale } from './marketing-content';
import { studioCopy, type StudioLabel } from './settlement-studio-copy';
import { calculateStudio, type StudioForm } from './settlement-studio';

export const studioLogo = '/cinematic/logo.png';
export const reportName = 'JOUW-DRIVER-Settlement';

export function makeStudioReport(locale: MarketingLocale, form: StudioForm) {
  const t = studioCopy(locale);
  const totals = calculateStudio(form);
  return {
    locale, form, totals, created: new Date(), reference: crypto.randomUUID().toUpperCase(),
    rows: totals.rows.filter(row => row.platform && (row.net || row.cash)).map(row => ({
      ...row, platform: row.platform === 'offline' ? t('off') : row.platform,
    })),
    items: totals.items.map(item => ({ ...item, title: item.label || t(item.kind) })),
  };
}
export type StudioReport = ReturnType<typeof makeStudioReport>;
export const balanceLabel = (balance: number): StudioLabel => balance < 0 ? 'dueCompany' : balance > 0 ? 'dueDriver' : 'balanced';
export const summaryLabels = [
  ['income', 'income'], ['cash', 'cash'], ['driver', 'driverShare'], ['company', 'companyShare'],
  ['deductions', 'deductions'], ['credits', 'credits'],
] as const;

export function loadStudioLogo() {
  const logo = new Image();
  logo.src = studioLogo;
  return logo.decode().then(() => logo);
}

export function blobDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
