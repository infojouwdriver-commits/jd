'use client';

import { useEffect, useRef, useState } from 'react';
import { studioCopy } from '@/lib/settlement-studio-copy';
import { loadStudioLogo, type StudioReport } from '@/lib/settlement-studio-report';

export function SettlementStudioPreview({ report }: { report: StudioReport }) {
  const t = studioCopy(report.locale);
  const target = useRef<HTMLCanvasElement>(null);
  const playhead = useRef(0);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [renderer, setRenderer] = useState<{ draw: (elapsed: number) => void; duration: number }>();

  useEffect(() => {
    let current = true;
    const canvas = target.current;
    playhead.current = 0;
    setReady(false); setPlaying(false); setFailed(false);
    Promise.all([import('@/lib/settlement-studio-motion'), loadStudioLogo()]).then(([module, logo]) => {
      if (!current || !canvas) return;
      const draw = module.createRouteRenderer(canvas, report, logo);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      playhead.current = reduced ? module.motionDuration : 0;
      draw(playhead.current);
      setRenderer({ draw, duration: module.motionDuration });
      setReady(true);
    }).catch(() => { if (current) setFailed(true); });
    return () => { current = false; };
  }, [report]);

  useEffect(() => {
    if (!playing || !ready || !renderer) return;
    let last = performance.now(), frame = 0;
    function tick(now: number) {
      if (!renderer) return;
      playhead.current = Math.min(renderer.duration, playhead.current + (now - last) * speed / 1000);
      last = now;
      renderer.draw(playhead.current);
      if (playhead.current < renderer.duration) frame = requestAnimationFrame(tick);
      else setPlaying(false);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, ready, renderer, speed]);

  return <>
    <canvas className="studio-canvas" ref={target} width={1200} height={675} role="img" aria-label={t('preview')} />
    {failed && <p className="studio-alert" role="status">{t('exportIssue')}</p>}
    <div className="studio-buttons studio-video-controls">
      <button type="button" className="studio-button" disabled={!ready} onClick={() => {
        if (renderer && playhead.current >= renderer.duration) playhead.current = 0;
        setPlaying(!playing);
      }}>{t(playing ? 'pause' : 'play')}</button>
      <button type="button" className="studio-button" disabled={!ready} onClick={() => {
        playhead.current = 0;
        renderer?.draw(0);
        setPlaying(true);
      }}>{t('replay')}</button>
      <label>{t('speed')} <select className="studio-field" value={speed} onChange={event => setSpeed(Number(event.target.value))}>
        {[0.5, 1, 1.5, 2].map(value => <option value={value} key={value}>{value}×</option>)}
      </select></label>
    </div>
  </>;
}
