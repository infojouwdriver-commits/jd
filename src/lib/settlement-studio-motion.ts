import { studioCopy, studioMoney } from './settlement-studio-copy';
import { balanceLabel, loadStudioLogo, type StudioReport } from './settlement-studio-report';

const secondsPerScene = 1.65;
const path = [[80, 455], [252, 391], [434, 457], [650, 337], [890, 371], [1098, 249]];

export function pathScenes(report: StudioReport) {
  const t = studioCopy(report.locale);
  const { totals } = report;
  let running = 0;
  let balance = totals.driver - totals.cash;
  return [
    { title: report.form.driver, note: [report.form.start, report.form.end].filter(Boolean).join(' → '), value: 0 },
    { title: t('income'), note: '', value: totals.income, stops: report.rows.map(row => ({ title: row.platform, value: running += row.net })) },
    { title: t('driverShare'), note: t('companyShare') + ' · ' + studioMoney(report.locale)(totals.company), value: totals.driver },
    { title: t('cash'), note: '− ' + studioMoney(report.locale)(totals.cash), value: balance },
    { title: t('adjustment'), note: '', value: totals.balance, stops: report.items.map(item => {
      balance += (item.credit ? 1 : -1) * item.value;
      return { title: item.title, value: balance };
    }) },
    { title: t(balanceLabel(totals.balance)), note: report.form.driver, value: totals.balance },
  ];
}

export const motionDuration = secondsPerScene * 6;

export function createRouteRenderer(canvas: HTMLCanvasElement, report: StudioReport, logo: HTMLImageElement) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw Error('Canvas unavailable');
  const scenes = pathScenes(report);
  const money = studioMoney(report.locale);
  return (time: number) => {
    const position = Math.min(5.99999, Math.max(0, time / secondsPerScene));
    const index = Math.floor(position);
    const phase = position - index;
    const scene = scenes[index];
    const stops = scene.stops ?? [];
    const stopIndex = Math.min(stops.length - 1, Math.floor(phase * stops.length));
    const stop = stops[stopIndex];
    const value = stop?.value ?? scene.value;
    const last = stops[stopIndex - 1]?.value ?? scenes[index - 1]?.value ?? 0;
    const interval = stops.length ? phase * stops.length - stopIndex : phase;
    const current = index === 5 ? value : Math.round(last + (value - last) * Math.min(1, interval * 2.4));
    const at = Math.min(5, (position / 5.55) * 5);
    const routeIndex = Math.min(4, Math.floor(at));
    const [x0, y0] = path[routeIndex];
    const [x1, y1] = path[routeIndex + 1];
    const x = x0 + (x1 - x0) * (at - routeIndex);
    const y = y0 + (y1 - y0) * (at - routeIndex);
    ctx.setTransform(canvas.width / 1200, 0, 0, canvas.height / 675, 0, 0);
    const sky = ctx.createLinearGradient(0, 0, 0, 675);
    sky.addColorStop(0, '#0c182b');
    sky.addColorStop(1, '#07101e');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1200, 675);
    ctx.strokeStyle = '#29445b';
    ctx.lineWidth = 2;
    for (let i = -600; i < 1800; i += 83) {
      ctx.beginPath();
      ctx.moveTo(600 + (i - 600) * 0.26, 248);
      ctx.lineTo(i, 675);
      ctx.stroke();
    }
    for (const line of [262, 280, 307, 345, 395, 460, 546, 650]) {
      ctx.beginPath(); ctx.moveTo(0, line); ctx.lineTo(1200, line); ctx.stroke();
    }
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (const [px, py] of path) ctx.lineTo(px, py);
    ctx.strokeStyle = '#2c3c4e';
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.beginPath();
    for (const [px, py] of path.slice(0, routeIndex + 1)) ctx.lineTo(px, py);
    ctx.lineTo(x, y);
    ctx.strokeStyle = '#e8b866';
    ctx.lineWidth = 8;
    ctx.shadowBlur = 18;
    ctx.shadowColor = '#fabc60';
    ctx.stroke();
    ctx.shadowBlur = 0;
    for (const [i, [px, py]] of path.entries()) {
      ctx.beginPath(); ctx.arc(px, py, i <= index ? 9 : 6, 0, Math.PI * 2);
      ctx.fillStyle = i <= index ? '#ffe4a8' : '#58718a'; ctx.fill();
    }
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
    ctx.fillStyle = '#0a1424';
    ctx.strokeStyle = '#fff2ca';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-23, -12, 46, 24, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#467d9a'; ctx.fillRect(-5, -8, 13, 16);
    ctx.fillStyle = '#ffdb91'; ctx.fillRect(18, -8, 5, 5); ctx.fillRect(18, 3, 5, 5);
    ctx.restore();
    ctx.fillStyle = '#0c182b';
    ctx.fillRect(0, 520, 1200, 155);
    const rtl = report.locale === 'ar';
    ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = 'start';
    ctx.fillStyle = '#f7e5bf';
    ctx.font = '700 43px system-ui, sans-serif';
    ctx.fillText(stop?.title || scene.title || 'JOUW DRIVER', rtl ? 1150 : 50, 580, 635);
    ctx.fillStyle = '#c9d6e5';
    ctx.font = '28px system-ui, sans-serif';
    ctx.fillText(scene.note, rtl ? 1150 : 50, 626, 635);
    ctx.direction = 'ltr'; ctx.textAlign = rtl ? 'left' : 'right';
    ctx.fillStyle = current < 0 ? '#ffb8ae' : '#ffd584';
    ctx.font = 'bold 61px system-ui, sans-serif';
    if (index > 0) ctx.fillText(money(current), rtl ? 50 : 1150, 609, 440);
    ctx.drawImage(logo, 46, 38, 67, 67);
    ctx.textAlign = 'left'; ctx.fillStyle = '#f4e3bf';
    ctx.font = '700 26px system-ui, sans-serif';
    ctx.fillText('JOUW DRIVER', 135, 71);
    ctx.fillStyle = '#a8bbce'; ctx.font = '17px system-ui, sans-serif';
    ctx.fillText('FUTURISTIC FINANCIAL ROUTE', 135, 101);
    ctx.fillStyle = '#293c51'; ctx.fillRect(50, 493, 1100, 3);
    ctx.fillStyle = '#e9bc72'; ctx.fillRect(50, 493, 1100 * Math.min(1, time / motionDuration), 3);
  };
}

