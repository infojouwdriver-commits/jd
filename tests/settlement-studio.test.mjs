import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateStudio, defaultAdjustment, emptyStudio, minorUnits } from '../src/lib/settlement-studio.ts';
import { applyProposals, conflictIn, extractSettlementTable, extractSettlementText, parseSettlementCsv } from '../src/lib/settlement-studio-import.ts';

test('settlement studio matches the published reconciliation example', () => {
  const form = emptyStudio();
  for (const [platform, net, cash] of [
    ['Uber', '4437', '578'], ['Bolt', '2800.43', '1305.27'], ['Heetch', '350', '263'], ['offline', '150', '150'],
  ]) Object.assign(form.rows.find(row => row.platform === platform), { net, cash });
  form.adjustments = [
    { ...defaultAdjustment('booking'), amount: '58' },
    { ...defaultAdjustment('advance'), amount: '200' },
    { ...defaultAdjustment('reimbursement'), amount: '185' },
  ];
  const result = calculateStudio(form);
  assert.equal(result.invalid, false);
  assert.deepEqual([result.income, result.cash, result.driver, result.company, result.balance], [773743, 229627, 348184, 425559, 114157]);
});

test('rounds each shared expense, handles negative balance and validates relief and dates', () => {
  const form = emptyStudio();
  form.rows[0].net = '0.10';
  form.rows[0].cash = '0.11';
  form.adjustments = [{ ...defaultAdjustment('airport'), amount: '0,06', relief: '0,01' }];
  const first = calculateStudio(form);
  assert.equal(first.balance, -9);
  assert.equal(first.deductions, 3);
  assert.equal(first.driver + first.company, first.income);
  assert.deepEqual(first.excessCash, ['Uber']);
  form.adjustments[0].relief = '0.07';
  assert.equal(calculateStudio(form).invalid, true);
  form.adjustments = [];
  form.start = '2026-12-03';
  form.end = '2026-12-02';
  assert.equal(calculateStudio(form).invalid, true);
  assert.equal(calculateStudio(emptyStudio()).balance, 0);
});

test('recognizes Arabic, Belgian and US decimal grouping without accepting malformed input', () => {
  for (const value of ['٢٬٨٠٠٫٤٣', '۲ ۸۰۰,۴۳', '2 800,43', '2,800.43', '2.800,43']) assert.equal(minorUnits(value), 280043);
  for (const value of ['12,34.56', '1e6', '1.234', '-3', '2.0000']) assert.ok(Number.isNaN(minorUnits(value)));
});

test('local text proposals keep uncertainty for unknown NET and preserve raw cash', () => {
  const source = [
    'سائق تجريبي', 'Uber 4437', 'Cash 578', 'Bolt Net 2800.43', 'Cash 1305.27', 'Heetch 350', 'Cash 263',
    'رحلات خارج المنصات 150 كاش', 'رسوم الحجز 58', 'سلفة إجمالية 200', 'وقود 185 لصالح السائق',
  ].join('\n');
  const [result] = extractSettlementText(source);
  assert.equal(result.entries.find(entry => entry.field === 'driver').value, 'سائق تجريبي');
  assert.equal(result.entries.find(entry => entry.target === 'Uber' && entry.field === 'net').uncertain, true);
  const form = applyProposals(emptyStudio(), result.entries);
  assert.equal(calculateStudio(form).balance, 114157);
  assert.ok(conflictIn(form, result.entries.find(entry => entry.field === 'cash')));
  assert.equal(extractSettlementText('Uber gross 4437')[0].entries.length, 0);
  assert.equal(extractSettlementText('Uber -4437')[0].entries.length, 0);
});

test('Bolt import separates drivers and uses NET, actual cash and booking fees', () => {
  const [first, second] = extractSettlementTable(parseSettlementCsv(
    'Chauffeur ;Revenus bruts (total)|€;Montant des espèces perçu|€;Frais de réservation|€;Revenus nets|€;Paiement prévu|€\r\n"Driver; One";9999;1305,27;58;2800,43;1\r\nDriver Two;9000;10;20;100;90',
  ));
  assert.equal(first.name, 'Driver; One');
  const totals = calculateStudio(applyProposals(emptyStudio(), first.entries));
  assert.deepEqual([totals.income, totals.cash, totals.deductions], [280043, 130527, 2900]);
  assert.equal(second.name, 'Driver Two');
  assert.equal(second.entries[1].target, 'Bolt');
});

test('private report links are bound to the exact version, company, locale and expiration', async () => {
  const { signSettlementShare, readSettlementShare } = await import('../src/lib/settlement-share-token.ts');
  const key = '8b'.repeat(32), now = 1760000000000;
  const report = '71afa963-9b48-461c-bf8f-b8235846cf20';
  const token = signSettlementShare([11, report, 2, 'nl'], key, now);
  assert.deepEqual(readSettlementShare(token, key, now), { company: 11, report, version: 2, locale: 'nl' });
  assert.equal(readSettlementShare(token, key, now + 72 * 60 * 60 * 1000), null);
  assert.equal(readSettlementShare(token, key, now - 1000), null);
  assert.equal(readSettlementShare('X' + token.slice(1), key, now), null);
  assert.equal(readSettlementShare(token, '2d'.repeat(32), now), null);
});
