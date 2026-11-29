"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { DUR, EASE, MQ } from "@/lib/motion/tokens";

interface RevealHeadingProps {
  as?: "h2" | "h3";
  className?: string;
  children: ReactNode;
}

/**
 * Section heading whose lines rise out of masks the first time it reaches 85%
 * of the viewport. Headings already on screen when the engine loads are left
 * alone, so nothing visible ever hides and reappears. Reduced motion: static.
 */
export function RevealHeading({ as = "h2", className, children }: RevealHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia(MQ.reduce).matches) return;
    let disposed = false;
    let revert = () => {};

    void Promise.all([
      import("@/lib/motion/scroll-engine").then((mod) => mod.loadScrollEngine()),
      import("@/lib/motion/gsap"),
    ]).then(([{ SplitText }, { gsap }]) => {
      if (disposed) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;

      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 100,
            duration: DUR.slow,
            ease: EASE.out,
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }),
      });
      revert = () => split.revert();
    });

    return () => {
      disposed = true;
      revert();
    };
  }, []);

  const Tag = as;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
