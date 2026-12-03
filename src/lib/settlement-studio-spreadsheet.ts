import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import { studioCopy } from './settlement-studio-copy';
import { balanceLabel, type StudioReport } from './settlement-studio-report';

const mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const currency = '#,##0.00 "€";[Red]-#,##0.00 "€"';
const xml = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]!);
const declaration = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const office = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const chart = 'http://schemas.openxmlformats.org/drawingml/2006/chart';
const props = 'http://schemas.openxmlformats.org/package/2006';
const drawing = 'http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing';

export async function makeStudioWorkbook(report: StudioReport) {
  const { Workbook } = await import('exceljs');
  const book = new Workbook();
  book.creator = 'JOUW DRIVER';
  book.created = report.created;
  book.calcProperties.fullCalcOnLoad = true;
  const t = studioCopy(report.locale);
  const names = [t('summary'), t('details'), t('cash'), t('adjustment'), t('credits'), t('settlement')];
  const [summary, platform, cash, expenses, credits, final] = names.map(name => book.addWorksheet(name, {
    views: [{ state: 'frozen', ySplit: 1, rightToLeft: report.locale === 'ar' }],
  }));
  function formula(expression: string, value: number) {
    return { formula: expression, result: value / 100 };
  }
  const link = (sheet: string, cell: string) => "'" + sheet.replaceAll("'", "''") + "'!" + cell;
  const sum = (sheet: string, column: string, length: number) => 'SUM(' + link(sheet, column + '2:' + column + Math.max(2, length + 1)) + ')';

  platform.addRow([t('platform'), t('net')]);
  cash.addRow([t('platform'), t('cash')]);
  for (const row of report.rows) {
    platform.addRow([row.platform, row.net / 100]);
    cash.addRow([row.platform, row.cash / 100]);
  }
  const outgoing = report.items.filter(item => !item.credit);
  const incoming = report.items.filter(item => item.credit);
  for (const [sheet, adjustments] of [[expenses, outgoing], [credits, incoming]] as const) {
    sheet.addRow([t('description'), t('amount'), t('relief'), '%', t('rate')]);
    for (const [index, item] of adjustments.entries()) {
      const row = index + 2;
      sheet.addRow([item.title, item.amount / 100, item.relief / 100, item.rate / 10000, formula('ROUND((B' + row + '-C' + row + ')*D' + row + ',2)', item.value)]);
    }
    sheet.getColumn(3).numFmt = currency;
    sheet.getColumn(4).numFmt = '0.00%';
    sheet.getColumn(5).numFmt = currency;
  }
  const total = report.totals;
  final.addRows([
    [t('settlement'), 'EUR'],
    [t('income'), formula(sum(names[1], 'B', report.rows.length), total.income)],
    [t('rate'), total.share / 10000],
    [t('driverShare'), formula('ROUND(B2*B3,2)', total.driver)],
    [t('companyShare'), formula('ROUND(B2-B4,2)', total.company)],
    [t('cash'), formula(sum(names[2], 'B', report.rows.length), total.cash)],
    [t('deductions'), formula(sum(names[3], 'E', outgoing.length), total.deductions)],
    [t('credits'), formula(sum(names[4], 'E', incoming.length), total.credits)],
    [t(balanceLabel(total.balance)), formula('ROUND(B4-B6-B7+B8,2)', total.balance)],
  ]);
  summary.addRows([
    ['JOUW DRIVER', 'Smart Settlement Studio'],
    [t('reference'), report.reference],
    [t('generated'), report.created.toISOString()],
    [t('driver'), report.form.driver],
    [t('company'), report.form.company],
    [t('start'), report.form.start],
    [t('end'), report.form.end],
    [t('income'), formula(link(names[5], 'B2'), total.income)],
    [t(balanceLabel(total.balance)), formula(link(names[5], 'B9'), total.balance)],
  ]);
  for (const sheet of book.worksheets) {
    sheet.getColumn(1).width = 38;
    sheet.getColumn(2).width = 40;
    sheet.getColumn(2).numFmt = currency;
    for (const index of [3, 4, 5]) sheet.getColumn(index).width = 19;
    sheet.getRow(1).height = 25;
    sheet.getRow(1).eachCell(cell => {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF122238' } };
      cell.font = { color: { argb: 'FFFFD584' }, bold: true };
    });
  }
  final.getCell('B3').numFmt = '0.00%';
  final.getRow(9).font = { bold: true, color: { argb: 'FF765514' } };

  const bytes = new Uint8Array(await book.xlsx.writeBuffer());
  if (!report.rows.length) return new Blob([bytes], { type: mime });
  const files = unzipSync(bytes);
  const ref = xml(link(names[1], '$A$2:$A$' + (report.rows.length + 1)));
  const values = xml(link(names[1], '$B$2:$B$' + (report.rows.length + 1)));
  const add = (name: string, content: string) => { files[name] = strToU8(declaration + content); };
  add('xl/charts/chart1.xml', `<c:chartSpace xmlns:c="${chart}"><c:chart><c:plotArea><c:layout/><c:pieChart><c:varyColors val="1"/><c:ser><c:idx val="0"/><c:order val="0"/><c:cat><c:strRef><c:f>${ref}</c:f><c:strCache><c:ptCount val="${report.rows.length}"/>${report.rows.map((row, i) => `<c:pt idx="${i}"><c:v>${xml(row.platform)}</c:v></c:pt>`).join('')}</c:strCache></c:strRef></c:cat><c:val><c:numRef><c:f>${values}</c:f><c:numCache><c:formatCode>0.00</c:formatCode><c:ptCount val="${report.rows.length}"/>${report.rows.map((row, i) => `<c:pt idx="${i}"><c:v>${row.net / 100}</c:v></c:pt>`).join('')}</c:numCache></c:numRef></c:val></c:ser></c:pieChart></c:plotArea><c:legend><c:legendPos val="r"/><c:layout/></c:legend><c:plotVisOnly val="1"/></c:chart></c:chartSpace>`);
  add('xl/drawings/drawing1.xml', `<xdr:wsDr xmlns:xdr="${drawing}" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><xdr:oneCellAnchor><xdr:from><xdr:col>0</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>11</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:ext cx="5700000" cy="3200000"/><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="2" name="Platform revenue"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="${chart}"><c:chart xmlns:c="${chart}" xmlns:r="${office}" r:id="rId1"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:oneCellAnchor></xdr:wsDr>`);
  const relations = (kind: string, target: string) => `<Relationships xmlns="${props}/relationships"><Relationship Id="rId1" Type="${office}/${kind}" Target="${target}"/></Relationships>`;
  add('xl/drawings/_rels/drawing1.xml.rels', relations('chart', '../charts/chart1.xml'));
  add('xl/worksheets/_rels/sheet1.xml.rels', relations('drawing', '../drawings/drawing1.xml'));
  files['xl/worksheets/sheet1.xml'] = strToU8(strFromU8(files['xl/worksheets/sheet1.xml']).replace('</worksheet>', `<drawing xmlns:r="${office}" r:id="rId1"/></worksheet>`));
  files['[Content_Types].xml'] = strToU8(strFromU8(files['[Content_Types].xml']).replace('</Types>',
    '<Override PartName="/xl/charts/chart1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/><Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/></Types>'));
  return new Blob([new Uint8Array(zipSync(files))], { type: mime });
}

