"use client";

import { useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { MOTION_CSS_EASING, MOTION_DURATION_MS } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";

interface PathologyMetric {
  name: string;
  score: number;
  threshold: number;
}

interface ScanSample {
  id: string;
  label: string;
  subtitle: string;
  hotspots: { cx: number; cy: number; rx: number; ry: number; opacity: number }[];
  metrics: PathologyMetric[];
}

const SAMPLES: ScanSample[] = [
  {
    id: "effusion",
    label: "Pattern A · Pleural Effusion",
    subtitle: "Illustrative Grad-CAM schematic · Lower lung field focus",
    hotspots: [
      { cx: 92, cy: 118, rx: 28, ry: 22, opacity: 0.72 },
      { cx: 228, cy: 112, rx: 22, ry: 18, opacity: 0.45 },
      { cx: 162, cy: 108, rx: 24, ry: 16, opacity: 0.35 },
    ],
    metrics: [
      { name: "Effusion", score: 0.84, threshold: 0.42 },
      { name: "Cardiomegaly", score: 0.63, threshold: 0.48 },
      { name: "Atelectasis", score: 0.39, threshold: 0.45 },
      { name: "Pneumothorax", score: 0.14, threshold: 0.52 },
    ],
  },
  {
    id: "infiltrate",
    label: "Pattern B · Pulmonary Infiltrate",
    subtitle: "Illustrative Grad-CAM schematic · Right mid-zone opacity",
    hotspots: [
      { cx: 108, cy: 84, rx: 32, ry: 24, opacity: 0.78 },
      { cx: 114, cy: 76, rx: 16, ry: 12, opacity: 0.65 },
    ],
    metrics: [
      { name: "Infiltration", score: 0.89, threshold: 0.44 },
      { name: "Consolidation", score: 0.58, threshold: 0.49 },
      { name: "Effusion", score: 0.27, threshold: 0.42 },
      { name: "Cardiomegaly", score: 0.19, threshold: 0.48 },
    ],
  },
  {
    id: "baseline",
    label: "Pattern C · Clear Baseline",
    subtitle: "Illustrative Grad-CAM schematic · Sub-threshold activations",
    hotspots: [{ cx: 160, cy: 96, rx: 18, ry: 12, opacity: 0.18 }],
    metrics: [
      { name: "Infiltration", score: 0.18, threshold: 0.44 },
      { name: "Effusion", score: 0.12, threshold: 0.42 },
      { name: "Cardiomegaly", score: 0.15, threshold: 0.48 },
      { name: "Atelectasis", score: 0.11, threshold: 0.45 },
    ],
  },
];

/**
 * Demo 2 — Split-Handle Image Scrubber + Linked Metric Bars (Med-X Grad-CAM):
 * Draggable & keyboard-operable split handle scrubbing between a base thorax
 * radiograph schematic and its Grad-CAM activation overlay, paired with
 * GPU-transformed pathology score bars and calibrated threshold ticks.
 */
export function SplitImageScrubberDemo() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [sampleIdx, setSampleIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(52);
  const [stageWidth, setStageWidth] = useState(480);
  const [dragging, setDragging] = useState(false);

  const sample = SAMPLES[sampleIdx];

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const updateWidth = () => setStageWidth(el.getBoundingClientRect().width);
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setSplitPct(Math.round(Math.min(96, Math.max(4, pct))));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSplitPct((prev) => Math.max(4, prev - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setSplitPct((prev) => Math.min(96, prev + 5));
    } else if (event.key === "Home") {
      event.preventDefault();
      setSplitPct(4);
    } else if (event.key === "End") {
      event.preventDefault();
      setSplitPct(96);
    }
  };

  const handlePx = (splitPct / 100) * stageWidth;

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Interactive Demo · Grad-CAM Scrubber &amp; Calibrated Thresholds
          </div>
          <h4 className="mt-0.5 text-sm font-semibold text-foreground">
            {sample.subtitle}
          </h4>
        </div>
        <span className="font-mono text-[11px] text-accent">
          Overlay {splitPct}%
        </span>
      </div>

      {/* Sample Presets */}
      <div className="mt-3.5 flex flex-wrap gap-2">
        {SAMPLES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSampleIdx(idx)}
            className={cn(
              "interactive-quiet rounded-md border px-2.5 py-1 font-mono text-[11px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              idx === sampleIdx
                ? "border-accent/55 bg-accent-tint font-medium text-accent"
                : "border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Scrubber Viewport */}
      <div
        ref={stageRef}
        role="slider"
        tabIndex={0}
        aria-label="Grad-CAM overlay split comparison"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={splitPct}
        onKeyDown={handleKeyDown}
        onPointerDown={(e) => {
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        className="relative mt-4 aspect-[16/9] w-full select-none overflow-hidden rounded-lg border border-border bg-background touch-none cursor-ew-resize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {/* Base Layer: Thoracic Radiograph Schematic */}
        <svg
          viewBox="0 0 320 180"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <rect width="320" height="180" fill="var(--palette-bg)" />
          {/* Spine & Clavicles */}
          <line
            x1="160"
            y1="14"
            x2="160"
            y2="166"
            stroke="var(--palette-ink)"
            strokeOpacity="0.22"
            strokeWidth="6"
            strokeDasharray="6 4"
          />
          <path
            d="M 88 42 Q 124 34 156 44 M 232 42 Q 196 34 164 44"
            fill="none"
            stroke="var(--palette-ink)"
            strokeOpacity="0.32"
            strokeWidth="2.2"
          />
          {/* Left & Right Lung Fields */}
          <path
            d="M 148 36 C 110 38, 72 72, 74 134 C 96 144, 134 140, 148 128 Z"
            fill="var(--palette-ink)"
            fillOpacity="0.06"
            stroke="var(--palette-ink)"
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          <path
            d="M 172 36 C 210 38, 248 72, 246 134 C 224 144, 186 140, 172 128 Z"
            fill="var(--palette-ink)"
            fillOpacity="0.06"
            stroke="var(--palette-ink)"
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          {/* Rib Arcs */}
          {[56, 74, 92, 110].map((y) => (
            <path
              key={y}
              d={`M 82 ${y} Q 120 ${y - 7} 146 ${y + 3} M 238 ${y} Q 200 ${y - 7} 174 ${y + 3}`}
              fill="none"
              stroke="var(--palette-ink)"
              strokeOpacity="0.16"
              strokeWidth="1.2"
            />
          ))}
          {/* Cardiac Silhouette */}
          <ellipse
            cx="176"
            cy="108"
            rx="24"
            ry="28"
            fill="var(--palette-ink)"
            fillOpacity="0.12"
            stroke="var(--palette-ink)"
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />
        </svg>

        {/* Overlay Layer: Clipped Grad-CAM Accent Heat Contours */}
        <div
          aria-hidden="true"
          style={{
            clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
          }}
          className="pointer-events-none absolute inset-0"
        >
          <svg viewBox="0 0 320 180" className="h-full w-full">
            <defs>
              <radialGradient id="gradcam-accent" cx="50%" cy="50%" r="50%">
                <stop
                  offset="0%"
                  stopColor="var(--palette-accent)"
                  stopOpacity="0.9"
                />
                <stop
                  offset="55%"
                  stopColor="var(--palette-accent)"
                  stopOpacity="0.4"
                />
                <stop
                  offset="100%"
                  stopColor="var(--palette-accent)"
                  stopOpacity="0"
                />
              </radialGradient>
            </defs>
            {sample.hotspots.map((spot, i) => (
              <g key={i}>
                <ellipse
                  cx={spot.cx}
                  cy={spot.cy}
                  rx={spot.rx}
                  ry={spot.ry}
                  fill="url(#gradcam-accent)"
                  opacity={spot.opacity}
                />
                <ellipse
                  cx={spot.cx}
                  cy={spot.cy}
                  rx={spot.rx * 0.65}
                  ry={spot.ry * 0.65}
                  fill="none"
                  stroke="var(--palette-accent)"
                  strokeOpacity="0.7"
                  strokeDasharray="3 2"
                  strokeWidth="1"
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded border border-accent/50 bg-background/90 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
          Grad-CAM Overlay
        </span>
        <span className="pointer-events-none absolute right-2.5 top-2.5 rounded border border-border bg-background/90 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Base Input
        </span>

        {/* Split Handle (GPU translate3d only) */}
        <div
          aria-hidden="true"
          style={{ transform: `translate3d(${handlePx}px, 0, 0)` }}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-0"
        >
          <div className="h-full w-px -translate-x-1/2 bg-accent" />
          <div className="absolute left-0 top-1/2 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent bg-background text-accent shadow-sm">
            <MoveHorizontal className="size-3.5" />
          </div>
        </div>
      </div>

      {/* Linked Horizontal Metric Bars + Calibrated Threshold Ticks */}
      <div className="mt-4 space-y-2.5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          <span>Pathology Confidence vs. Calibrated Threshold</span>
          <span>Tick = Per-Class Cutoff</span>
        </div>

        {sample.metrics.map((metric) => {
          const isPositive = metric.score >= metric.threshold;
          return (
            <div key={metric.name} className="space-y-1">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-foreground">{metric.name}</span>
                <span
                  className={cn(
                    "tabular-nums font-semibold",
                    isPositive ? "text-accent" : "text-muted-foreground"
                  )}
                >
                  {(metric.score * 100).toFixed(0)}%{" "}
                  <span className="text-[10px] font-normal text-muted-foreground">
                    (cutoff {(metric.threshold * 100).toFixed(0)}%)
                  </span>
                </span>
              </div>

              <div className="relative h-2.5 w-full overflow-hidden rounded-sm border border-border bg-background">
                <div
                  style={{
                    transform: `scaleX(${metric.score})`,
                    transformOrigin: "left center",
                    transition: `transform ${MOTION_DURATION_MS.base}ms ${MOTION_CSS_EASING.out}`,
                  }}
                  className={cn(
                    "h-full w-full",
                    isPositive ? "bg-accent" : "bg-foreground/35"
                  )}
                />
                {/* Threshold Tick Marker */}
                <div
                  aria-hidden="true"
                  style={{
                    left: `${metric.threshold * 100}%`,
                    transition: `left ${MOTION_DURATION_MS.base}ms ${MOTION_CSS_EASING.out}`,
                  }}
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-foreground"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
