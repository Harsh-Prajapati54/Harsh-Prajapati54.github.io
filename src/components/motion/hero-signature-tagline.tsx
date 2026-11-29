"use client";

import { useEffect, useMemo, useRef, useState } from "react";
type Timeline = ReturnType<typeof import("gsap").gsap.timeline>;
import { EASE } from "@/lib/motion/tokens";
import {
  useActiveViewport,
  usePrefersReducedMotion,
} from "@/lib/motion-utils";
import { cn } from "@/lib/utils";

interface HeroSignatureTaglineProps {
  text: string;
  className?: string;
}

interface ArcSegment {
  id: string;
  d: string;
  length: number;
  targetIndex: number;
  isPrimary: boolean;
}

const SESSION_KEY = "hp_hero_signature_seen";

function tokenizePreservingSpacing(text: string): string[] {
  const words = text.split(" ");
  const tokens: string[] = [];
  for (let i = 0; i < words.length; i += 2) {
    const pair = words.slice(i, i + 2).join(" ");
    const hasTrailingSpace = i + 2 < words.length;
    tokens.push(hasTrailingSpace ? `${pair} ` : pair);
  }
  return tokens;
}

/**
 * Hero Signature Animation (One Hero Moment Only):
 * Reveals the hero tagline token by token while thin causal attention arcs draw
 * backward from each newly revealed token to earlier tokens (~2.5s total),
 * then fades cleanly into the final settled text.
 *
 * - Main heading remains untouched for instant LCP.
 * - Real tagline text is in the DOM from first paint.
 * - Plays once per session; skippable immediately on any click or keypress.
 * - Shows final line immediately under `prefers-reduced-motion: reduce`.
 */
