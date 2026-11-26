"use client";

import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { MOTION_CSS_EASING, MOTION_DURATION_MS } from "@/lib/motion-tokens";
import {
  useActiveViewport,
  usePrefersReducedMotion,
} from "@/lib/motion-utils";
import { cn } from "@/lib/utils";

interface DataPoint {
  x: number;
  y: number;
}

const POINTS: DataPoint[] = [
  { x: -0.9, y: -0.45 },
  { x: -0.65, y: -0.25 },
  { x: -0.35, y: -0.18 },
  { x: -0.1, y: 0.14 },
  { x: 0.2, y: 0.22 },
  { x: 0.48, y: 0.44 },
  { x: 0.72, y: 0.56 },
  { x: 0.92, y: 0.78 },
];

interface OptState {
  w: number;
  b: number;
  losses: number[];
}

const MAX_STEPS = 24;

function computeStep(w: number, b: number, lr: number) {
  let dw = 0;
  let db = 0;
  let loss = 0;
  const n = POINTS.length;

  for (const pt of POINTS) {
    const pred = w * pt.x + b;
    const err = pred - pt.y;
    loss += err * err;
    dw += (2 / n) * err * pt.x;
    db += (2 / n) * err;
  }

  return {
    loss: loss / n,
    nextW: Math.max(-4.5, Math.min(4.5, w - lr * dw)),
    nextB: Math.max(-2.5, Math.min(2.5, b - lr * db)),
  };
}

function simulateAll(lr: number): OptState {
  let w = -0.8;
  let b = -0.45;
  const losses: number[] = [];

  for (let i = 0; i < MAX_STEPS; i++) {
    const res = computeStep(w, b, lr);
    losses.push(Math.min(4.0, res.loss));
    w = res.nextW;
    b = res.nextB;
  }
  return { w, b, losses };
}

/**
 * Demo 7 — Live Curve-Fitting Plot + Loss Curve (California Housing / GD):
 * Visitor controls Learning Rate (η) to witness smooth convergence vs.
 * oscillatory divergence across both the fitted regression line and live loss.
 */
