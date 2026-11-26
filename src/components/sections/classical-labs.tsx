"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { LineChart, PenTool, X } from "lucide-react";
import { DemoFallback } from "@/components/demos/demo-fallback";
import { cn } from "@/lib/utils";

const LazyCurveFittingDemo = dynamic(
  () =>
    import("@/components/demos/curve-fitting-demo").then(
      (mod) => mod.CurveFittingDemo
    ),
  {
    ssr: false,
    loading: () => (
      <DemoFallback
        title="Gradient Descent Curve Fitting & Loss Curve"
        summary="Interactive learning-rate slider showing convergence vs. divergence."
      />
    ),
  }
);

const LazyStrokeCarouselDemo = dynamic(
  () =>
    import("@/components/demos/stroke-handwriting-carousel-demo").then(
      (mod) => mod.StrokeHandwritingCarouselDemo
    ),
  {
    ssr: false,
    loading: () => (
      <DemoFallback
        title="Stroke-Drawn Handwriting Carousel"
        summary="Interactive MNIST digit specimen paths with drag and keyboard controls."
      />
    ),
  }
);

type ActiveLab = "curve" | "strokes" | null;

/**
 * Visitor-triggered interactive switcher inside ClassicalArchive that lazily
 * loads Demo 6 (Handwriting Carousel) and Demo 7 (Curve-Fitting Plot) on demand.
 */
export function ClassicalLabs() {
  const [activeLab, setActiveLab] = useState<ActiveLab>(null);

  const toggleLab = (target: Exclude<ActiveLab, null>) => {
    setActiveLab((prev) => (prev === target ? null : target));
  };

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Interactive Classical Labs (On-Demand)
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-expanded={activeLab === "curve"}
            onClick={() => toggleLab("curve")}
            className={cn(
              "interactive-quiet inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-xs font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              activeLab === "curve"
                ? "border-accent bg-accent text-accent-foreground"
                : "border-accent/45 bg-accent-tint text-accent hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <LineChart className="size-3.5" />
            <span>Curve-Fitting &amp; Loss</span>
          </button>

          <button
            type="button"
            aria-expanded={activeLab === "strokes"}
            onClick={() => toggleLab("strokes")}
            className={cn(
              "interactive-quiet inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-xs font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              activeLab === "strokes"
                ? "border-accent bg-accent text-accent-foreground"
                : "border-accent/45 bg-accent-tint text-accent hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <PenTool className="size-3.5" />
            <span>MNIST Stroke Carousel</span>
          </button>

          {activeLab ? (
            <button
              type="button"
              aria-label="Close active lab"
              onClick={() => setActiveLab(null)}
              className="interactive-quiet inline-flex size-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {activeLab === "curve" ? (
        <div className="mt-4">
          <LazyCurveFittingDemo />
        </div>
      ) : null}

      {activeLab === "strokes" ? (
        <div className="mt-4">
          <LazyStrokeCarouselDemo />
        </div>
      ) : null}
    </div>
  );
}