export function HeroSignatureTagline({
  text,
  className,
}: HeroSignatureTaglineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const tokenRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const timelineRef = useRef<Timeline | null>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const isActiveViewport = useActiveViewport(containerRef);

  const [phase, setPhase] = useState<"idle" | "playing" | "settled">("idle");
  const [arcs, setArcs] = useState<ArcSegment[]>([]);

  const tokens = useMemo(() => tokenizePreservingSpacing(text), [text]);
  const isPlaying = phase === "playing" && !prefersReducedMotion;

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (prefersReducedMotion) {
        setPhase("settled");
        return;
      }

      try {
        if (sessionStorage.getItem(SESSION_KEY) === "1") {
          setPhase("settled");
          return;
        }
      } catch {
        // Proceed if sessionStorage is unavailable
      }

      setPhase("playing");
    });

    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  // Pause/resume GSAP timeline when offscreen or browser tab hidden
  useEffect(() => {
    const tl = timelineRef.current;
    if (!tl || !isPlaying) return;
    if (isActiveViewport) {
      tl.resume();
    } else {
      tl.pause();
    }
  }, [isActiveViewport, isPlaying]);

  // Step A: Register skip listeners & measure token coordinates to build causal arcs
  useEffect(() => {
    if (!isPlaying) return;

    const container = containerRef.current;
    if (!container) return;

    const markSeen = () => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors
      }
    };

    const handleSkip = () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
        timelineRef.current = null;
      }
      markSeen();
      setPhase("settled");
    };

    window.addEventListener("pointerdown", handleSkip, {
      capture: true,
      passive: true,
    });
    window.addEventListener("keydown", handleSkip, {
      capture: true,
      passive: true,
    });

    const rafId = requestAnimationFrame(() => {
      const containerRect = container.getBoundingClientRect();
      const positions = tokenRefs.current.map((span) => {
        if (!span) return null;
        const rect = span.getBoundingClientRect();
        return {
          cx: rect.left - containerRect.left + rect.width * 0.5,
          topY: rect.top - containerRect.top,
        };
      });

      const computedArcs: ArcSegment[] = [];
      for (let i = 1; i < tokens.length; i++) {
        const curr = positions[i];
        if (!curr) continue;

        const predecessors = i >= 3 ? [i - 1, i - 3] : [i - 1];
        predecessors.forEach((prevIdx, pRank) => {
          const prev = positions[prevIdx];
          if (!prev) return;

          const startX = curr.cx;
          const startY = curr.topY + 2;
          const endX = prev.cx;
          const endY = prev.topY + 2;

          const sameLine = Math.abs(startY - endY) < 12;
          const dx = Math.abs(startX - endX);
          const arcLift = sameLine
            ? Math.min(24, Math.max(10, dx * 0.14))
            : 14 + pRank * 6;
          const midX = (startX + endX) * 0.5;
          const ctrlY = Math.min(startY, endY) - arcLift;

          const d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${midX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
          const approxLen = Math.hypot(startX - endX, startY - endY) * 1.18 + 8;

          computedArcs.push({
            id: `arc-${i}-${prevIdx}`,
            d,
            length: Math.ceil(approxLen),
            targetIndex: i,
            isPrimary: pRank === 0,
          });
        });
      }

      setArcs(computedArcs);
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointerdown", handleSkip, { capture: true });
      window.removeEventListener("keydown", handleSkip, { capture: true });
      if (timelineRef.current) {
        timelineRef.current.kill();
        timelineRef.current = null;
      }
    };
  }, [isPlaying, tokens.length]);

  // Step B: Once arc paths are mounted in SVG, run the ~2.5s token + arc timeline
  useEffect(() => {
    if (!isPlaying || arcs.length === 0) return;

    const tokenEls = tokenRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );
    const svgEl = svgRef.current;
    const arcEls = svgEl
      ? Array.from(svgEl.querySelectorAll<SVGPathElement>("[data-causal-arc]"))
      : [];

    if (tokenEls.length === 0) return;

    let tl: Timeline | null = null;
    let cancelled = false;
    // GSAP loads after hydration so it stays out of the first-load bundle.
    void import("@/lib/motion/gsap").then(({ gsap }) => {
    if (cancelled) return;
    const timeline = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          // Ignore storage errors
        }
        setPhase("settled");
        timelineRef.current = null;
      },
    });
    tl = timeline;
    timelineRef.current = timeline;

    gsap.set(tokenEls, { opacity: 0.14, y: 3 });

    const stepInterval = 1.6 / Math.max(1, tokenEls.length);

    tokenEls.forEach((el, idx) => {
      const startAt = idx * stepInterval;
      timeline.to(
        el,
        {
          opacity: 1,
          y: 0,
          duration: 0.22,
          ease: EASE.out,
          clearProps: "transform",
        },
        startAt
      );
    });

    arcEls.forEach((pathEl) => {
      const tokenIdx = Number(pathEl.dataset.targetIndex ?? "1");
      const len = Number(pathEl.dataset.length ?? "120");
      const isPrimary = pathEl.dataset.primary === "true";
      const startAt = Math.max(0, tokenIdx * stepInterval - 0.04);

      gsap.set(pathEl, {
        strokeDasharray: len,
        strokeDashoffset: len,
        opacity: 0,
      });

      timeline.to(
        pathEl,
        {
          strokeDashoffset: 0,
          opacity: isPrimary ? 0.72 : 0.34,
          duration: 0.32,
          ease: EASE.draw,
        },
        startAt
      ).to(
        pathEl,
        {
          opacity: isPrimary ? 0.25 : 0.12,
          duration: 0.3,
          ease: EASE.out,
        },
        startAt + 0.34
      );
    });

    if (svgEl) {
      timeline.to(
        svgEl,
        {
          opacity: 0,
          duration: 0.35,
          ease: EASE.out,
        },
        2.12
      );
    }

    });

    return () => {
      cancelled = true;
      tl?.kill();
      if (timelineRef.current === tl) {
        timelineRef.current = null;
      }
    };
  }, [isPlaying, arcs]);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      {/* Final tagline text is always in DOM from first paint */}
      <p
        className={cn(
          "text-base leading-relaxed text-muted-foreground sm:text-lg",
          isPlaying ? "opacity-0" : "opacity-100"
        )}
      >
        {text}
      </p>

      {/* Tokenized animated overlay + backward causal arcs (hidden from AT) */}
      {isPlaying ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none"
        >
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {tokens.map((chunk, idx) => (
              <span
                key={`${idx}-${chunk}`}
                ref={(el) => {
                  tokenRefs.current[idx] = el;
                }}
                data-sig-token={idx}
                className="inline whitespace-pre-wrap"
              >
                {chunk}
              </span>
            ))}
          </p>

          <svg
            ref={svgRef}
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {arcs.map((arc) => (
              <path
                key={arc.id}
                d={arc.d}
                data-causal-arc
                data-target-index={arc.targetIndex}
                data-length={arc.length}
                data-primary={arc.isPrimary ? "true" : "false"}
                fill="none"
                stroke={
                  arc.isPrimary ? "var(--amber)" : "var(--frost)"
                }
                strokeWidth={arc.isPrimary ? 1.35 : 1}
                strokeLinecap="round"
              />
            ))}
          </svg>
        </div>
      ) : null}
    </div>
  );
}
