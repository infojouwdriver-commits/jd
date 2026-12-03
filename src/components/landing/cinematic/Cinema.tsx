"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type MouseEventHandler } from "react";
import type { AppLanguage } from "@/contexts/LanguageContext";
import { kineticStory, type CinematicText } from "./copy";
import type { mountCinema } from "./engine";

export default function Cinema({
  t, locale, onRegister,
}: {
  t: CinematicText;
  locale: AppLanguage;
  onRegister: MouseEventHandler<HTMLButtonElement>;
}) {
  const section = useRef<HTMLElement>(null);
  const controller = useRef<ReturnType<typeof mountCinema>>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 540px)");
    let generation = 0;
    function sync() {
      const current = ++generation;
      controller.current?.dispose();
      controller.current = null;
      setReady(false);
      if (!preference.matches) return;
      void import("./engine").then(({ mountCinema }) => {
        if (current !== generation || !section.current) return;
        controller.current = mountCinema(section.current);
        setPaused(false);
        setReady(true);
      }).catch(() => {
        // The server-rendered story is readable if the motion bundle is unavailable.
      });
    }
    sync();
    preference.addEventListener("change", sync);
    return () => {
      generation++;
      preference.removeEventListener("change", sync);
      controller.current?.dispose();
      controller.current = null;
    };
  }, []);

  function toggleMotion() {
    controller.current?.setPaused(!paused);
    setPaused(!paused);
  }

  return (
    <section ref={section} id="experience" className="jd-cinema jd-kinetic" aria-label={t.experience}>
      <div className="jd-kinetic-stage">
        {kineticStory[locale].map(({ mood, lines, detail }, index) => {
          const Heading = index === 0 ? "h1" : "h2";
          const finale = mood === "future";
          return (
            <article key={mood} className="jd-kinetic-beat" data-mood={mood} id={mood === "accounts" ? "demo-receipt" : undefined}>
              <div className="jd-kinetic-light" aria-hidden="true" />
              <div className="jd-kinetic-copy">
                {finale && (
                  <div className="jd-kinetic-logo" data-drop>
                    <Image src="/cinematic/kinetic-logo.webp" width={80} height={80} unoptimized alt="JOUW DRIVER" />
                  </div>
                )}
                <Heading className="jd-kinetic-title">
                  {lines.map((line) => (
                    <span key={line} data-drop><span className="jd-kinetic-phrase">{line}</span></span>
                  ))}
                </Heading>
                <p className="jd-kinetic-detail" data-drop>{detail}</p>
                {finale && (
                  <div className="jd-kinetic-action" data-drop>
                    <button className="jd-button" type="button" onClick={onRegister}>
                      {t.register} <ArrowUpRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
        <div className="jd-kinetic-orbits" aria-hidden="true">
          <div className="jd-kinetic-orbit"><i /><i /><i /></div>
          <div className="jd-kinetic-orbit jd-kinetic-orbit-near"><i /></div>
        </div>
        <div className="jd-kinetic-controls">
          <a className="jd-kinetic-discover" href="#platform">
            {t.skip} <ArrowDown size={15} aria-hidden="true" />
          </a>
          {ready && (
            <button type="button" className="jd-kinetic-motion" onClick={toggleMotion}>
              {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              {paused ? t.play : t.pause}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