export async function makeRouteGif(report: StudioReport, logo: HTMLImageElement) {
  const { GIFEncoder, quantize, applyPalette } = await import('gifenc');
  const canvas = document.createElement('canvas');
  canvas.width = 600; canvas.height = 338;
  const draw = createRouteRenderer(canvas, report, logo);
  const ctx = canvas.getContext('2d')!;
  const encoder = GIFEncoder();
  const frames = Math.ceil(motionDuration * 8);
  for (let i = 0; i <= frames; i++) {
    draw(motionDuration * (i / frames));
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const colors = quantize(data, 128);
    encoder.writeFrame(applyPalette(data, colors), canvas.width, canvas.height, { palette: colors, delay: 125, repeat: -1 });
    if (i % 8 === 0) await new Promise(resolve => setTimeout(resolve, 0));
  }
  encoder.finish();
  return { gif: new Blob([new Uint8Array(encoder.bytes())], { type: 'image/gif' }), poster: canvas.toDataURL('image/png') };
}

export async function makeRouteVideo(report: StudioReport, logo?: HTMLImageElement) {
  const { BufferTarget, CanvasSource, Mp4OutputFormat, Output, Input, MP4, BlobSource, canEncodeVideo } = await import('mediabunny');
  const width = 3840, height = 2160, fps = 30, bitrate = 12_000_000;
  const options = { width, height, bitrate, frameRate: fps };
  const supported = await Promise.all((['avc', 'vp9', 'av1'] as const).map(async codec =>
    await canEncodeVideo(codec, options) ? codec : null));
  const codec = supported.find(item => item !== null);
  if (!codec) throw Error('4K MP4 encoder unavailable');
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const draw = createRouteRenderer(canvas, report, logo || await loadStudioLogo());
  const target = new BufferTarget();
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target });
  const source = new CanvasSource(canvas, { codec, bitrate, latencyMode: 'realtime' });
  output.addVideoTrack(source, { frameRate: fps });
  await output.start();
  try {
    const count = Math.ceil(motionDuration * fps);
    for (let i = 0; i < count; i++) {
      draw(motionDuration * (i / (count - 1)));
      await source.add(i / fps, 1 / fps);
    }
    source.close();
    await output.finalize();
  } catch (error) {
    await output.cancel();
    throw error;
  }
  if (!target.buffer) throw Error('MP4 encoding failed');
  const blob = new Blob([target.buffer], { type: 'video/mp4' });
  const input = new Input({ formats: [MP4], source: new BlobSource(blob) });
  try {
    const video = await input.getPrimaryVideoTrack();
    if (!video || await video.getCodedWidth() !== width || await video?.getCodedHeight() !== height ||
        await video.getDisplayWidth() !== width || await video.getDisplayHeight() !== height) throw Error('Unexpected video dimensions');
  } finally { input.dispose(); }
  return blob;
}
