"use client";

import { useEffect } from "react";
// The engine (GSAP, ScrollTrigger, Lenis) is imported on demand so none of it
// is part of the first-load bundle.
const loadEngineModule = () => import("@/lib/motion/scroll-engine");

/**
 * Starts the deferred motion core after first paint (idle, or on the first
 * scroll/key intent, whichever comes first) and routes in-page anchor links
 * through it. Renders nothing.
 */
export function MotionEngine() {
  useEffect(() => {
    // Safari has no requestIdleCallback; fall back to a short timeout there.
    const hasIdle = typeof window.requestIdleCallback === "function";
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      void loadEngineModule().then((mod) => mod.loadScrollEngine());
    };

    const idleId = hasIdle
      ? window.requestIdleCallback(start, { timeout: 2500 })
      : undefined;
    const timeoutId = hasIdle ? undefined : setTimeout(start, 1500);
    const intents = ["wheel", "touchstart", "keydown"] as const;
    intents.forEach((type) =>
      window.addEventListener(type, start, { once: true, passive: true })
    );

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      const href = anchor?.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!target) return;

      event.preventDefault();
      start();
      void loadEngineModule().then((mod) => mod.scrollToTarget(target));
      if (window.location.hash !== href) {
        window.history.pushState(null, "", href);
      }
      // Keep keyboard and screen-reader position in step with the scroll.
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    document.addEventListener("click", onClick);

    return () => {
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      intents.forEach((type) => window.removeEventListener(type, start));
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
