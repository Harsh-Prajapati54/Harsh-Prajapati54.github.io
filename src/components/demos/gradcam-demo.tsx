"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/motion/gsap";
import { DUR, EASE } from "@/lib/motion/tokens";
import raw from "@/data/demos/gradcam.json";
import { DemoButton, DemoFrame, prefersReducedMotion } from "@/components/demos/demo-ui";
import { cn } from "@/lib/utils";

interface Sample {
  id: string;
  label: string;
  image: string | null;
  heatmap: string | null;
  focus: { x: number; y: number; r: number };
  scores: number[];
}
interface GradcamData {
  real: boolean;
  source: string;
  classes: string[];
  thresholds: number[];
  samples: Sample[];
}
const data = raw as GradcamData;

/**
 * Drag the handle to scrub between the X-ray and its Grad-CAM heatmap
 * (intensity = amber opacity, never a rainbow map). The 14 class scores and
 * their per-class threshold ticks update per sample.
 */
export default function GradcamDemo() {
  const [sampleIndex, setSampleIndex] = useState(0);
  const [split, setSplit] = useState(0.5);
  const frameRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dragging = useRef(false);
  const sample = data.samples[sampleIndex];

  useEffect(() => {
    const reduce = prefersReducedMotion();
    sample.scores.forEach((score, i) => {
      const bar = barRefs.current[i];
      if (bar) gsap.to(bar, { scaleX: score, duration: reduce ? 0 : DUR.base, ease: EASE.out, overwrite: true });
    });
  }, [sample]);

  const fromPointer = useCallback((clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSplit(Math.min(1, Math.max(0, (clientX - rect.left) / rect.width)));
  }, []);

  const focus = sample.focus;
  return (
    <DemoFrame
      title="X-ray and Grad-CAM"
      real={data.real}
      source={data.source}
      controls={data.samples.map((s, i) => (
        <DemoButton key={s.id} primary={i === sampleIndex} onClick={() => setSampleIndex(i)} aria-pressed={i === sampleIndex}>
          {s.label}
        </DemoButton>
      ))}
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <div
            ref={frameRef}
            data-cursor="Drag"
            className="relative aspect-[4/3] touch-none select-none overflow-hidden rounded-lg border border-border bg-background"
            onPointerDown={(e) => {
              dragging.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              fromPointer(e.clientX);
            }}
            onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          >
            {sample.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={sample.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <svg aria-hidden="true" viewBox="0 0 160 120" className="absolute inset-0 h-full w-full">
                <path d="M30 112 C30 40 52 14 80 14 C108 14 130 40 130 112" fill="none" stroke="var(--frost)" strokeOpacity={0.35} />
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <path key={i} d={`M42 ${36 + i * 12} Q80 ${28 + i * 12} 118 ${36 + i * 12}`} fill="none" stroke="var(--frost)" strokeOpacity={0.22} />
                ))}
                <path d="M80 14 V112" stroke="var(--frost)" strokeOpacity={0.3} />
              </svg>
            )}

            {/* Heatmap layer, revealed left of the handle. */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${(1 - split) * 100}% 0 0)` }}
            >
              {sample.heatmap ? (
                <div
                  className="absolute inset-0 bg-accent"
                  style={{
                    maskImage: `url(${sample.heatmap})`,
                    maskSize: "cover",
                    maskMode: "luminance",
                    WebkitMaskImage: `url(${sample.heatmap})`,
                    WebkitMaskSize: "cover",
                  }}
                />
              ) : (
                <svg viewBox="0 0 160 120" className="absolute inset-0 h-full w-full">
                  {[1, 0.66, 0.33].map((s, i) => (
                    <circle
                      key={s}
                      cx={focus.x * 160}
                      cy={focus.y * 120}
                      r={focus.r * 160 * s}
                      fill="var(--amber)"
                      opacity={0.18 + i * 0.14}
                    />
                  ))}
                </svg>
              )}
            </div>

            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ transform: `translateX(${split * 100}%)` }}>
              <div className="absolute inset-y-0 left-0 w-px bg-foreground" />
            </div>
            <div className="pointer-events-none absolute left-2 top-2 font-mono text-[10px] text-foreground">Grad-CAM</div>
            <div className="pointer-events-none absolute right-2 top-2 font-mono text-[10px] text-foreground">X-ray</div>
          </div>
          <label className="mt-3 flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span>Overlay</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(split * 100)}
              onChange={(e) => setSplit(Number(e.target.value) / 100)}
              className="flex-1 accent-[var(--amber)]"
              aria-label="Heatmap overlay position"
            />
          </label>
        </div>

        <ul className="space-y-1" aria-label={`Class scores for ${sample.label}`}>
          {data.classes.map((name, i) => {
            const score = sample.scores[i];
            const threshold = data.thresholds[i];
            const positive = score >= threshold;
            return (
              <li key={name} className="grid grid-cols-[7.5rem_1fr_4.5rem] items-center gap-2 font-mono text-[11px]">
                <span className={cn("truncate", positive ? "text-foreground" : "text-muted-foreground")}>
                  {positive ? "▲ " : ""}
                  {name}
                </span>
                <span className="relative h-2 overflow-hidden rounded-sm border border-border bg-background">
                  <span
                    ref={(el) => { barRefs.current[i] = el; }}
                    className={cn("absolute inset-0 origin-left", positive ? "bg-accent" : "bg-foreground/35")}
                    style={{ transform: "scaleX(0)" }}
                  />
                  <span aria-hidden="true" className="absolute inset-0" style={{ transform: `translateX(${threshold * 100}%)` }}>
                    <span className="absolute inset-y-0 left-0 w-0.5 bg-foreground" />
                  </span>
                </span>
                <span className="text-right tabular-nums text-muted-foreground">
                  {score.toFixed(2)}
                  {positive ? " pos" : ""}
                </span>
              </li>
            );
          })}
          <li className="pt-1 font-mono text-[10px] text-muted-foreground">
            Tick = per-class threshold. ▲ and amber = at or above it.
          </li>
        </ul>
      </div>
    </DemoFrame>
  );
}
