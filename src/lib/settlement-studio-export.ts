import { studioCopy, studioMoney } from './settlement-studio-copy';
import { balanceLabel, blobDataUrl, loadStudioLogo, reportName, studioLogo, summaryLabels, type StudioReport } from './settlement-studio-report';

export type StudioFormat = 'pdf' | 'html' | 'xlsx' | 'csv' | 'gif' | 'mp4' | 'zip';
export const reportFormats: StudioFormat[] = ['pdf', 'html', 'xlsx', 'mp4', 'gif', 'csv', 'zip'];

export async function makeStudioPdf(report: StudioReport, logo: HTMLImageElement) {
  const { jsPDF } = await import('jspdf');
  const t = studioCopy(report.locale), money = studioMoney(report.locale);
  const rtl = report.locale === 'ar';
  const page = document.createElement('canvas');
  page.width = 1240; page.height = 1754;
  const ctx = page.getContext('2d');
  if (!ctx) throw Error('Canvas unavailable');
  const pdf = new jsPDF({ format: 'a4', unit: 'mm', compress: true });
  const nav = '#122238', gold = '#e9bd73', ink = '#18263a';
  let y = 0, pageNumber = 0;
  const left = 74, right = 1166;
  function rect(x: number, top: number, w: number, h: number, color: string) {
    ctx!.fillStyle = color; ctx!.fillRect(x, top, w, h);
  }
  function text(value: string, x: number, top: number, { size = 25, color = ink, bold = false, direction = rtl, align = rtl ? 'right' : 'left', width = 1050 } = {}) {
    ctx!.font = (bold ? '700 ' : '400 ') + size + 'px "Noto Sans Arabic", Arial, sans-serif';
    ctx!.direction = direction ? 'rtl' : 'ltr';
    ctx!.textAlign = align as CanvasTextAlign;
    ctx!.fillStyle = color;
    ctx!.textBaseline = 'middle';
    ctx!.fillText(value, x, top, width);
  }
  function begin() {
    pageNumber++;
    rect(0, 0, 1240, 1754, '#ffffff');
    rect(0, 0, 1240, 192, nav); rect(0, 192, 1240, 6, gold);
    ctx!.drawImage(logo, left, 42, 75, 75);
    text('JOUW DRIVER', 172, 65, { color: gold, bold: true, direction: false, align: 'left', size: 31 });
    text('SMART SETTLEMENT STUDIO', 172, 109, { color: '#ffffff', direction: false, align: 'left', size: 21 });
    text(t('summary'), rtl ? right : left, 153, { size: 36, color: '#ffffff', bold: true });
    y = 229;
  }
  function finish() {
    rect(left, 1669, right - left, 2, '#c6d1de');
    text(report.reference, left, 1705, { direction: false, align: 'left', size: 19 });
    text(String(pageNumber), right, 1705, { direction: false, align: 'right', size: 23 });
    if (pageNumber > 1) pdf.addPage();
    pdf.addImage(page.toDataURL('image/jpeg', 0.96), 'JPEG', 0, 0, 210, 297);
  }
  function room(height: number) {
    if (y + height > 1635) { finish(); begin(); }
  }
  function line(label: string, value: string, sub = '', strong = false) {
    room(54);
    rect(left, y, right-left, 51, strong ? '#e6edf5' : '#f5f7fb');
    text(label, rtl ? right - 16 : left + 16, y + 26, { width: sub ? 455 : 690, bold: strong });
    if (sub) text(sub, rtl ? left + 430 : right - 430, y + 26, { direction: false, align: rtl ? 'left' : 'right', width: 290 });
    text(value, rtl ? left + 16 : right - 16, y + 26, { direction: false, align: rtl ? 'left' : 'right', width: 400, bold: strong });
    y += 55;
  }
  function heading(label: string) {
    room(118);
    text(label, rtl ? right : left, y + 30, { size: 32, bold: true });
    y += 59;
  }
  begin();
  line(t('driver'), report.form.driver);
  if (report.form.company) line(t('company'), report.form.company);
  if (report.form.start || report.form.end) line(t('start') + ' / ' + t('end'), [report.form.start, report.form.end].filter(Boolean).join(' → '));
  line(t('generated'), new Intl.DateTimeFormat(report.locale === 'nl' ? 'nl-BE' : 'fr-BE', { timeZone: 'Europe/Brussels' }).format(report.created));
  heading(t('summary'));
  for (const [key, label] of summaryLabels) line(t(label), money(report.totals[key]));
  line(t('rate'), report.totals.share / 100 + '% / ' + (10000 - report.totals.share) / 100 + '%');
  line(t(balanceLabel(report.totals.balance)), money(report.totals.balance), '', true);
  heading(t('details'));
  line(t('platform'), t('cash'), t('net'), true);
  for (const row of report.rows) {
    line(row.platform, money(row.cash), money(row.net));
    if (report.totals.income > 0) rect(rtl ? right - (right-left)*row.net/report.totals.income : left, y-5, (right-left)*row.net/report.totals.income, 4, '#b7822d');
  }
  if (report.items.length) {
    heading(t('adjustment'));
    for (const item of report.items) line(item.title, money(item.credit ? item.value : -item.value), money(item.amount) + (item.relief ? ' − ' + money(item.relief) : '') + ' · ' + item.rate / 100 + '%');
  }
  finish();
  return pdf.output('blob');
}

