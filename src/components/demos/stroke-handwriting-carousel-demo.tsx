"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { MOTION_TRANSITION } from "@/lib/motion-tokens";
import {
  useActiveViewport,
  usePrefersReducedMotion,
} from "@/lib/motion-utils";
import { cn } from "@/lib/utils";

interface DigitSlide {
  id: string;
  digit: string;
  title: string;
  errorNote: string;
  confidence: string;
  strokes: { d: string; length: number }[];
}

const SLIDES: DigitSlide[] = [
  {
    id: "five",
    digit: "5",
    title: "Digit '5' · Ambiguous Top Bar",
    errorNote: "Common error-analysis pair: open loop resembles '3' when rotated.",
    confidence: "p(5) = 0.89 · p(3) = 0.09",
    strokes: [
      { d: "M 76 34 L 44 34 L 40 62 C 58 56, 82 64, 78 86 C 74 104, 46 106, 36 94", length: 215 },
    ],
  },
  {
    id: "eight",
    digit: "8",
    title: "Digit '8' · Self-Intersecting Loop",
    errorNote: "Continuous figure-eight stroke across upper and lower bowls.",
    confidence: "p(8) = 0.96 · p(3) = 0.02",
    strokes: [
      { d: "M 60 62 C 38 56, 38 30, 60 30 C 82 30, 82 56, 60 62 C 34 70, 34 104, 60 104 C 86 104, 86 70, 60 62", length: 265 },
    ],
  },
  {
    id: "four",
    digit: "4",
    title: "Digit '4' · Open vs. Closed Apex",
    errorNote: "Two-stroke specimen frequently misclassified as '9' when apex closes.",
    confidence: "p(4) = 0.92 · p(9) = 0.05",
    strokes: [
      { d: "M 66 28 L 36 74 L 84 74", length: 112 },
      { d: "M 68 28 L 68 106", length: 82 },
    ],
  },
  {
    id: "seven",
    digit: "7",
    title: "Digit '7' · Diagonal + Crossbar",
    errorNote: "Horizontal crossbar disambiguates slanted '7' from '1' in error logs.",
    confidence: "p(7) = 0.94 · p(1) = 0.04",
    strokes: [
      { d: "M 36 34 L 82 34 L 48 104", length: 132 },
      { d: "M 46 68 L 74 68", length: 32 },
    ],
  },
];

/**
 * Demo 6 — Stroke-Drawn Handwriting Carousel (MNIST Error Analysis):
 * Animates authentic SVG stroke-drawing paths (`stroke-dashoffset`) on slide
 * selection or replay, supporting horizontal drag gestures, buttons, and keys.
 */
export function StrokeHandwritingCarouselDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isActiveViewport = useActiveViewport(containerRef);

  const [index, setIndex] = useState(0);
  const [drawNonce, setDrawNonce] = useState(0);

  const slide = SLIDES[index];

  const goTo = (nextIdx: number) => {
    const wrapped = (nextIdx + SLIDES.length) % SLIDES.length;
    setIndex(wrapped);
    setDrawNonce((n) => n + 1);
  };

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -36 || info.velocity.x < -280) {
      goTo(index + 1);
    } else if (info.offset.x > 36 || info.velocity.x > 280) {
      goTo(index - 1);
    }
  };

  useEffect(() => {
    if (!isActiveViewport) return;
  }, [isActiveViewport]);

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goTo(index - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          goTo(index + 1);
        }
      }}
      className="rounded-xl border border-border bg-card p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Interactive Demo · Stroke-Drawn Handwriting Carousel
          </div>
          <h4 className="mt-0.5 text-sm font-semibold text-foreground">
            Drag Horizontally or Use Controls to Inspect MNIST Specimens
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Redraw digit strokes"
            onClick={() => setDrawNonce((n) => n + 1)}
            className="interactive-quiet inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-accent hover:border-accent/55 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw className="size-3" />
            <span>Redraw</span>
          </button>
          <button
            type="button"
            aria-label="Previous digit slide"
            onClick={() => goTo(index - 1)}
            className="interactive-quiet inline-flex size-7 items-center justify-center rounded-md border border-border bg-background text-foreground hover:border-border-strong cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Next digit slide"
            onClick={() => goTo(index + 1)}
            className="interactive-quiet inline-flex size-7 items-center justify-center rounded-md border border-border bg-background text-foreground hover:border-border-strong cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Horizontal Drag Carousel Stage */}
      <div className="mt-4 overflow-hidden rounded-lg border border-border bg-background/75 p-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${slide.id}-${drawNonce}`}
            drag={!prefersReducedMotion ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -18 }}
            transition={MOTION_TRANSITION.base}
            className="grid cursor-grab active:cursor-grabbing grid-cols-1 items-center gap-5 sm:grid-cols-12"
          >
            {/* Vector Stroke Specimen */}
            <div className="flex items-center justify-center sm:col-span-4">
              <div className="relative flex size-32 items-center justify-center rounded-lg border border-border bg-card">
                {/* 28x28 style subtle grid */}
                <svg
                  viewBox="0 0 120 128"
                  className="size-28"
                  aria-label={`Handwritten digit ${slide.digit}`}
                >
                  <line
                    x1="60"
                    y1="10"
                    x2="60"
                    y2="118"
                    stroke="var(--palette-ink)"
                    strokeOpacity="0.1"
                    strokeDasharray="2 3"
                  />
                  <line
                    x1="10"
                    y1="64"
                    x2="110"
                    y2="64"
                    stroke="var(--palette-ink)"
                    strokeOpacity="0.1"
                    strokeDasharray="2 3"
                  />
                  {slide.strokes.map((stroke, sIdx) => (
                    <motion.path
                      key={`${slide.id}-${sIdx}-${drawNonce}`}
                      d={stroke.d}
                      fill="none"
                      stroke="var(--palette-accent)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={stroke.length}
                      initial={{
                        strokeDashoffset: prefersReducedMotion ? 0 : stroke.length,
                      }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.72,
                              delay: sIdx * 0.18,
                              ease: [0.16, 1, 0.3, 1],
                            }
                      }
                    />
                  ))}
                </svg>
              </div>
            </div>

            {/* Specimen Metadata */}
            <div className="sm:col-span-8">
              <div className="font-mono text-[11px] font-semibold text-accent">
                {slide.confidence}
              </div>
              <h5 className="mt-1 font-serif text-xl text-foreground">
                {slide.title}
              </h5>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {slide.errorNote}
              </p>
              <div className="mt-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Swipe / Drag horizontally or press &larr; / &rarr; keys
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dot Pagination */}
      <div className="mt-3 flex items-center justify-center gap-2">
        {SLIDES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Show digit ${item.digit}`}
            aria-current={idx === index ? "true" : undefined}
            onClick={() => goTo(idx)}
            className={cn(
              "interactive-quiet h-2 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              idx === index
                ? "w-6 bg-accent"
                : "w-2 bg-foreground/25 hover:bg-foreground/50"
            )}
          />
        ))}
      </div>
    </div>
  );
}
