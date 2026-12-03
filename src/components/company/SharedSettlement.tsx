'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import type { MarketingLocale } from '@/lib/marketing-content';
import { balanceLabel, makeStudioReport, summaryLabels } from '@/lib/settlement-studio-report';
import type { StudioForm } from '@/lib/settlement-studio';
import { studioCopy, studioMoney } from '@/lib/settlement-studio-copy';

const formats = ['pdf', 'html', 'xlsx'] as const;

export function SharedSettlement({ locale, form, date, reference }: { locale: MarketingLocale; form: StudioForm; date: string; reference: string }) {
  const t = studioCopy(locale);
  const money = studioMoney(locale);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const report = makeStudioReport(locale, form);
  report.created = new Date(date);
  report.reference = reference;
  return <main className="mx-auto my-6 max-w-3xl space-y-5 px-4" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <header className="rounded-2xl bg-[#122238] p-6 text-white">
      <p className="font-bold text-[#ffd584]">JOUW DRIVER</p>
      <h1 className="text-3xl font-semibold">{form.driver}</h1>
      <p><bdi>{[form.company, form.start, form.end].filter(Boolean).join(' · ')}</bdi></p>
      <p className="mt-4"><bdi className="font-bold">{money(report.totals.balance)}</bdi> · {t(balanceLabel(report.totals.balance))}</p>
    </header>
    <dl className="divide-y rounded-xl border p-4">{summaryLabels.map(([key, title]) =>
      <div key={key} className="flex justify-between gap-3 py-2"><dt>{t(title)}</dt><dd><bdi>{money(report.totals[key])}</bdi></dd></div>)}</dl>
    <h2 className="text-xl font-semibold">{t('export')}</h2>
    <div className="flex flex-wrap gap-2">{formats.map(format => <Button key={format} disabled={busy} onClick={async () => {
      setBusy(true); setError(false);
      try {
        const { exportStudio, downloadFile } = await import('@/lib/settlement-studio-export');
        (await exportStudio(report, [format])).forEach(downloadFile);
      } catch { setError(true); }
      finally { setBusy(false); }
    }}>{format.toUpperCase()}</Button>)}</div>
    {busy && <p role="status">{t('processing')}</p>}
    {error && <p role="alert">{t('exportIssue')}</p>}
  </main>;
}
