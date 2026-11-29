"use client";

import { useEffect, useRef } from "react";
import type { DemoId } from "@/data/portfolio";
import { DUR, EASE, MQ } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";

type Timeline = ReturnType<typeof import("gsap").gsap.timeline>;
type Gsap = typeof import("gsap").gsap;

/**
 * A small schematic of each project's demo. It renders its final frame (also
 * the reduced-motion and no-JS state) and plays its key beat, at most 1.5s:
 * once when its slide reaches the centre, and again on hover or focus.
 */
export function Miniature({ kind, className }: { kind: DemoId; className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const slide = svg?.closest<HTMLElement>("[data-gallery-slide]");
    const card = svg?.closest<HTMLElement>("a");
    if (!svg || !slide || !card || window.matchMedia(MQ.reduce).matches) return;

    let tl: Timeline | null = null;
    let busy = false;
    const play = async () => {
      if (busy) return;
      busy = true;
      const [{ gsap }, { DrawSVGPlugin }] = await Promise.all([
        import("@/lib/motion/gsap"),
        import("gsap/DrawSVGPlugin"),
      ]);
      gsap.registerPlugin(DrawSVGPlugin);
      tl?.progress(1).kill();
      tl = build(gsap, kind, svg);
      tl.eventCallback("onComplete", () => {
        busy = false;
      });
    };

    const onPlay = () => void play();
    slide.addEventListener("miniature:play", onPlay);
    card.addEventListener("pointerenter", onPlay);
    card.addEventListener("focus", onPlay);

    // Touch / narrow screens: play once when 60% visible.
    let observer: IntersectionObserver | undefined;
    if (!window.matchMedia(MQ.desktop).matches) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            void play();
            observer?.disconnect();
          }
        },
        { threshold: 0.6 }
      );
      observer.observe(svg);
    }

    return () => {
      slide.removeEventListener("miniature:play", onPlay);
      card.removeEventListener("pointerenter", onPlay);
      card.removeEventListener("focus", onPlay);
      observer?.disconnect();
      tl?.kill();
    };
  }, [kind]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox="0 0 240 96"
      className={cn("block h-24 w-full rounded-lg border border-border bg-background/60", className)}
    >
      <Figure kind={kind} />
    </svg>
  );
}

function build(gsap: Gsap, kind: DemoId, svg: SVGSVGElement): Timeline {
  const q = (selector: string) => Array.from(svg.querySelectorAll<SVGElement>(selector));
  const tl = gsap.timeline({ defaults: { duration: DUR.base, ease: EASE.out } });

  switch (kind) {
    case "rag": {
      // Two ranked lists merge into one fused list.
      tl.from(q("[data-left]"), { x: -40, opacity: 0.3, stagger: 0.04 })
        .from(q("[data-right]"), { x: 40, opacity: 0.3, stagger: 0.04 }, "<")
        .from(q("[data-fused]"), { opacity: 0, x: (i: number) => (i % 2 ? 30 : -30), duration: DUR.slow, ease: EASE.inOut, stagger: 0.05 }, ">-0.05");
      break;
    }
    case "softmax": {
      // Flat (high temperature) to peaked (low temperature).
      tl.from(q("[data-bar]"), {
        scaleY: (i: number) => 0.45 + (i % 3) * 0.08,
        transformOrigin: "50% 100%",
        duration: DUR.slow,
        ease: EASE.inOut,
      });
      break;
    }
    case "gradcam": {
      tl.fromTo(q("[data-heat]"), { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: DUR.slow, ease: EASE.inOut })
        .to(q("[data-heat]"), { scaleX: 0.55, duration: DUR.slow, ease: EASE.inOut });
      break;
    }
  }
  return tl;
}

/** Final frames, drawn in the 240 × 96 box. */
function Figure({ kind }: { kind: DemoId }) {
  const frost = "var(--frost)";
  const amber = "var(--amber)";
  switch (kind) {
    case "rag":
      return (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={`l${i}`} data-left x={16} y={14 + i * 18} width={52} height={10} rx={2} fill={frost} opacity={0.22} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <rect key={`r${i}`} data-right x={172} y={14 + i * 18} width={52} height={10} rx={2} fill={frost} opacity={0.22} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <rect key={`f${i}`} data-fused x={94} y={14 + i * 18} width={52} height={10} rx={2} fill={i === 0 ? amber : frost} opacity={i === 0 ? 1 : 0.5} />
          ))}
        </g>
      );
    case "softmax":
      return (
        <g>
          {[0.28, 0.9, 0.42, 0.18, 0.1, 0.06].map((h, i) => (
            <rect key={i} data-bar x={30 + i * 32} y={84 - h * 70} width={20} height={h * 70} rx={2} fill={i === 1 ? amber : frost} opacity={i === 1 ? 1 : 0.4} />
          ))}
          <line x1={20} x2={220} y1={84.5} y2={84.5} stroke={frost} strokeOpacity={0.3} />
        </g>
      );
    case "gradcam":
      return (
        <g>
          <rect x={70} y={10} width={100} height={76} rx={6} fill="none" stroke={frost} strokeOpacity={0.4} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M84 ${26 + i * 11} Q120 ${20 + i * 11} 156 ${26 + i * 11}`} fill="none" stroke={frost} strokeOpacity={0.25} />
          ))}
          <rect data-heat x={70} y={10} width={100} height={76} rx={6} fill={amber} opacity={0.28} />
          <line x1={125} x2={125} y1={6} y2={90} stroke={frost} strokeOpacity={0.7} />
        </g>
      );
  }
}
