import { adjustmentKinds, defaultAdjustment, minorUnits, normalizeDigits, standardPlatforms, type AdjustmentKind, type StudioForm } from './settlement-studio.ts';

export type Proposal = { field: 'driver' | 'company' | 'start' | 'end' | 'share' | 'net' | 'cash' | 'adjustment'; target: string; value: string; uncertain: boolean };
export type ImportGroup = { name: string; entries: Proposal[]; unmatched: string[] };

const aliases: Record<AdjustmentKind, string> = {
  booking: 'رسوم الحج[زظ]|frais de réservation|reserveringskosten|booking fees?',
  airport: 'رسوم المطار|frais d[’\x27]aéroport|luchthavenkosten|airport fees?',
  fuel: 'وقود|carburant|brandstof|fuel',
  advance: 'سلف[ةه]?|avance[s]?|voorschot(?:ten)?|advance[s]?',
  fine: 'مخالف[ةات]+|amende[s]?|boete[s]?|fine[s]?',
  accountant: 'المحاسب|comptab(?:le|les)|boekhoudkosten',
  debt: 'دي[ننو]+|dettes?|schulden?',
  expense: 'مصاريف|frais|kosten|expenses?',
  discount: 'خصم|خصومات|retenues?|inhoudingen?',
  reimbursement: 'تعويض|لصالح السائق|indemnité|remboursement|vergoeding|reimbursement',
  bonus: 'مكاف[أاآ]ة|primes?|bonussen?|bonuses?',
};
const offline = /خارج (?:ال)?منص[ةات]+|hors plateformes?|buiten platforms?|off.platform/i;
const cash = /cash|كاش|نقد|espèces|contant/i;

export function extractSettlementText(source: string): ImportGroup[] {
  const entries: Proposal[] = [];
  const unmatched: string[] = [];
  let activePlatform = '';
  for (const raw of source.trim().split(/[\n;؛،]+/).slice(0, 180)) {
    const line = normalizeDigits(raw).trim();
    if (!line) continue;
    const platform = standardPlatforms.find(candidate => candidate !== 'offline' &&
      line.toLowerCase().includes(candidate.toLowerCase())) ?? (offline.test(line) ? 'offline' : '');
    if (platform) activePlatform = platform;
    const named = /^(اسم السائق|السائق|chauffeur|driver|naam chauffeur|conducteur|société|bedrijf|company|الشركة)\s*[:=]\s*(.+)$/i.exec(line);
    if (named) {
      entries.push({ field: /société|bedrijf|company|الشركة/i.test(named[1]) ? 'company' : 'driver', target: '', value: named[2].slice(0, 100), uncertain: false });
      continue;
    }
    const numbers = [...line.matchAll(/(?<![\d.-])\d+(?:(?:[ \u00a0\u202f,.٬]\d{3})+(?=[.,٫]|\s|$))?(?:[.,٫]\d{1,2})?(?!\d)/g)].map(match => match[0]);
    if (numbers.length !== 1 || /-\s*\d|\b(?:gross|brut|bruto)\b|إجمالي قبل/i.test(line) || !Number.isFinite(minorUnits(numbers[0]))) {
      if (!entries.length && !numbers.length && !platform && /^[\p{L}\p{M}][\p{L}\p{M} .’-]{2,79}$/u.test(line)) {
        entries.push({ field: 'driver', target: '', value: line, uncertain: true });
      } else {
        unmatched.push(raw.trim());
      }
      continue;
    }
    const value = numbers[0];
    const kind = (/تعويض|لصالح السائق|indemnité|remboursement|vergoeding|reimbursement/i.test(line) ? 'reimbursement' :
      adjustmentKinds.find(candidate => new RegExp(aliases[candidate], 'i').test(line)));
    if (kind && !platform) entries.push({ field: 'adjustment', target: kind, value, uncertain: false });
    else if (platform && (!cash.test(line) || platform === 'offline')) {
      entries.push({ field: 'net', target: platform, value, uncertain: !/net|صافي|netto/i.test(line) && platform !== 'offline' });
      if (cash.test(line)) entries.push({ field: 'cash', target: platform, value, uncertain: false });
    } else if (activePlatform && cash.test(line)) {
      entries.push({ field: 'cash', target: activePlatform, value, uncertain: !platform });
    } else if (/حصة السائق|part du chauffeur|aandeel chauffeur|driver share/i.test(line) && line.includes('%')) {
      entries.push({ field: 'share', target: '', value, uncertain: false });
    } else unmatched.push(raw.trim());
  }
  return [{ name: entries.find(entry => entry.field === 'driver')?.value ?? '', entries, unmatched }];
}

