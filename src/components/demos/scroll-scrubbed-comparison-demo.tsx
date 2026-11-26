"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CSS_EASING, MOTION_DURATION_MS } from "@/lib/motion-tokens";
import {
  useActiveViewport,
  usePrefersReducedMotion,
} from "@/lib/motion-utils";

gsap.registerPlugin(ScrollTrigger);

const TOKENS = [
  { id: "lung-l", baseX: 22, baseY: 28, alignedX: 34, alignedY: 42 },
  { id: "lung-r", baseX: 74, baseY: 22, alignedX: 64, alignedY: 44 },
  { id: "cardio", baseX: 52, baseY: 78, alignedX: 54, alignedY: 60 },
  { id: "rib", baseX: 18, baseY: 72, alignedX: 38, alignedY: 56 },
  { id: "hilum", baseX: 82, baseY: 70, alignedX: 60, alignedY: 54 },
];

/**
 * Demo 5 — Scroll-Scrubbed Playback Comparison (Multimodal VLM Alignment):
 * Scrubs two side-by-side training states cleanly with scroll position
 * (Baseline vs Cross-Attention VLM Connector), plus keyboard/slider parity
 * and instant state presets under `prefers-reduced-motion`.
 */
export function ScrollScrubbedComparisonDemo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const isActiveViewport = useActiveViewport(sectionRef);

  const [progress, setProgress] = useState(0.5);
  const [manualOverride, setManualOverride] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion || manualOverride) {
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
        scrollTriggerRef.current = null;
      }
      return;
    }

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      end: "bottom 20%",
      scrub: 0.2,
      onUpdate: (self) => {
        setProgress(Number(self.progress.toFixed(3)));
      },
    });
    scrollTriggerRef.current = st;

    return () => {
      st.kill();
      scrollTriggerRef.current = null;
    };
  }, [prefersReducedMotion, manualOverride]);

  useEffect(() => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    if (isActiveViewport) {
      st.enable(false);
    } else {
      st.disable(false);
    }
  }, [isActiveViewport]);

  const pct = Math.round(progress * 100);
  const baselineCosine = 0.32 + progress * 0.08;
  const alignedCosine = 0.34 + progress * 0.54;
  const effectiveStep = Math.round(progress * 10000);

  return (
    <div
      ref={sectionRef}
      className="mt-6 border-t border-border pt-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Scroll-Scrubbed State Comparison · Step {effectiveStep.toLocaleString("en-US")} / 10,000
          </div>
          <h3 className="mt-0.5 text-sm font-semibold text-foreground">
            Unaligned Linear Projection vs. Cross-Attention Multimodal Connector
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 font-mono text-[11px]">
            <label htmlFor="vlm-scroll-scrub" className="text-muted-foreground">
              Scrub ({pct}%):
            </label>
            <input
              id="vlm-scroll-scrub"
              type="range"
              min={0}
              max={100}
              step={1}
              value={pct}
              onChange={(e) => {
                setManualOverride(true);
                setProgress(parseInt(e.target.value, 10) / 100);
              }}
              className="w-24 cursor-pointer accent-accent sm:w-32"
            />
          </div>
          {manualOverride && !prefersReducedMotion ? (
            <button
              type="button"
              onClick={() => setManualOverride(false)}
              className="interactive-quiet rounded border border-border bg-background px-2 py-1 font-mono text-[10px] text-accent hover:border-accent/55 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Sync to Scroll
            </button>
          ) : null}
        </div>
      </div>

      {/* Side-by-side playback comparison frames */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Left: Unaligned Baseline */}
        <div className="rounded-xl border border-border bg-background/75 p-4">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="font-semibold text-foreground">
              State A · Unaligned Projection
            </span>
            <span className="tabular-nums text-muted-foreground">
              cos {baselineCosine.toFixed(2)}
            </span>
          </div>

          <div className="relative mt-3 h-28 overflow-hidden rounded-lg border border-border bg-card">
            {/* Target anatomical region ring */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-foreground/30"
            />
            {TOKENS.map((tok, i) => {
              const drift = Math.sin(progress * Math.PI * 2 + i) * 3;
              return (
                <div
                  key={tok.id}
                  aria-hidden="true"
                  style={{
                    left: `${tok.baseX}%`,
                    top: `${tok.baseY}%`,
                    transform: `translate3d(${drift}px, ${-drift}px, 0)`,
                  }}
                  className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-xs border border-foreground/55 bg-foreground/20"
                />
              );
            })}
            <span className="absolute bottom-2 left-2.5 font-mono text-[10px] text-muted-foreground">
              Diffuse visual tokens
            </span>
          </div>

          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-xs border border-border bg-card">
            <div
              style={{
                transform: `scaleX(${baselineCosine})`,
                transformOrigin: "left center",
                transition: `transform ${MOTION_DURATION_MS.fast}ms ${MOTION_CSS_EASING.out}`,
              }}
              className="h-full w-full bg-foreground/45"
            />
          </div>
        </div>

        {/* Right: Cross-Attention Aligned */}
        <div className="rounded-xl border border-accent/45 bg-background/75 p-4">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="font-semibold text-foreground">
              State B · Cross-Attention Fusion
            </span>
            <span className="tabular-nums font-semibold text-accent">
              cos {alignedCosine.toFixed(2)}
            </span>
          </div>

          <div className="relative mt-3 h-28 overflow-hidden rounded-lg border border-border bg-card">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/55 bg-accent-tint"
            />
            {TOKENS.map((tok) => {
              const dx = (tok.alignedX - tok.baseX) * progress;
              const dy = (tok.alignedY - tok.baseY) * progress;
              return (
                <div
                  key={tok.id}
                  aria-hidden="true"
                  style={{
                    left: `${tok.baseX}%`,
                    top: `${tok.baseY}%`,
                    transform: `translate3d(${dx * 1.9}px, ${dy * 1.1}px, 0)`,
                  }}
                  className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
                />
              );
            })}
            <span className="absolute bottom-2 left-2.5 font-mono text-[10px] text-accent">
              Patches locked onto ROI
            </span>
          </div>

          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-xs border border-border bg-card">
            <div
              style={{
                transform: `scaleX(${alignedCosine})`,
                transformOrigin: "left center",
                transition: `transform ${MOTION_DURATION_MS.fast}ms ${MOTION_CSS_EASING.out}`,
              }}
              className="h-full w-full bg-accent"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
