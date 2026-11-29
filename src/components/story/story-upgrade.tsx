"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { Beat } from "@/data/how-i-build-geometry";
import { MQ } from "@/lib/motion/tokens";

const StoryMotion = dynamic(() => import("@/components/story/story-motion"), {
  ssr: false,
});

/**
 * Loads the pinned story when the section is about 1.5 screens away, unless
 * reduced motion is on. Until it is ready the static beats stay visible.
 */
export function StoryUpgrade({ beats }: { beats: Beat[] }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const section = hostRef.current?.closest("section");
    if (!section || window.matchMedia(MQ.reduce).matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px 150% 0px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = hostRef.current?.closest("section");
    if (!section || !ready) return;
    section.dataset.storyMode = "motion";
    // The static beats just left the layout; re-measure every trigger.
    requestAnimationFrame(() => {
      void import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => ScrollTrigger.refresh());
    });
  }, [ready]);

  const handleReady = useCallback(() => setReady(true), []);

  return (
    <div ref={hostRef}>
      {load ? <StoryMotion beats={beats} onReady={handleReady} /> : null}
    </div>
  );
}
