'use client';

import { useRef, useState } from 'react';
import { DriverSettlementCalculator } from '@/components/landing/DriverSettlementCalculator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { api } from '@/lib/api-client';
import type { MarketingLocale } from '@/lib/marketing-content';
import { emptyStudio, type StudioForm } from '@/lib/settlement-studio';
import { studioCopy, studioMoney } from '@/lib/settlement-studio-copy';
import { makeStudioReport } from '@/lib/settlement-studio-report';
import { useOperationData } from '@/components/operations/useOperationData';

interface Version {
  report_id: string;
  version: number;
  status: 'draft' | 'approved' | 'paid';
  form: StudioForm;
  balance_cents: number;
  created_at: string;
}
const pageSize = 15;

export default function DriverSettlementsPanel({ company, locale, canApprove }: {
  company: { id: number; name: string };
  locale: MarketingLocale;
  canApprove: boolean;
}) {
  const t = studioCopy(locale);
  const money = studioMoney(locale);
  const endpoint = '/company-portal/settlements?company_id=' + company.id;
  const [offset, setOffset] = useState(0);
  const [filters, setFilters] = useState({ q: '', start: '', end: '' });
  const [query, setQuery] = useState(filters);
  const [open, setOpen] = useState<Version>();
  const [fresh, setFresh] = useState(false);
  const [empty, setEmpty] = useState(() => ({ ...emptyStudio(), company: company.name }));
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fault, setFault] = useState(false);
  const [selected, setSelected] = useState<Version[]>([]);
  const [email, setEmail] = useState('');
  const [link, setLink] = useState('');
  const [delivered, setDelivered] = useState(false);
  const pendingWrite = useRef<{ key: string; reportId: string; requestId: string } | undefined>(undefined);
  const list = useOperationData<Version[]>(endpoint + '&' + new URLSearchParams({ ...query, limit: String(pageSize), offset: String(offset) }));
  const versions = useOperationData<Version[]>(endpoint + (open ? '&report=' + open.report_id : '&limit=1'));
  const current = versions.data?.find(record => record.report_id === open?.report_id);
  const latest = !current || current.version === open?.version;

  function choose(record?: Version) {
    pendingWrite.current = undefined;
    setOpen(record); setFresh(!record); setDirty(false); setFault(false); setLink(''); setDelivered(false); setEmail('');
    if (!record) setEmpty({ ...emptyStudio(), company: company.name });
  }
  async function send(command: 'save' | 'approve' | 'paid', form?: StudioForm) {
    const fork = open?.status === 'paid' || !latest;
    const expected = !open || fork ? 0 : open.version;
    const key = JSON.stringify([open?.report_id, expected, command, form]);
    if (pendingWrite.current?.key !== key) {
      pendingWrite.current = { key, reportId: !open || fork ? crypto.randomUUID() : open.report_id, requestId: crypto.randomUUID() };
    }
    const { reportId, requestId } = pendingWrite.current;
    const data = await api.post<Version>(endpoint, { command, form, reportId, expected, requestId });
    choose(data);
    list.reload(); versions.reload();
  }
  async function status(command: 'approve' | 'paid') {
    if (busy || (command === 'paid' && !window.confirm(t('confirmPaid')))) return;
    setBusy(true); setFault(false);
    try { await send(command); }
    catch { setFault(true); }
    finally { setBusy(false); }
  }
  const [revoked, setRevoked] = useState('');
  const revokeLabel = { ar:'إلغاء كل روابط هذه النسخة نهائيًا', fr:'Révoquer définitivement tous les liens de cette version', nl:'Alle links van deze versie definitief intrekken' }[locale];
  async function share(sendEmail: boolean, revoke = false) {
    if (!open || busy) return;
    const recipient = email.trim();
    const preview = [company.name, open.form.driver, [open.form.start, open.form.end].join(' – '), 'V' + open.version];
    if (sendEmail && !window.confirm([t('emailReport'), ...preview, t('recipient'), recipient].join('\n'))) return;
    if (revoke && !window.confirm([revokeLabel, ...preview].join('\n'))) return;
    setBusy(true); setFault(false); setDelivered(false);
    try {
      const result = await api.post<{ url?: string; accepted?: boolean }>(
        '/company-portal/settlements/share?company_id=' + company.id,
        { reportId: open.report_id, version: open.version, locale, ...(sendEmail ? { email: recipient, confirmedEmail: recipient } : revoke ? { revoke: true } : {}) },
      );
      if (revoke) { setLink(''); setRevoked(open.report_id + '/' + open.version); return; }
      if (result.url) setLink(result.url);
      if (result.accepted) setDelivered(true);
      else if (sendEmail) setFault(true);
    } catch { setFault(true); }
    finally { setBusy(false); }
  }
  async function downloadGroup() {
    setBusy(true); setFault(false);
    try {
      const [{ zipSync }, { exportStudio, downloadFile }] = await Promise.all([import('fflate'), import('@/lib/settlement-studio-export')]);
      const files: Record<string, Uint8Array> = {};
      for (const record of selected) {
        const report = makeStudioReport(locale, record.form);
        report.reference = record.report_id.toUpperCase() + '-V' + record.version;
        report.created = new Date(record.created_at);
        for (const file of await exportStudio(report, ['pdf', 'xlsx', 'csv'])) {
          files[report.reference + '/' + file.name] = new Uint8Array(await file.arrayBuffer());
        }
      }
      downloadFile(new File([new Uint8Array(zipSync(files))], 'JOUW-DRIVER-Settlements.zip', { type: 'application/zip' }));
    } catch { setFault(true); }
    finally { setBusy(false); }
  }

  return <section className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-xl font-semibold">{t('history')}</h2>
      <Button onClick={() => choose()} disabled={busy}>{t('newReport')}</Button>
    </div>
    <form className="flex flex-wrap items-end gap-3 rounded-xl border p-4" onSubmit={event => {
      event.preventDefault(); setQuery(filters); setOffset(0); setSelected([]);
    }}>
      {(['q', 'start', 'end'] as const).map(key => <div className="min-w-36 space-y-1" key={key}>
        <Label htmlFor={'settlement-filter-' + key}>{t(key === 'q' ? 'driver' : key)}</Label>
        <Input id={'settlement-filter-' + key} value={filters[key]} type={key === 'q' ? 'search' : 'date'} maxLength={100}
          onChange={event => setFilters({ ...filters, [key]: event.target.value })} />
      </div>)}
      <Button type="submit" variant="outline">{t('search')}</Button>
    </form>
    {(fault || list.error) && <p role="alert">{t('historyIssue')}</p>}
    {list.loading && <p role="status">{t('processing')}</p>}
    {!list.loading && list.data?.length === 0 && <p>{t('historyEmpty')}</p>}
    <ul className="divide-y rounded-xl border">
      {list.data?.map(record => <li key={record.report_id} className="flex flex-wrap items-center gap-3 p-3">
        <Input type="checkbox" className="size-5" aria-label={record.form.driver + ' · ' + record.report_id}
          checked={selected.some(item => item.report_id === record.report_id)}
          onChange={event => setSelected(event.target.checked ? [...selected, record].slice(0, pageSize) : selected.filter(item => item.report_id !== record.report_id))} />
        <Button type="button" variant="ghost" onClick={() => choose(record)} disabled={busy}>{record.form.driver}</Button>
        <bdi>{[record.form.start, record.form.end].filter(Boolean).join(' → ')}</bdi>
        <span>{t(record.status)}</span><bdi className="ms-auto">{money(record.balance_cents)}</bdi>
      </li>)}
    </ul>
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" disabled={!offset || list.loading} onClick={() => setOffset(offset - pageSize)}>{t('previous')}</Button>
      <Button variant="outline" disabled={list.loading || list.data?.length !== pageSize} onClick={() => setOffset(offset + pageSize)}>{t('next')}</Button>
      <Button variant="outline" disabled={!selected.length || busy} onClick={() => void downloadGroup()}>{t('batch')}</Button>
    </div>
    {selected.length > 1 && <div className="rounded-xl border p-4">
      <h3 className="font-semibold">{t('periodComparison')}</h3>
      <div className="grid gap-2 sm:grid-cols-2">{selected.map(record => <div key={record.report_id} className="rounded-lg border p-3">
        <p>{record.form.driver} · <bdi>{[record.form.start, record.form.end].filter(Boolean).join(' → ')}</bdi></p>
        <bdi>{money(record.balance_cents)}</bdi>
      </div>)}</div>
    </div>}
    {(fresh || open) && <>
      {open && <div className="flex flex-wrap items-center gap-3">
        <span>{t(open.status)} · V{open.version}</span>
        <Label>{t('versions')} <select className="rounded border bg-background p-2" value={open.version} onChange={event => {
          const record = versions.data?.find(item => item.report_id === open.report_id && item.version === Number(event.target.value));
          if (record) choose(record);
        }}>{(versions.data?.filter(record => record.report_id === open.report_id) ?? [open]).map(record => (
          <option value={record.version} key={record.version}>V{record.version} · {t(record.status)}</option>
        ))}</select></Label>
        {canApprove && latest && !dirty && open.status === 'draft' && <Button disabled={busy} onClick={() => void status('approve')}>{t('approveReport')}</Button>}
        {canApprove && latest && !dirty && open.status === 'approved' && <Button disabled={busy} onClick={() => void status('paid')}>{t('markPaid')}</Button>}
      </div>}
      {open && canApprove && open.status !== 'draft' && !dirty && <form className="space-y-3 rounded-xl border p-4" onSubmit={event => {
        event.preventDefault(); void share(true);
      }}>
        <Label htmlFor="settlement-mail">{t('recipient')}</Label>
        <Input id="settlement-mail" type="email" value={email} required maxLength={254} onChange={event => setEmail(event.target.value)} />
        <p>{t('temporaryFormats')}</p>
        <div className="flex flex-wrap gap-2">
          {revoked === open.report_id + '/' + open.version ? <p role="status">{{ar:'أُلغيت الروابط',fr:'Liens révoqués',nl:'Links ingetrokken'}[locale]}</p> : <>
          <Button type="submit" disabled={busy || !email.trim()}>{t('emailReport')}</Button>
          <Button type="button" disabled={busy} variant="outline" onClick={() => void share(false)}>{t('temporaryLink')}</Button>
          <Button type="button" disabled={busy} variant="outline" onClick={() => void share(false,true)}>{revokeLabel}</Button></>}
        </div>
        {link && <Input aria-label={t('temporaryLink')} dir="ltr" readOnly value={link} onFocus={event => event.target.select()} />}
        {delivered && <p role="status">{t('mailAccepted')}</p>}
      </form>}
      <DriverSettlementCalculator key={open ? open.report_id + ':' + open.version : 'new'}
        locale={locale} initialForm={open?.form ?? empty}
        savedReport={open ? { reference: open.report_id.toUpperCase() + '-V' + open.version, created: open.created_at } : undefined} onEdit={() => setDirty(true)} saveDraft={async form => {
          setBusy(true);
          try { await send('save', form); }
          finally { setBusy(false); }
        }} />
    </>}
  </section>;
}
