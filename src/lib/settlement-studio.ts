export const standardPlatforms = ['Uber', 'Bolt', 'Heetch', 'Taximètre', 'offline'] as const;
export const adjustmentKinds = ['booking', 'airport', 'fuel', 'advance', 'fine', 'accountant', 'debt', 'expense', 'discount', 'reimbursement', 'bonus'] as const;
export type AdjustmentKind = typeof adjustmentKinds[number];
export type StudioRow = { platform: string; net: string; cash: string };
export type StudioAdjustment = { kind: AdjustmentKind; label: string; amount: string; relief: string; share: string };
export type StudioForm = {
  driver: string; company: string; start: string; end: string; share: string;
  rows: StudioRow[]; adjustments: StudioAdjustment[];
};

export const defaultAdjustment = (kind: AdjustmentKind): StudioAdjustment => ({
  kind, label: '', amount: '', relief: '', share: ['booking', 'airport', 'fuel'].includes(kind) ? '50' : '100',
});

export const emptyStudio = (): StudioForm => ({
  driver: '', company: '', start: '', end: '', share: '45',
  rows: standardPlatforms.map(platform => ({ platform, net: '', cash: '' })),
  adjustments: [],
});

export function normalizeDigits(value: string) {
  return value.replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) % 16));
}

export function minorUnits(value: string, limit = 99_999_999_999) {
  let text = normalizeDigits(value).trim().replace(/[\u200e\u200f\u061c]/g, '');
  if (!text) return 0;
  text = text.replace(/\s*€$/, '').replace(/٫/g, '.').replace(/٬/g, ' ');
  text = text.replace(/^(\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?=[.,]|$)/, group => group.replace(/\s/g, ''));
  if (text.includes('.') && text.includes(',')) {
    const decimal = text.lastIndexOf('.') > text.lastIndexOf(',') ? '.' : ',';
    const grouping = decimal === '.' ? ',' : '\\.';
    const grouped = new RegExp('^\\d{1,3}(?:' + grouping + '\\d{3})+' + (decimal === '.' ? '\\.' : ',') + '\\d{0,2}$');
    if (!grouped.test(text)) return NaN;
    text = text.replaceAll(decimal === '.' ? ',' : '.', '');
  }
  text = text.replace(',', '.');
  if (!/^(?:\d{0,9})(?:\.\d{0,2})?$/.test(text) || text === '.') return NaN;
  const [whole, fraction = ''] = text.split('.');
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return cents <= limit ? cents : NaN;
}

function proportion(amount: number, share: number) {
  if (!Number.isSafeInteger(amount) || !Number.isSafeInteger(share)) return NaN;
  return Number((BigInt(amount) * BigInt(share) + BigInt(5000)) / BigInt(10000));
}

export function calculateStudio(form: StudioForm) {
  const share = minorUnits(form.share, 10_000);
  const rows = form.rows.map(row => ({ platform: row.platform.trim(), net: minorUnits(row.net), cash: minorUnits(row.cash) }));
  const items = form.adjustments.map(item => {
    const amount = minorUnits(item.amount);
    const relief = minorUnits(item.relief);
    const rate = minorUnits(item.share, 10_000);
    const credit = item.kind === 'reimbursement' || item.kind === 'bonus';
    return { kind: item.kind, label: item.label.trim(), amount, relief, rate, credit, value: proportion(amount - relief, rate) };
  });
  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
  const income = sum(rows.map(row => row.net));
  const cash = sum(rows.map(row => row.cash));
  const driver = proportion(income, share);
  const company = income - driver;
  const deductions = sum(items.filter(item => !item.credit).map(item => item.value));
  const credits = sum(items.filter(item => item.credit).map(item => item.value));
  const balance = driver - cash - deductions + credits;
  const invalid = !form.share.trim() || !Number.isFinite(share) ||
    rows.some(row => !Number.isFinite(row.net) || !Number.isFinite(row.cash) || (!row.platform && (row.net > 0 || row.cash > 0))) ||
    items.some(item => !Number.isFinite(item.value) || item.relief > item.amount) ||
    Boolean(form.start && form.end && form.start > form.end);
  return { share, rows, items, income, cash, driver, company, deductions, credits, balance, invalid,
    excessCash: rows.filter(row => row.cash > row.net).map(row => row.platform) };
}

export type StudioTotals = ReturnType<typeof calculateStudio>;