const escape = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);

async function makeStudioHtml(report: StudioReport, gif: Blob, poster: string, video?: Blob) {
  const t = studioCopy(report.locale), money = studioMoney(report.locale);
  const [logo, animation, mp4] = await Promise.all([
    fetch(studioLogo).then(response => { if (!response.ok) throw Error('Logo unavailable'); return response.blob(); }).then(blobDataUrl),
    blobDataUrl(gif), video ? blobDataUrl(video) : undefined,
  ]);
  const cells = (data: string[]) => data.map((item, index) => index ? '<td><bdi>' + escape(item) + '</bdi></td>' : '<th scope="row">' + escape(item) + '</th>').join('');
  const table = (data: string[][]) => '<table>' + data.map(row => '<tr>' + cells(row) + '</tr>').join('') + '</table>';
  const total = report.totals;
  const split = [t('driverShare'), t('companyShare')];
  const body = `<!doctype html><html lang="${report.locale}" dir="${report.locale === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; media-src data:;"><title>JOUW DRIVER · ${escape(t('summary'))}</title><style>
  *{box-sizing:border-box}body{margin:0;background:#0b1525;color:#f7f4ed;font:17px/1.55 system-ui,sans-serif}main{max-width:1050px;margin:auto;padding:20px}header,.panel{padding:clamp(16px,4vw,36px);background:#122238;border:1px solid #405572;border-radius:20px;margin-block:16px}header img{width:55px;vertical-align:middle;margin-inline-end:12px}h1{font-size:clamp(24px,5vw,53px);margin:14px 0;overflow-wrap:anywhere}h2{font-size:1.2em}.total{font-size:clamp(30px,7vw,65px);font-weight:bold;color:#f9ce83;display:block}.meta{color:#c6d3e2;overflow-wrap:anywhere}img,video{max-width:100%}.stage img,.stage video{display:block;width:100%;aspect-ratio:16/9;object-fit:contain;background:#081020}.stage{overflow:hidden;border-radius:12px}.js{display:none}button{font:inherit;margin:8px 0;padding:9px 16px;min-height:44px;background:#f9ce83;border:0;border-radius:8px;cursor:pointer;color:#122238}table{width:100%;border-collapse:collapse;table-layout:auto}th,td{text-align:start;overflow-wrap:anywhere;padding:10px 5px;border-bottom:1px solid #435876}td{text-align:end}.bar{height:8px;border-radius:6px;background:#e6b96b;display:block;margin:4px 0}summary{cursor:pointer;min-height:44px;padding-block:9px}progress{width:100%;accent-color:#e6b96b}bdi{font-variant-numeric:tabular-nums}@media print{body,.panel,header{background:#fff;color:#122238}.meta,.total{color:#122238}.stage,button{display:none!important}.panel,header{border:0;padding:0}details{display:block}}
  </style></head><body><main><header><img src="${logo}" alt=""> <b>JOUW DRIVER</b><div class="meta">SMART SETTLEMENT STUDIO</div><h1>${escape(report.form.driver)}</h1><p class="meta">${escape([report.form.company, report.form.start, report.form.end].filter(Boolean).join(' · '))}</p><p>${t(balanceLabel(total.balance))}<bdi class="total">${money(total.balance)}</bdi></p><p class="meta">${t('reference')} · <bdi>${report.reference}</bdi> · ${t('generated')} · <bdi>${report.created.toISOString().slice(0, 10)}</bdi></p></header>
  <section class="panel"><h2>${t('preview')}</h2><div class="stage" id="stage"><picture id="gif"><source media="(prefers-reduced-motion: reduce)" srcset="${poster}"><img alt="${t('preview')}" id="animation" src="${animation}"></picture></div>
  <button class="js" id="replay">${t('replay')}</button> ${mp4 ? `<button class="js" id="video">${t('exportVideo')}</button><template id="mp4"><video controls playsinline preload="none" poster="${poster}" src="${mp4}"></video></template>` : ''} <button class="js" id="print">${t('print')}</button></section>
  <section class="panel"><h2>${t('summary')}</h2>${table(summaryLabels.map(([key, label]) => [t(label), money(total[key])]))}
  <details open><summary>${t('rate')} · ${total.share / 100}% / ${(10000 - total.share) / 100}%</summary><label>${split[0]}<progress max="10000" value="${total.share}"></progress></label></details></section>
  <section class="panel"><h2>${t('details')}</h2><details open><summary>${t('net')} / ${t('cash')}</summary>${table(report.rows.map(row => [row.platform, money(row.net), money(row.cash)]))}${report.rows.map(row => `<label>${escape(row.platform)}<progress max="${total.income || 1}" value="${row.net}"></progress></label>`).join('')}</details></section>
  <section class="panel"><h2>${t('adjustment')}</h2><details open><summary>${t('description')}</summary>${table(report.items.map(item => [item.title, money(item.amount) + ' · ' + item.rate / 100 + '%', money(item.credit ? item.value : -item.value)]))}</details></section>
  </main><script>
  const stage=document.getElementById('stage'), picture=document.getElementById('gif'), original=document.getElementById('animation').src, replay=document.getElementById('replay'), videoButton=document.getElementById('video');
  document.querySelectorAll('button.js').forEach(button=>button.style.display='inline-block');
  replay.addEventListener('click',()=>{const replacement=picture.cloneNode(true),img=replacement.querySelector('img');img.removeAttribute('src');stage.replaceChildren(replacement);requestAnimationFrame(()=>{img.src=original;});});
  if(videoButton) videoButton.addEventListener('click',()=>{const video=document.getElementById('mp4').content.firstElementChild.cloneNode(true);stage.replaceChildren(video);video.play().catch(()=>{});});
  document.getElementById('print').addEventListener('click',()=>window.print());
  </script></body></html>`;
  return new Blob([body], { type: 'text/html;charset=utf-8' });
}