export function parseSettlementCsv(source: string) {
  const header = source.replace(/^\ufeff/, '').split(/\r?\n/, 1)[0];
  const delimiter = header.includes(';') ? ';' : header.includes('\t') ? '\t' : ',';
  const lines: string[][] = [];
  let line: string[] = [], cell = '', quoted = false;
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (char === '"') {
      if (quoted && source[i + 1] === '"') { cell += '"'; i++; }
      else if (quoted || !cell) quoted = !quoted;
      else cell += char;
    } else if (!quoted && (char === delimiter || char === '\n')) {
      line.push(cell.trim().replace(/^\ufeff/, ''));
      cell = '';
      if (char === '\n') { lines.push(line); line = []; }
    } else cell += char;
    if (lines.length > 2000 || line.length > 128 || cell.length > 20000) throw Error('Invalid table size');
  }
  if (quoted) throw Error('Invalid CSV');
  if (cell || line.length) lines.push([...line, cell.trim()]);
  return lines;
}

export function extractSettlementTable(table: string[][]): ImportGroup[] {
  const names = /^(chauffeur|driver|nom du chauffeur|naam chauffeur|اسم السائق)(?: \(.*\))?$/i;
  const normalize = (value: string) => value.trim().replace(/\s*(?:\([^)]*(?:EUR|€)[^)]*\)|\|\s*(?:EUR|€))\s*$/i, '').toLowerCase();
  const headerIndex = table.findIndex(row => row.some(cell => /^(revenus? nets?|net(?: earnings| income)?|netto.inkomsten|صافي الإيرادات|الإيرادات الصافية)$/.test(normalize(cell))));
  if (headerIndex < 0) return [];
  const columns = table[headerIndex].map(normalize);
  const driver = columns.findIndex(value => names.test(value));
  const firstName = columns.findIndex(value => /^(prénom|first name|voornaam)$/.test(value));
  const lastName = columns.findIndex(value => /^(nom|last name|achternaam)$/.test(value));
  const platformColumn = columns.findIndex(value => /^(platform|plateforme|المنصة)$/.test(value));
  const net = columns.findIndex(value => /^(revenus? nets?|net(?: earnings| income)?|netto.inkomsten|صافي الإيرادات|الإيرادات الصافية)$/.test(value));
  const cashIndex = columns.findIndex(value => /^(cash(?: received| payments)?|espèces(?: encaissées)?|revenus en espèces|montant des espèces perçu|paiements en espèces|contant(?: geld)?|كاش)$/.test(value));
  const booking = columns.findIndex(value => /^(frais de réservation|booking fees?|reserveringskosten)$/.test(value));
  const groups = new Map<string, ImportGroup>();
  for (const row of table.slice(headerIndex + 1)) {
    if (!row.some(Boolean)) continue;
    const name = (row[driver] || [row[firstName], row[lastName]].filter(Boolean).join(' ')).slice(0, 100);
    if (/^(total|totaux|totaal|الإجمالي)$/i.test(name)) continue;
    // The booking-fee header is specific to the supported Bolt template.
    const platform = (row[platformColumn] || (booking >= 0 ? 'Bolt' : '')).slice(0, 80);
    const group = groups.get(name) ?? { name, entries: name ? [{ field: 'driver', target: '', value: name, uncertain: false }] : [], unmatched: [] };
    groups.set(name, group);
    for (const [field, index, target] of [['net', net, platform], ['cash', cashIndex, platform], ['adjustment', booking, 'booking']] as const) {
      if (index < 0 || !row[index]?.trim()) continue;
      const value = row[index].trim();
      if (!target || !Number.isFinite(minorUnits(value))) group.unmatched.push([columns[index], value].join(' · '));
      else group.entries.push({ field, target, value, uncertain: false });
    }
  }
  return [...groups.values()];
}

export function conflictIn(form: StudioForm, entry: Proposal) {
  if (entry.field === 'net' || entry.field === 'cash') {
    const row = form.rows.find(item => samePlatform(item.platform, entry.target));
    return Boolean(row?.[entry.field].trim());
  }
  if (entry.field === 'adjustment') return form.adjustments.some(item => item.kind === entry.target && minorUnits(item.amount) === minorUnits(entry.value));
  if (entry.field === 'share') return form.share !== '45';
  return Boolean(form[entry.field].trim());
}

export function samePlatform(first: string, second: string) {
  return first.trim().toLowerCase() === second.trim().toLowerCase();
}

export function applyProposals(form: StudioForm, entries: Proposal[]): StudioForm {
  const next = { ...form, rows: form.rows.map(row => ({ ...row })), adjustments: [...form.adjustments] };
  for (const entry of entries) {
    if (entry.field === 'net' || entry.field === 'cash') {
      let row = next.rows.find(item => samePlatform(item.platform, entry.target));
      if (!row && next.rows.length < 50) {
        row = { platform: entry.target, net: '', cash: '' };
        next.rows.push(row);
      }
      if (row) row[entry.field] = entry.value;
    } else if (entry.field === 'adjustment') {
      const kind = adjustmentKinds.find(candidate => candidate === entry.target);
      if (kind && next.adjustments.length < 100) next.adjustments.push({ ...defaultAdjustment(kind), amount: entry.value });
    } else next[entry.field] = entry.value;
  }
  return next;
}

export function proposalKey(entry: Proposal) {
  return entry.field + ':' + entry.target.trim().toLowerCase() +
    (entry.field === 'adjustment' ? ':' + minorUnits(entry.value) : '');
}
