"use client";

import type Lenis from "lenis";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import type { SplitText as SplitTextType } from "gsap/SplitText";
import { gsap } from "./gsap";
import { MQ } from "./tokens";

export interface ScrollEngine {
  ScrollTrigger: typeof ScrollTriggerType;
  SplitText: typeof SplitTextType;
  /** Present only on desktop with a fine pointer and motion allowed. */
  lenis: Lenis | null;
}

let enginePromise: Promise<ScrollEngine> | null = null;

/**
 * Loads the deferred motion core (ScrollTrigger, SplitText and, on desktop,
 * Lenis) once, after first paint. Sections await this before building any
 * scroll-driven animation, so none of it is in the initial bundle.
 */
export function loadScrollEngine(): Promise<ScrollEngine> {
  if (enginePromise) return enginePromise;

  enginePromise = (async () => {
    const [{ ScrollTrigger }, { SplitText }] = await Promise.all([
      import("gsap/ScrollTrigger"),
      import("gsap/SplitText"),
    ]);
    gsap.registerPlugin(ScrollTrigger, SplitText);

    let lenis: Lenis | null = null;
    const smoothQuery = window.matchMedia(MQ.desktop);

    const startLenis = async () => {
      if (lenis || !smoothQuery.matches) return;
      const { default: LenisCtor } = await import("lenis");
      lenis = new LenisCtor({ lerp: 0.1, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tickLenis);
      gsap.ticker.lagSmoothing(0);
      engine.lenis = lenis;
    };

    const stopLenis = () => {
      if (!lenis) return;
      gsap.ticker.remove(tickLenis);
      lenis.destroy();
      lenis = null;
      engine.lenis = null;
    };

    function tickLenis(time: number) {
      lenis?.raf(time * 1000);
    }

    const engine: ScrollEngine = { ScrollTrigger, SplitText, lenis: null };
    await startLenis();

    // Turn smoothing on or off live when the pointer type, width or the
    // reduced-motion preference changes.
    smoothQuery.addEventListener("change", () => {
      if (smoothQuery.matches) void startLenis();
      else stopLenis();
    });

    // Measure again once web fonts and images have settled, so pinned and
    // scrubbed sections start at the right positions.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    if (document.readyState !== "complete") {
      window.addEventListener("load", () => ScrollTrigger.refresh(), {
        once: true,
      });
    }

    return engine;
  })();

  return enginePromise;
}

/** Scrolls to an element through Lenis when it is running, natively otherwise. */
export async function scrollToTarget(target: HTMLElement, offset = -88) {
  const reduce = window.matchMedia(MQ.reduce).matches;
  const engine = enginePromise ? await enginePromise : null;
  if (engine?.lenis && !reduce) {
    // Distance-based smoothing (same lerp as wheel scrolling), no fixed duration.
    engine.lenis.scrollTo(target, { offset });
    return;
  }
  const top = target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}
