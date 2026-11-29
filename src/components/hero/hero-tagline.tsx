"use client";

import { useEffect, useRef } from "react";
import { DUR, EASE, INTRO_SESSION_KEY, MQ } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";

type Timeline = ReturnType<typeof import("gsap").gsap.timeline>;

interface HeroTaglineProps {
  text: string;
  tokens: string[];
  /** Optional lower-triangular attention weights; null draws the causal mask at even strength. */
  attention: number[][] | null;
  className?: string;
}

const SVG_NS = "http://www.w3.org/2000/svg";
const GENERATION_SECONDS = 1.6;
/** If the generator is not running by now, the CSS fallback has already shown the text. */
const LATE_START_MS = 2200;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * The tagline is "generated" token by token. Each new token draws thin arcs
 * back to the tokens before it (a causal mask), then everything settles into
 * the plain line. The real sentence is in the DOM from first paint; the
 * animated tokens are aria-hidden. Once per session; any key or click skips.
 */
export function HeroTagline({ text, tokens, attention, className }: HeroTaglineProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const root = rootRef.current;
    const overlay = overlayRef.current;
    const svg = svgRef.current;
    const caret = caretRef.current;
    if (!root || !overlay || !svg || !caret) return;
    if (!html.classList.contains("intro")) return;

    let finished = false;
    let tl: Timeline | null = null;

    const finish = () => {
      if (finished) return;
      finished = true;
      tl?.kill();
      html.classList.remove("intro");
      try {
        sessionStorage.setItem(INTRO_SESSION_KEY, "1");
      } catch {
        // Storage can be unavailable (private mode); the intro may replay.
      }
      delete root.dataset.generating;
      overlay.hidden = true;
      svg.replaceChildren();
      removeSkip();
    };

    const skip = () => finish();
    const removeSkip = () => {
      window.removeEventListener("keydown", skip, true);
      window.removeEventListener("pointerdown", skip, true);
    };
    window.addEventListener("keydown", skip, true);
    window.addEventListener("pointerdown", skip, true);

    if (performance.now() > LATE_START_MS) {
      finish();
      return;
    }

    void (async () => {
      const [{ gsap }, { DrawSVGPlugin }] = await Promise.all([
        import("@/lib/motion/gsap"),
        import("gsap/DrawSVGPlugin"),
        // Positions depend on the web font; do not wait more than 600ms for it.
        Promise.race([document.fonts?.ready, wait(600)]),
      ]);
      if (finished) return;
      if (performance.now() > LATE_START_MS + 400) {
        finish();
        return;
      }
      gsap.registerPlugin(DrawSVGPlugin);

      overlay.hidden = false;
      root.dataset.generating = "";

      const box = overlay.getBoundingClientRect();
      const spans = Array.from(overlay.querySelectorAll<HTMLSpanElement>("[data-tok]"));
      const rects = spans.map((span) => {
        const parts = span.getClientRects();
        const r = parts[parts.length - 1] ?? span.getBoundingClientRect();
        return {
          left: r.left - box.left,
          right: r.right - box.left,
          top: r.top - box.top,
          height: r.height,
          cx: r.left - box.left + r.width / 2,
        };
      });
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);

      // On narrow screens the sentence wraps a lot; keep arcs on one line there.
      const sameLineOnly = window.matchMedia(MQ.compact).matches;
      const groups: SVGPathElement[][] = rects.map((curr, i) => {
        const group: SVGPathElement[] = [];
        for (let j = 0; j < i; j++) {
          const prev = rects[j];
          const sameLine = Math.abs(curr.top - prev.top) < 4;
          if (sameLineOnly && !sameLine) continue;
          const dx = Math.abs(curr.cx - prev.cx);
          const lift = sameLine ? Math.min(26, Math.max(6, dx * 0.12)) : 10;
          const y0 = curr.top + 2;
          const y1 = prev.top + 2;
          const path = document.createElementNS(SVG_NS, "path");
          path.setAttribute(
            "d",
            `M${curr.cx.toFixed(1)} ${y0.toFixed(1)} Q${((curr.cx + prev.cx) / 2).toFixed(1)} ${(Math.min(y0, y1) - lift).toFixed(1)} ${prev.cx.toFixed(1)} ${y1.toFixed(1)}`
          );
          const weight = attention?.[i]?.[j];
          path.dataset.strength = String(weight === undefined ? 0.32 : 0.08 + 0.6 * weight);
          group.push(path);
        }
        return group;
      });
      svg.replaceChildren(...groups.flat());
      const allArcs = groups.flat();

      const stepSeconds = GENERATION_SECONDS / Math.max(1, spans.length);
      tl = gsap.timeline({ onComplete: finish });
      gsap.set(spans, { opacity: 0 });
      gsap.set(allArcs, { drawSVG: "0%", opacity: 0 });

      spans.forEach((span, i) => {
        const at = i * stepSeconds;
        const r = rects[i];
        tl!
          .set(caret, { x: r.right + 1, y: r.top, height: r.height, opacity: 1 }, at)
          .to(span, { opacity: 1, duration: DUR.fast, ease: EASE.out }, at);
        const group = groups[i];
        if (group.length) {
          tl!
            .to(
              group,
              {
                drawSVG: "100%",
                opacity: (_: number, el: SVGPathElement) => Number(el.dataset.strength),
                duration: DUR.fast,
                ease: EASE.draw,
              },
              at
            )
            // When the next token arrives, this step's arcs dim to a trace.
            .to(group, { opacity: 0.06, duration: DUR.base, ease: EASE.out }, at + stepSeconds);
        }
      });

      const settleAt = spans.length * stepSeconds + DUR.fast;
      tl.to(caret, { opacity: 0, duration: DUR.fast, ease: EASE.out }, settleAt).to(
        allArcs,
        { opacity: 0, duration: DUR.slow, ease: EASE.out },
        settleAt
      );
    })();

    return () => {
      removeSkip();
      tl?.kill();
    };
  }, [attention]);

  return (
    <div ref={rootRef} className={cn("hero-tagline relative", className)}>
      <p className="hero-tagline-text text-base leading-relaxed text-muted-foreground sm:text-lg">
        {text}
      </p>
      <div
        ref={overlayRef}
        aria-hidden="true"
        hidden
        className="pointer-events-none absolute inset-0 select-none"
      >
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {tokens.map((token, i) => (
            // Inline spans keep the exact wrapping of the real sentence.
            <span key={i} data-tok>
              {token}
            </span>
          ))}
        </p>
        <svg
          ref={svgRef}
          className="absolute inset-0 h-full w-full overflow-visible text-foreground"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeLinecap="round"
        />
        <span
          ref={caretRef}
          className="absolute left-0 top-0 w-[1.5px] bg-accent opacity-0"
        />
      </div>
    </div>
  );
}
