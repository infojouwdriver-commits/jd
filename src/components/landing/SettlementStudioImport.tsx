'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, Mic, Upload } from 'lucide-react';
import type { MarketingLocale } from '@/lib/marketing-content';
import { studioCopy } from '@/lib/settlement-studio-copy';
import { adjustmentKinds, emptyStudio, type StudioForm } from '@/lib/settlement-studio';
import {
  applyProposals, conflictIn, extractSettlementTable, extractSettlementText, parseSettlementCsv, proposalKey, type ImportGroup,
} from '@/lib/settlement-studio-import';

export const studioInputModes = ['manual', 'text', 'image', 'audio', 'files'] as const;
export type StudioInputMode = typeof studioInputModes[number];

function uploadMime(file: File) {
  if (file.type === 'audio/x-wav') return 'audio/wav';
  if (/\.m4a$/i.test(file.name)) return 'audio/mp4';
  if (/\.mp3$/i.test(file.name)) return 'audio/mpeg';
  return file.type.split(';')[0];
}

export function SettlementStudioImport({ locale, mode, form, onChange }: {
  locale: MarketingLocale; mode: StudioInputMode; form: StudioForm; onChange: (form: StudioForm) => void;
}) {
  const t = studioCopy(locale);
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [recording, setRecording] = useState(false);
  const [message, setMessage] = useState('');
  const [groups, setGroups] = useState<ImportGroup[]>([]);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const seen = useRef(new Set<string>());
  const pendingDigest = useRef('');
  const recorder = useRef<MediaRecorder | null>(null);
  const token = useRef(0);
  const request = useRef<AbortController | null>(null);

  useEffect(() => {
    const seenFiles = seen.current;
    const generation = token;
    return () => {
      generation.current++;
      request.current?.abort();
      const current = recorder.current;
      if (current) {
        current.onstop = null;
        current.stream.getTracks().forEach(track => track.stop());
      }
      seenFiles.clear();
    };
  }, []);

  useEffect(() => {
    token.current++;
    request.current?.abort();
    const current = recorder.current;
    if (current) {
      current.onstop = null;
      current.stream.getTracks().forEach(track => track.stop());
      recorder.current = null;
    }
    setConsent(false); setBusy(false); setRecording(false); setMessage(''); setGroups([]); setFile(null);
  }, [mode]);

  function targetFor(group: ImportGroup) {
    return group.name && form.driver.trim() && group.name.toLowerCase() !== form.driver.trim().toLowerCase() ? emptyStudio() : form;
  }

  function choose(group: ImportGroup, index: number) {
    setActive(index);
    const target = targetFor(group);
    const keys = group.entries.map(proposalKey);
    setSelected(new Set(group.entries.flatMap((entry, i) =>
      !entry.uncertain && !conflictIn(target, entry) && keys.indexOf(keys[i]) === keys.lastIndexOf(keys[i]) ? [i] : [])));
  }

  async function sourceFile(input: File, controller: AbortController) {
    if (input.size > 6_000_000) throw Error('File exceeds limit');
    if (/\.txt$/i.test(input.name)) {
      if (input.size > 24_000) throw Error('Text exceeds limit');
      return extractSettlementText(await input.text());
    }
    if (/\.csv$/i.test(input.name)) {
      if (input.size > 1_000_000) throw Error('CSV exceeds limit');
      return extractSettlementTable(parseSettlementCsv(await input.text()));
    }
    if (/\.xlsx$/i.test(input.name)) {
      const { readStudioWorkbook } = await import('@/lib/settlement-studio-spreadsheet');
      return (await readStudioWorkbook(input)).flatMap(extractSettlementTable);
    }
    return ai(input, uploadMime(input), controller);
  }

  async function ai(data: string | File, type: string, controller: AbortController) {
    if (!consent) throw Error('Consent required');
    const result = await fetch('/settlement-extraction', {
      method: 'POST', headers: { 'Content-Type': type, 'X-Settlement-Consent': 'yes' },
      body: data, signal: controller.signal,
    });
    if ([404, 405, 503].includes(result.status)) throw Error('AI unavailable');
    if (!result.ok) throw Error('Extraction failed');
    return (await result.json()).groups as ImportGroup[];
  }

  async function extract() {
    if (busy || (mode === 'text' && !text.trim()) || (mode !== 'text' && !file)) return;
    const generation = ++token.current;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true); setMessage(''); setGroups([]);
    pendingDigest.current = '';
    try {
      const source = mode === 'text' ? new TextEncoder().encode(text) : await file?.arrayBuffer();
      if (!source || source.byteLength > 6_000_000) throw Error('Invalid source');
      const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', source));
      const digest = Array.from(hash, byte => byte.toString(16).padStart(2, '0')).join('');
      if (seen.current.has(digest)) {
        if (generation === token.current) setMessage(t('duplicates'));
        return;
      }
      const result = mode === 'text' ? (consent ? await ai(text, 'text/plain', controller) : extractSettlementText(text)) :
        file ? await sourceFile(file, controller) : [];
      if (generation !== token.current) return;
      const available = result.filter(group => group.entries.length || group.unmatched.length);
      if (!available.length) { setMessage(t('unrecognized')); return; }
      pendingDigest.current = digest;
      setGroups(available);
      choose(available[0], 0);
    } catch (error) {
      if (generation === token.current) setMessage(error instanceof Error && error.message === 'AI unavailable' ? t('aiUnavailable') : t('extractionIssue'));
    } finally { if (generation === token.current) setBusy(false); }
  }

  async function startRecording() {
    const generation = token.current;
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (generation !== token.current) { stream.getTracks().forEach(track => track.stop()); return; }
      const capture = new MediaRecorder(stream);
      recorder.current = capture;
      const chunks: Blob[] = [];
      let bytes = 0;
      const limit = window.setTimeout(() => { if (capture.state === 'recording') capture.stop(); }, 180_000);
      capture.ondataavailable = event => {
        if (bytes <= 6_000_000) chunks.push(event.data);
        bytes += event.data.size;
        if (bytes > 6_000_000 && capture.state === 'recording') capture.stop();
      };
      capture.onstop = () => {
        window.clearTimeout(limit);
        capture.stream.getTracks().forEach(track => track.stop());
        if (generation !== token.current) return;
        recorder.current = null;
        setRecording(false);
        if (!bytes || bytes > 6_000_000) { setMessage(t('extractionIssue')); return; }
        setFile(new File(chunks, 'recording', { type: capture.mimeType }));
      };
      capture.start(1000);
      setMessage(''); setRecording(true);
    } catch {
      stream?.getTracks().forEach(track => track.stop());
      setMessage(t('extractionIssue'));
    }
  }

  if (mode === 'manual') return null;
  const localFile = file && /\.(csv|xlsx|txt)$/i.test(file.name);
  const group = groups[active];
  const localOnly = {ar:'استخدم النص أو ملف CSV أو XLSX أو TXT للمعالجة المحلية.',nl:'Gebruik tekst, CSV, XLSX of TXT voor lokale verwerking.',fr:'Utilisez du texte, CSV, XLSX ou TXT pour un traitement local.',en:'Use text, CSV, XLSX or TXT for local processing.'};
  return <section className="studio-import">
    {mode === 'text' ? <label>{t('text')}<textarea className="studio-field" rows={5} maxLength={7000} disabled={busy} value={text} placeholder={t('textHint')} onChange={event => setText(event.target.value)} /></label> :
      <label className="studio-upload"><Upload size={19} aria-hidden /> {t(mode)}<input type="file" disabled={busy || recording}
        accept={mode === 'image' ? 'image/jpeg,image/png,image/webp' : mode === 'audio' ? 'audio/*,.webm,.m4a' : '.csv,.xlsx,.txt,.pdf,.jpeg,.jpg,.png,.webp'}
        capture={mode === 'image' ? 'environment' : undefined}
        onChange={event => { setFile(event.target.files?.[0] ?? null); setGroups([]); event.target.value = ''; }} />
        {file && <bdi>{file.name}</bdi>}
      </label>}
    {mode === 'audio' && <button type="button" className="studio-button" disabled={busy} onClick={() => recording ? recorder.current?.stop() : void startRecording()}>
      <Mic size={17} aria-hidden /> {t(recording ? 'stop' : 'record')}
    </button>}
    {mode !== 'text' && !localFile && <p role="status">{localOnly[locale]}</p>}
    {mode === 'text' && process.env.NEXT_PUBLIC_SETTLEMENT_TEXT_AI === 'true' && <label className="studio-check"><input type="checkbox" checked={consent} disabled={busy} onChange={event => setConsent(event.target.checked)} />{t('consent')}</label>}
    <button className="studio-button studio-primary" type="button" disabled={busy || recording || (mode === 'text' ? !text.trim() : !file || (!localFile && !consent))} onClick={() => void extract()}>
      <ArrowDownToLine size={17} aria-hidden /> {t(busy ? 'processing' : 'process')}
    </button>
    {message && <p role="status" className="studio-alert">{message}</p>}
    {group && <div className="studio-review">
      <h3>{t('review')}</h3>
      {groups.length > 1 && <label>{t('pickDriver')}<select className="studio-field" value={active} onChange={event => choose(groups[Number(event.target.value)], Number(event.target.value))}>
        {groups.map((item, index) => <option value={index} key={index}>{item.name || String(index + 1)}</option>)}
      </select></label>}
      <ul>{group.entries.map((entry, index) => {
        const conflict = conflictIn(targetFor(group), entry) || group.entries.some((other, position) => position !== index && proposalKey(other) === proposalKey(entry));
        const label = entry.field === 'adjustment' ? t(adjustmentKinds.find(kind => kind === entry.target) ?? 'adjustment') : t(entry.field === 'share' ? 'rate' : entry.field);
        return <li key={index}><label className="studio-check">
          <input type="checkbox" checked={selected.has(index)} onChange={event => {
            const updated = new Set(selected);
            if (event.target.checked) {
              for (const other of updated) if (proposalKey(group.entries[other]) === proposalKey(entry)) updated.delete(other);
              updated.add(index);
            } else updated.delete(index);
            setSelected(updated);
          }} />
          <span>{label}{entry.field === 'net' || entry.field === 'cash' ? ' · ' + (entry.target === 'offline' ? t('off') : entry.target) : ''}</span>
          <bdi>{entry.value}</bdi>
          {(entry.uncertain || conflict) && <small className="studio-alert">{t(conflict ? 'duplicates' : 'uncertain')}</small>}
        </label></li>;
      })}</ul>
      {group.unmatched.length > 0 && <details><summary>{t('unrecognized')} ({group.unmatched.length})</summary><ul>{group.unmatched.map((value, index) => <li key={index}><bdi>{value}</bdi></li>)}</ul></details>}
      <button className="studio-button studio-primary" type="button" onClick={() => {
        const target = targetFor(group);
        const entries = group.entries.filter((_, index) => selected.has(index));
        if (target !== form && !entries.some(entry => entry.field === 'driver')) return;
        const next = applyProposals(target, entries);
        onChange(next);
        if (pendingDigest.current) seen.current.add(pendingDigest.current);
        const remaining = groups.filter((_, index) => index !== active);
        setGroups(remaining); setActive(0); setSelected(new Set());
      }} disabled={!selected.size || (targetFor(group) !== form && !group.entries.some((entry, index) => entry.field === 'driver' && selected.has(index)))}>{t(targetFor(group) === form ? 'accept' : 'replaceCalculation')}</button>
    </div>}
  </section>;
}
