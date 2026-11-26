"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

interface NumberTickerProps {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}

function formatMetric(value: number, decimals: number, suffix: string): string {
  return (
    value.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }) + suffix
  );
}

/**
 * Animated monospace metric ticker inspired by 21st.dev / Magic UI.
 * Animates once when entering the viewport and respects `prefers-reduced-motion`.
 */
export function NumberTicker({
  value,
  decimals = 0,
  suffix = "",
  className = "",
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState<string>(() =>
    formatMetric(value, decimals, suffix)
  );
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      return;
    }

    const durationMs = 480;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      // Fast cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplay(formatMetric(current, decimals, suffix));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(formatMetric(value, decimals, suffix));
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, decimals, suffix]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}
