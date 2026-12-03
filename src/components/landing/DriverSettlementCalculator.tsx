'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { AudioLines, Camera, ChartNoAxesCombined, FileUp, Keyboard, Moon, Plus, ScanText, Sun, Trash2 } from 'lucide-react';
import type { MarketingLocale } from '@/lib/marketing-content';
import { calculatorText } from '@/lib/marketing-resources';
import { adjustmentKinds, calculateStudio, defaultAdjustment, emptyStudio, type StudioForm } from '@/lib/settlement-studio';
import { studioCopy, studioMoney } from '@/lib/settlement-studio-copy';
import { balanceLabel, makeStudioReport, studioLogo, summaryLabels, type StudioReport } from '@/lib/settlement-studio-report';
import type { StudioFormat } from '@/lib/settlement-studio-export';
import { SettlementStudioImport, studioInputModes, type StudioInputMode } from './SettlementStudioImport';
import { SettlementStudioPreview } from './SettlementStudioPreview';
import './settlement-studio.css';

const icons = [Keyboard, ScanText, Camera, AudioLines, FileUp];
const formats: [StudioFormat, string][] = [['pdf', 'PDF'], ['html', 'HTML'], ['xlsx', 'Excel'], ['mp4', '4K MP4'], ['gif', 'GIF'], ['csv', 'CSV'], ['zip', 'ZIP']];
const legacyKey = 'jouww.public-settlement';