export async function readStudioWorkbook(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  // Limit both advertised and observed inflated sizes before handing XML to the workbook reader.
  let aggregate = 0, count = 0;
  const bounded = unzipSync(bytes, { filter(entry) {
    aggregate += entry.originalSize;
    if (++count > 300 || aggregate > 18_000_000) throw Error('Workbook exceeds limits');
    if (!/^(?:xl\/[a-zA-Z0-9_./-]+|\[Content_Types\]\.xml|_rels\/\.rels|docProps\/[a-zA-Z0-9_-]+\.xml)$/.test(entry.name) ||
        entry.name.includes('..') || /vbaProject|externalLinks|embeddings|activeX|macrosheets/i.test(entry.name)) throw Error('Unsupported workbook contents');
    return !/\/drawings\/|\/charts\/|\/media\//.test(entry.name);
  } });
  if (!bounded['xl/workbook.xml'] || Object.values(bounded).reduce((size, data) => size + data.length, 0) > 18_000_000) throw Error('Invalid workbook');
  const { Workbook } = await import('exceljs');
  const book = new Workbook();
  await book.xlsx.load(new Uint8Array(zipSync(bounded)).buffer);
  return book.worksheets.slice(0, 20).map(sheet => {
    if (sheet.rowCount > 2000 || sheet.columnCount > 128) throw Error('Worksheet exceeds limits');
    const rows: string[][] = [];
    sheet.eachRow(row => {
      const cells = Array.from({ length: sheet.columnCount }, (_, index) => {
        const value = row.getCell(index + 1).value;
        return typeof value === 'string' || typeof value === 'number' ? String(value).slice(0, 1000) : '';
      });
      rows.push(cells);
    });
    return rows;
  });
}
