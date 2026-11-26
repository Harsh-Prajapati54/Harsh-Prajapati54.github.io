"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Provides global Motion reduced-motion coordination and native anchor
 * navigation without hijacking wheel scrolling.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    const handleHashClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const section = document.querySelector(href);
      if (section) {
        event.preventDefault();
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        section.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "start",
        });
        if (window.location.hash !== href) {
          window.history.pushState(null, "", href);
        }
      }
    };

    document.addEventListener("click", handleHashClick);
    return () => document.removeEventListener("click", handleHashClick);
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