export function makeStudioCsv(report: StudioReport) {
  const t = studioCopy(report.locale);
  const safe = (value: string | number) => '"' + (
    typeof value === 'string' && /^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(value) ? "'" + value : String(value)
  ).replaceAll('"', '""') + '"';
  const rows = [
    [t('reference'), report.reference], [t('driver'), report.form.driver], [t('company'), report.form.company],
    [t('start'), report.form.start], [t('end'), report.form.end],
    [t('platform'), t('net'), t('cash')], ...report.rows.map(row => [row.platform, row.net / 100, row.cash / 100]),
    [t('adjustment'), t('amount'), t('relief'), '%', t('rate')],
    ...report.items.map(item => [item.title, item.amount / 100, item.relief / 100, item.rate / 100, (item.credit ? item.value : -item.value) / 100]),
    ...summaryLabels.map(([key, label]) => [t(label), report.totals[key] / 100]),
    [t(balanceLabel(report.totals.balance)), report.totals.balance / 100],
  ];
  return new Blob(['\ufeff' + rows.map(row => row.map(safe).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
}

export async function exportStudio(report: StudioReport, formats: StudioFormat[], withVideo = false) {
  const zip = formats.includes('zip');
  const requested = new Set(zip ? reportFormats.filter(format => format !== 'zip') : formats);
  const files: File[] = [];
  const add = (format: StudioFormat, blob: Blob) => files.push(new File([blob], reportName + '.' + format, { type: blob.type }));
  const logo = requested.has('pdf') || requested.has('html') || requested.has('gif') || requested.has('mp4') ? await loadStudioLogo() : undefined;
  if (requested.has('pdf')) add('pdf', await makeStudioPdf(report, logo!));
  if (requested.has('csv')) add('csv', makeStudioCsv(report));
  if (requested.has('xlsx')) add('xlsx', await (await import('./settlement-studio-spreadsheet')).makeStudioWorkbook(report));
  if (requested.has('html') || requested.has('gif') || requested.has('mp4')) {
    const { makeRouteVideo, makeRouteGif } = await import('./settlement-studio-motion');
    const video = requested.has('mp4') || (requested.has('html') && withVideo) ? await makeRouteVideo(report, logo!) : undefined;
    if (requested.has('mp4') && video) add('mp4', video);
    if (requested.has('gif') || requested.has('html')) {
      const { gif, poster } = await makeRouteGif(report, logo!);
      if (requested.has('gif')) add('gif', gif);
      if (requested.has('html')) add('html', await makeStudioHtml(report, gif, poster, video));
    }
  }
  if (!zip) return files;
  const { zipSync } = await import('fflate');
  const parts = Object.fromEntries(await Promise.all(files.map(async file => [file.name, new Uint8Array(await file.arrayBuffer())])));
  return [new File([new Uint8Array(zipSync(parts, { level: 0 }))], reportName + '.zip', { type: 'application/zip' })];
}

export function downloadFile(file: File) {
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url; link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
