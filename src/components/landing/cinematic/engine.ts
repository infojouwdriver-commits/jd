import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function mountCinema(section: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);
  const stage = section.querySelector<HTMLElement>(".jd-kinetic-stage")!;
  const skip = section.querySelector<HTMLAnchorElement>(".jd-kinetic-discover")!;
  const beats = Array.from(stage.querySelectorAll<HTMLElement>(".jd-kinetic-beat"), (article) => ({
    article,
    copy: article.querySelector<HTMLElement>(".jd-kinetic-copy")!,
    drops: Array.from(article.querySelectorAll<HTMLElement>("[data-drop]")),
  }));
  let active = -1;
  let paused = false;
  let inView = false;
  let transition: gsap.core.Timeline | undefined;

  function syncMotion() {
    const playing = inView && !document.hidden && !paused;
    section.dataset.motion = playing ? "playing" : "paused";
    if (paused) transition?.progress(1);
    else transition?.paused(!playing);
  }

  function show(index: number, animate: boolean) {
    if (index === active) return;
    const outgoing = beats[active];
    const incoming = beats[index];
    transition?.progress(1).kill();
    active = index;

    for (const beat of beats) {
      const selected = beat === incoming;
      beat.article.toggleAttribute("data-active", selected);
      if (!selected && beat.article.contains(document.activeElement)) {
        skip.focus({ preventScroll: true });
      }
      beat.article.inert = !selected;
      gsap.set(beat.article, { autoAlpha: selected || (animate && beat === outgoing) ? 1 : 0 });
    }
    gsap.set(incoming.article, { zIndex: outgoing ? 1 : 2 });
    gsap.set(incoming.copy, { opacity: 1 });
    if (outgoing) gsap.set(outgoing.article, { zIndex: 2 });

    if (animate) {
      transition = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (outgoing) {
        transition
          .to(outgoing.drops, { y: 92, opacity: 0, stagger: 0.035, duration: 0.36, ease: "power2.in" }, 0)
          .to(outgoing.article, { autoAlpha: 0, duration: 0.76 }, 0)
          .set(incoming.article, { zIndex: 2 });
      }
      transition.fromTo(incoming.drops, { y: outgoing ? -96 : -58, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.62, stagger: 0.075, clearProps: "transform,opacity",
      }, outgoing ? 0.09 : 0);
    }
    syncMotion();
  }

  section.dataset.kinetic = "true";
  const setVisibility = ([entry]: IntersectionObserverEntry[]) => {
    inView = entry.isIntersecting;
    syncMotion();
  };
  const observer = new IntersectionObserver(setVisibility);
  observer.observe(stage);
  document.addEventListener("visibilitychange", syncMotion);

  const update = (trigger: ScrollTrigger) => {
    const index = Math.min(beats.length - 1, Math.floor(trigger.progress * beats.length));
    show(index, !paused && !document.hidden && (inView || (active === -1 && index === 0)));
  };
  const story = ScrollTrigger.create({
    trigger: section,
    start: () => `top top+=${parseFloat(getComputedStyle(stage).top)}`,
    end: () => `bottom top+=${parseFloat(getComputedStyle(stage).top) + stage.offsetHeight}`,
    onUpdate: update,
    onRefresh: update,
  });
  update(story);

  // The published receipt artwork links to this anchor.
  function followReceiptLink() {
    if (location.hash === "#demo-receipt") {
      const accountIndex = beats.findIndex(({ article }) => article.id === "demo-receipt");
      window.scrollTo({ top: story.start + (story.end - story.start) * (accountIndex + 0.35) / beats.length, behavior: "instant" });
    }
  }
  followReceiptLink();
  window.addEventListener("hashchange", followReceiptLink);

  return {
    setPaused(value: boolean) {
      paused = value;
      syncMotion();
    },
    dispose() {
      story.kill();
      transition?.kill();
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncMotion);
      window.removeEventListener("hashchange", followReceiptLink);
      delete section.dataset.kinetic;
      delete section.dataset.motion;
      for (const { article, copy, drops } of beats) {
        article.inert = false;
        article.removeAttribute("data-active");
        gsap.set([article, copy, ...drops], { clearProps: "all" });
      }
    },
  };
}