export function CurveFittingDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const isActiveViewport = useActiveViewport(containerRef);

  const [lr, setLr] = useState(0.24);
  const [step, setStep] = useState(0);
  const [w, setW] = useState(-0.8);
  const [b, setB] = useState(-0.45);
  const [losses, setLosses] = useState<number[]>(() => [
    computeStep(-0.8, -0.45, 0.24).loss,
  ]);
  const [running, setRunning] = useState(false);

  const stopTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    if (!isActiveViewport && running) {
      stopTimer();
      const id = setTimeout(() => setRunning(false), 0);
      return () => clearTimeout(id);
    }
  }, [isActiveViewport, running]);

  useEffect(() => () => stopTimer(), []);

  const resetOpt = (nextLr = lr) => {
    stopTimer();
    setRunning(false);
    setStep(0);
    setW(-0.8);
    setB(-0.45);
    setLosses([computeStep(-0.8, -0.45, nextLr).loss]);
  };

  const runOptimization = () => {
    stopTimer();
    if (prefersReducedMotion) {
      const final = simulateAll(lr);
      setStep(MAX_STEPS);
      setW(final.w);
      setB(final.b);
      setLosses(final.losses);
      setRunning(false);
      return;
    }

    let curW = -0.8;
    let curB = -0.45;
    const hist: number[] = [computeStep(curW, curB, lr).loss];
    setStep(0);
    setW(curW);
    setB(curB);
    setLosses(hist);
    setRunning(true);

    const tick = (s: number) => {
      if (s >= MAX_STEPS) {
        setRunning(false);
        return;
      }
      const res = computeStep(curW, curB, lr);
      curW = res.nextW;
      curB = res.nextB;
      hist.push(Math.min(4.0, computeStep(curW, curB, lr).loss));
      setW(curW);
      setB(curB);
      setLosses([...hist]);
      setStep(s + 1);
      timerRef.current = setTimeout(() => tick(s + 1), 75);
    };

    timerRef.current = setTimeout(() => tick(0), 60);
  };

  // Map data [-1, 1] x [-1, 1] -> SVG 240x160 (origin 120, 80; scale x=95, y=-58)
  const mapX = (x: number) => 120 + x * 95;
  const mapY = (y: number) => 80 - y * 58;

  // Regression line transform centered at (120, mapY(b))
  const angleRad = Math.atan((-w * 58) / 95);
  const angleDeg = (angleRad * 180) / Math.PI;
  const shiftY = -b * 58;

  // Loss curve polyline points inside 240x160 (padding 20)
  const maxLoss = Math.max(1.2, ...losses);
  const lossPolyline = losses
    .map((val, i) => {
      const px = 22 + (i / MAX_STEPS) * 196;
      const py = 138 - (Math.min(maxLoss, val) / maxLoss) * 110;
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(" ");

  const latestLoss = losses[losses.length - 1] ?? 0;
  const isDiverging = lr >= 0.92 || latestLoss > 1.25;

  return (
    <div
      ref={containerRef}
      className="rounded-xl border border-border bg-card p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Interactive Demo · Gradient Descent Convergence vs. Divergence
          </div>
          <h4 className="mt-0.5 text-sm font-semibold text-foreground">
            Regression Line Fit &amp; Live MSE Loss Trajectory
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={runOptimization}
            className="interactive-quiet inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 font-mono text-xs font-semibold text-accent-foreground hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Play className="size-3" />
            <span>{running ? "Restart" : "Run GD"}</span>
          </button>
          <button
            type="button"
            onClick={() => resetOpt()}
            className="interactive-quiet inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-xs text-muted-foreground hover:border-border-strong hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw className="size-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Learning Rate Slider */}
      <div className="mt-4 rounded-lg border border-border bg-background/70 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <label htmlFor="gd-lr-slider" className="text-foreground">
            Learning Rate (&eta;)
          </label>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider",
                isDiverging
                  ? "border-dashed border-accent text-accent"
                  : "border-foreground/40 bg-foreground/[0.06] text-foreground"
              )}
            >
              {isDiverging ? "Diverging / Oscillating" : "Converging"}
            </span>
            <span className="font-semibold tabular-nums text-accent">
              &eta; = {lr.toFixed(2)}
            </span>
          </div>
        </div>
        <input
          id="gd-lr-slider"
          type="range"
          min={0.04}
          max={1.14}
          step={0.02}
          value={lr}
          onChange={(e) => {
            const nextLr = parseFloat(e.target.value);
            setLr(nextLr);
            resetOpt(nextLr);
          }}
          className="mt-2 h-2 w-full cursor-pointer accent-accent"
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] text-muted-foreground">
          <span>0.04 · Slow</span>
          <span>0.24 · Stable Fit</span>
          <span>1.05+ · Overshoot</span>
        </div>
      </div>

      {/* Twin Plots */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Data Fit Plot */}
        <div className="rounded-lg border border-border bg-background/75 p-3">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
            <span className="font-semibold text-foreground">Data Fit</span>
            <span className="tabular-nums text-muted-foreground">
              w={w.toFixed(2)} b={b.toFixed(2)}
            </span>
          </div>
          <svg
            viewBox="0 0 240 160"
            className="w-full overflow-hidden rounded border border-border bg-card"
            aria-label="Curve fitting plot"
          >
            <line
              x1="12"
              y1="80"
              x2="228"
              y2="80"
              stroke="var(--palette-ink)"
              strokeOpacity="0.14"
              strokeDasharray="3 3"
            />
            <line
              x1="120"
              y1="12"
              x2="120"
              y2="148"
              stroke="var(--palette-ink)"
              strokeOpacity="0.14"
              strokeDasharray="3 3"
            />
            {POINTS.map((pt, i) => (
              <circle
                key={i}
                cx={mapX(pt.x)}
                cy={mapY(pt.y)}
                r="3.5"
                fill="var(--palette-ink)"
                fillOpacity="0.8"
              />
            ))}
            {/* GPU-transformed regression line */}
            <g
              style={{
                transform: `translate3d(0px, ${shiftY.toFixed(1)}px, 0px) rotate(${angleDeg.toFixed(2)}deg)`,
                transformOrigin: "120px 80px",
                transition: `transform ${MOTION_DURATION_MS.fast}ms ${MOTION_CSS_EASING.out}`,
              }}
            >
              <line
                x1="10"
                y1="80"
                x2="230"
                y2="80"
                stroke="var(--palette-accent)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>

        {/* Loss Curve Plot */}
        <div className="rounded-lg border border-border bg-background/75 p-3">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
            <span className="font-semibold text-foreground">
              MSE Loss (Step {step}/{MAX_STEPS})
            </span>
            <span className="tabular-nums font-semibold text-accent">
              L={latestLoss.toFixed(3)}
            </span>
          </div>
          <svg
            viewBox="0 0 240 160"
            className="w-full overflow-hidden rounded border border-border bg-card"
            aria-label="Loss trajectory plot"
          >
            <line
              x1="22"
              y1="138"
              x2="218"
              y2="138"
              stroke="var(--palette-ink)"
              strokeOpacity="0.22"
            />
            <line
              x1="22"
              y1="20"
              x2="22"
              y2="138"
              stroke="var(--palette-ink)"
              strokeOpacity="0.22"
            />
            <polyline
              fill="none"
              stroke="var(--palette-accent)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={lossPolyline}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