export function DriverSettlementCalculator({ locale, initialForm, savedReport, saveDraft, onEdit }: {
  locale: MarketingLocale; initialForm?: StudioForm;
  savedReport?: { reference: string; created: string };
  saveDraft?: (form: StudioForm) => Promise<void>; onEdit?: () => void;
}) {
  const t = studioCopy(locale);
  const money = useMemo(() => studioMoney(locale), [locale]);
  const [form, setForm] = useState(() => initialForm ?? emptyStudio());
  const [mode, setMode] = useState<StudioInputMode>('manual');
  const [chart, setChart] = useState<'details' | 'adjustment' | 'rate'>('details');
  const [light, setLight] = useState(false);
  const [preview, setPreview] = useState<StudioReport>();
  const [withVideo, setWithVideo] = useState(false);
  const [busy, setBusy] = useState('');
  const [notice, setNotice] = useState('');
  const [shareFiles, setShareFiles] = useState<File[]>([]);
  const snapshot = useRef<{ input: StudioForm; report: StudioReport } | undefined>(undefined);

  useEffect(() => {
    try {
      setLight(window.matchMedia('(prefers-color-scheme: light)').matches);
      if (initialForm) return;
      const stored = JSON.parse(sessionStorage.getItem(legacyKey) || 'null');
      if (!stored || typeof stored.driver !== 'string' || typeof stored.share !== 'string' ||
          !Array.isArray(stored.rows) || stored.rows.length !== 4 ||
          !stored.rows.every((row: { income: unknown; cash: unknown }) => typeof row?.income === 'string' && typeof row.cash === 'string')) return;
      const migrated = emptyStudio();
      migrated.driver = stored.driver;
      migrated.share = stored.share;
      migrated.rows = migrated.rows.map((row, i) => i >= 4 ? row : { ...row, net: stored.rows[i].income, cash: stored.rows[i].cash });
      if (typeof stored.fuel === 'string' && stored.fuel && typeof stored.fuelShare === 'string') {
        migrated.adjustments.push({ ...defaultAdjustment('fuel'), amount: stored.fuel, share: stored.fuelShare });
      }
      if (typeof stored.expenses === 'string' && stored.expenses) migrated.adjustments.push({ ...defaultAdjustment('expense'), amount: stored.expenses });
      setForm(migrated);
    } catch { /* Session storage may be unavailable. */ }
  }, [initialForm]);

  const result = calculateStudio(form);
  const allowed = form.driver.trim() && !result.invalid;
  const balance = result.invalid ? '—' : money(result.balance);
  const platformName = (platform: string) => platform === 'offline' ? t('off') : platform;

  function change(next: StudioForm) {
    onEdit?.();
    setForm(next); setShareFiles([]); setPreview(undefined); setNotice('');
  }
  function report() {
    if (snapshot.current?.input === form && snapshot.current.report.locale === locale) return snapshot.current.report;
    const output = makeStudioReport(locale, form);
    if (form === initialForm && savedReport) {
      output.reference = savedReport.reference;
      output.created = new Date(savedReport.created);
    }
    snapshot.current = { input: form, report: output };
    return output;
  }
  async function exportReport(format: StudioFormat | 'share') {
    if (!allowed || busy) return;
    setBusy(format); setNotice('');
    const current = form;
    try {
      const { exportStudio, downloadFile } = await import('@/lib/settlement-studio-export');
      const files = await exportStudio(report(), format === 'share' ? ['pdf', 'html', 'xlsx'] : [format], withVideo);
      if (format === 'share' && current === snapshot.current?.input) setShareFiles(files);
      else files.forEach(downloadFile);
    } catch { setNotice(t('exportIssue')); }
    finally { setBusy(''); }
  }

  async function sharePrepared() {
    if (!shareFiles.length) return;
    try {
      if (navigator.canShare?.({ files: shareFiles })) await navigator.share({ files: shareFiles, title: 'JOUW DRIVER' });
      else {
        const { downloadFile } = await import('@/lib/settlement-studio-export');
        shareFiles.forEach(downloadFile);
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setNotice(t('exportIssue'));
    }
  }

  const bars = !result.invalid ? (chart === 'rate' ?
    [{ label: t('driverShare'), amount: result.driver }, { label: t('companyShare'), amount: result.company }] :
    chart === 'details' ? result.rows.filter(row => row.net > 0).map(row => ({ label: platformName(row.platform), amount: row.net })) :
    [{ label: t('driverShare'), amount: result.driver }, { label: t('cash'), amount: -result.cash },
      ...result.items.filter(item => item.value > 0).map(item => ({ label: item.label || t(item.kind), amount: item.credit ? item.value : -item.value })),
      { label: t(balanceLabel(result.balance)), amount: result.balance }]) : [];
  const chartMax = Math.max(1, ...bars.map(item => Math.abs(item.amount)));

  return <section className={'settlement-studio' + (light ? ' studio-light' : '')} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <div data-ad-placement="above-calculator" hidden />
    <header className="studio-hero">
      <div>
        <div className="studio-brand"><Image src={studioLogo} alt="" width={52} height={52} unoptimized /><span>JOUW DRIVER</span></div>
        <h2>Smart Settlement<br className="studio-hero-break" /> Studio</h2>
      </div>
      <button type="button" className="studio-button studio-theme" onClick={() => setLight(!light)} aria-label={t(light ? 'dark' : 'light')}>
        {light ? <Moon size={21} aria-hidden /> : <Sun size={21} aria-hidden />}
      </button>
      <div className="studio-hero-balance" aria-live="polite">
        <span>{t(balanceLabel(result.balance))}</span>
        <output dir="ltr" className={result.balance < 0 ? 'studio-alert' : ''}>{balance}</output>
      </div>
    </header>

    <div className="studio-content">
      <section className="studio-panel studio-source">
        <h3>{t('input')}</h3>
        <div className="studio-buttons">{studioInputModes.map((item, index) => {
          const Icon = icons[index];
          return <button type="button" className="studio-button" aria-pressed={mode === item} key={item} disabled={Boolean(busy)} onClick={() => setMode(item)}>
            <Icon size={18} aria-hidden /> {t(item)}
          </button>;
        })}</div>
        <SettlementStudioImport locale={locale} mode={mode} form={form} onChange={change} />
      </section>

      <div className="studio-layout">
        <fieldset className="studio-panel studio-editor" disabled={Boolean(busy)}>
          <div className="studio-fields studio-profile">
            {(['driver', 'company', 'start', 'end'] as const).map(key => (
              <label key={key}>{t(key)}<input className="studio-field" value={form[key]} maxLength={100}
                type={key === 'start' || key === 'end' ? 'date' : 'text'} autoComplete="off"
                onChange={event => change({ ...form, [key]: event.target.value })} /></label>
            ))}
            <label>{t('rate')} %<input className="studio-field" dir="ltr" inputMode="decimal" maxLength={12} value={form.share} onChange={event => change({ ...form, share: event.target.value })} /></label>
            <div className="studio-rate"><span>{t('companyShare')} %</span><strong dir="ltr">{result.invalid ? '—' : (10000 - result.share) / 100 + '%'}</strong></div>
          </div>

          <h3>{t('details')}</h3>
          <p className="studio-muted">{t('note')}</p>
          <div className="studio-platform-grid" role="group" aria-label={t('details')}>
            <span className="studio-column-head">{t('platform')}</span><span className="studio-column-head">{t('net')} €</span><span className="studio-column-head">{t('cash')} €</span><span />
            {form.rows.map((row, index) => <div className="studio-row" key={index}>
              {index < 5 ? <strong>{platformName(row.platform)}</strong> :
                <input aria-label={t('platform')} className="studio-field" maxLength={80} value={row.platform} onChange={event => change({
                  ...form, rows: form.rows.map((item, i) => i === index ? { ...item, platform: event.target.value } : item),
                })} />}
              {(['net', 'cash'] as const).map(key =>
                <input aria-label={t(key) + ' · ' + (platformName(row.platform) || index + 1)} key={key} className="studio-field studio-number" dir="ltr"
                  inputMode="decimal" maxLength={22} placeholder="0.00" value={row[key]} onChange={event => change({
                    ...form, rows: form.rows.map((item, i) => i === index ? { ...item, [key]: event.target.value } : item),
                  })} />)}
              {index < 5 ? <span /> : <button type="button" className="studio-icon" aria-label={t('remove') + ' · ' + row.platform} onClick={() => change({
                ...form, rows: form.rows.filter((_, i) => i !== index),
              })}><Trash2 size={17} aria-hidden /></button>}
            </div>)}
          </div>
          <button type="button" className="studio-button" disabled={form.rows.length >= 50} onClick={() => change({
            ...form, rows: [...form.rows, { platform: '', net: '', cash: '' }],
          })}><Plus size={17} aria-hidden /> {t('addPlatform')}</button>

          <h3 className="studio-adjustment-title">{t('adjustment')}</h3>
          {form.adjustments.map((item, index) => <div key={index} className="studio-fields studio-adjustment">
            <label>{t('adjustment')}<select className="studio-field" value={item.kind} onChange={event => {
              const kind = adjustmentKinds.find(candidate => candidate === event.target.value);
              if (kind) change({ ...form, adjustments: form.adjustments.map((entry, i) => i === index ? { ...entry, ...defaultAdjustment(kind), label: entry.label, amount: entry.amount } : entry) });
            }}>{adjustmentKinds.map(kind => <option key={kind} value={kind}>{t(kind)}</option>)}</select></label>
            {([['label', 'description'], ['amount', 'amount'], ['relief', 'relief'], ['share', 'rate']] as const).map(([field, label]) => (
              <label key={field}>{t(label)}{field === 'share' ? ' %' : field === 'label' ? '' : ' €'}
                <input className="studio-field" value={item[field]} maxLength={field === 'label' ? 100 : 22}
                  inputMode={field === 'label' ? undefined : 'decimal'} dir={field === 'label' ? undefined : 'ltr'}
                  onChange={event => change({ ...form, adjustments: form.adjustments.map((entry, i) => i === index ? { ...entry, [field]: event.target.value } : entry) })} /></label>
            ))}
            <button type="button" className="studio-icon" aria-label={t('remove') + ' · ' + (item.label || t(item.kind))} onClick={() => change({
              ...form, adjustments: form.adjustments.filter((_, i) => i !== index),
            })}><Trash2 size={17} aria-hidden /></button>
          </div>)}
          <button type="button" className="studio-button" disabled={form.adjustments.length >= 100} onClick={() => change({
            ...form, adjustments: [...form.adjustments, defaultAdjustment('booking')],
          })}><Plus size={17} aria-hidden /> {t('addAdjustment')}</button>
          {result.invalid && <p className="studio-alert" role="alert">{t('invalid')}</p>}
          {!!result.excessCash.length && <p className="studio-alert" role="status">{t('excess')} {result.excessCash.map(platformName).join(', ')}</p>}
        </fieldset>

        <aside className="studio-panel studio-results">
          <h3><ChartNoAxesCombined size={21} aria-hidden /> {t('summary')}</h3>
          <dl>{summaryLabels.map(([key, label]) => <div key={key}><dt>{t(label)}</dt><dd dir="ltr">{result.invalid ? '—' : money(result[key])}</dd></div>)}</dl>
          <div className="studio-chart">
            <label>{t('details')}<select className="studio-field" value={chart} onChange={event => setChart(event.target.value as typeof chart)}>
              <option value="details">{t('details')}</option><option value="rate">{t('rate')}</option><option value="adjustment">{t('adjustment')}</option>
            </select></label>
            {bars.map((item, index) => <div className="studio-bar" key={index}>
              <span>{item.label}</span><bdi>{money(item.amount)}</bdi>
              <meter min={0} max={chartMax} value={Math.abs(item.amount)} className={item.amount < 0 ? 'studio-negative' : ''} aria-label={item.label} />
            </div>)}
          </div>
        </aside>
      </div>

      <aside data-ad-placement="desktop-sidebar" hidden />
      <section className="studio-panel studio-export">
        <h3>{t('export')}</h3>
        <button type="button" className="studio-button studio-primary" disabled={!allowed || Boolean(busy)} onClick={() => setPreview(preview ? undefined : report())} aria-expanded={Boolean(preview)}>
          {t('preview')}
        </button>
        {preview && <SettlementStudioPreview report={preview} />}
        <div className="studio-buttons">{formats.map(([format, label]) =>
          <button type="button" key={format} className="studio-button" disabled={!allowed || Boolean(busy)} onClick={() => void exportReport(format)}>{busy === format ? t('processing') : label}</button>
        )}</div>
        <label className="studio-check"><input type="checkbox" checked={withVideo} onChange={event => setWithVideo(event.target.checked)} />HTML · {t('exportVideo')}</label>
        <div className="studio-buttons">
          {saveDraft && <button type="button" className="studio-button studio-primary" disabled={!allowed || Boolean(busy)} onClick={async () => {
            setBusy('save');
            try { await saveDraft(form); }
            catch { setNotice(t('historyIssue')); }
            finally { setBusy(''); }
          }}>{t(busy === 'save' ? 'processing' : 'saveDraft')}</button>}
          <button type="button" className="studio-button" disabled={!allowed} onClick={() => window.print()}>{t('print')}</button>
          <button type="button" className="studio-button" disabled={!allowed} onClick={async () => {
            try {
              await navigator.clipboard.writeText(['JOUW DRIVER', form.driver, [form.start, form.end].filter(Boolean).join(' → '), ...summaryLabels.map(([key, label]) => t(label) + ' · ' + money(result[key])), t(balanceLabel(result.balance)) + ' · ' + balance].filter(Boolean).join('\n'));
              setNotice(t('copied'));
            } catch { setNotice(t('exportIssue')); }
          }}>{t('copy')}</button>
          <button type="button" className="studio-button" disabled={!allowed || Boolean(busy)} onClick={() => shareFiles.length ? void sharePrepared() : void exportReport('share')}>
            {busy === 'share' ? t('processing') : t('share') + (shareFiles.length ? ' · ' + shareFiles.map(file => file.name.split('.').at(-1)?.toUpperCase()).join(' / ') : '')}
          </button>
        </div>
        {!form.driver.trim() && <p className="studio-muted">{t('missing')}</p>}
        {notice && <p role="status">{notice}</p>}
      </section>
      <section className="studio-guide">
        <h3>{calculatorText(locale, 'كيف تنحسب التسوية؟')}</h3>
        <p>{t('note')} {t('rate')} 45% · {t('companyShare')} 55%.</p>
      </section>
    </div>
    <div data-ad-placement="below-calculation-guide" hidden />
  </section>;
}
