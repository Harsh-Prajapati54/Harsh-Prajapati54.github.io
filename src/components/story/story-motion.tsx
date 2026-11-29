"use client";

import { useEffect, useRef, useState } from "react";
import { Flip } from "gsap/Flip";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { loadScrollEngine } from "@/lib/motion/scroll-engine";
import { DUR, EASE, MQ } from "@/lib/motion/tokens";
import { FIGURE_H, FIGURE_W, type Beat } from "@/data/how-i-build-geometry";
import { FigureLabels, nodeBox } from "@/components/story/story-figure";

gsap.registerPlugin(Flip, MorphSVGPlugin, ScrollTrigger);

interface StoryMotionProps {
  beats: Beat[];
  onReady: () => void;
}

/**
 * Pinned "How I build" sequence. One persistent figure: nodes move between
 * each beat's layout with Flip.fit, links reshape with MorphSVG.
 * Desktop: scrubbed by scroll. Touch / narrow: each beat plays on entry.
 */
export default function StoryMotion({ beats, onReady }: StoryMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const [engineReady, setEngineReady] = useState(false);
  const [layoutKey, setLayoutKey] = useState(0);
  const [built, setBuilt] = useState(false);
  const nodeCount = beats[0].nodes.length;
  const linkCount = beats[0].links.length;

  useEffect(() => {
    let alive = true;
    void loadScrollEngine().then(() => {
      if (alive) setEngineReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  // Rebuild when the figure width changes (positions come from layout).
  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;
    let width = figure.clientWidth;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new ResizeObserver(() => {
      if (Math.abs(figure.clientWidth - width) < 2) return;
      width = figure.clientWidth;
      clearTimeout(timer);
      timer = setTimeout(() => setLayoutKey((key) => key + 1), 200);
    });
    observer.observe(figure);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (built) onReady();
  }, [built, onReady]);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!engineReady || !root) return;

      const q = <T extends Element>(selector: string) =>
        Array.from(root.querySelectorAll<T>(selector));
      const nodes = q<HTMLElement>("[data-node]");
      const frostLayers = q<HTMLElement>("[data-node] [data-frost]");
      const amberLayers = q<HTMLElement>("[data-node] [data-amber]");
      const paths = q<SVGPathElement>("[data-link]");
      const copies = q<HTMLElement>("[data-copy]");
      const captions = q<HTMLElement>("[data-caption]");
      const labelLayers = q<HTMLElement>("[data-labels]");
      const slots = beats.map((_, k) => q<HTMLElement>(`[data-slots="${k}"] [data-slot]`));
      const step = root.querySelector<HTMLElement>("[data-step]");

      // Place every node on beat 1's layout, then measure the other layouts.
      nodes.forEach((node, i) =>
        gsap.set(node, Flip.fit(node, slots[0][i], { scale: true, getVars: true }) as gsap.TweenVars)
      );
      const fits = beats.map((_, k) =>
        nodes.map(
          (node, i) =>
            Flip.fit(node, slots[k][i], { scale: true, getVars: true }) as gsap.TweenVars
        )
      );

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: EASE.inOut, duration: 0.7 },
        onUpdate: () => {
          if (step) step.textContent = String(Math.min(beats.length, Math.round(tl.time()) + 1));
        },
      });
      tl.addLabel("b0", 0);

      beats.forEach((beat, k) => {
        if (k === 0) return;
        const at = k - 1 + 0.15;
        nodes.forEach((node, i) => tl.to(node, fits[k][i], at));
        frostLayers.forEach((layer, i) => tl.to(layer, { opacity: beat.nodes[i].frost }, at));
        amberLayers.forEach((layer, i) => tl.to(layer, { opacity: beat.nodes[i].amber }, at));
        paths.forEach((path, j) => tl.to(path, { morphSVG: beat.links[j] }, at));
        tl.to(labelLayers[k - 1], { opacity: 0, duration: 0.25, ease: EASE.out }, at);
        tl.to(labelLayers[k], { opacity: 1, duration: 0.25, ease: EASE.out }, at + 0.45);
        tl.to([copies[k - 1], captions[k - 1]], { opacity: 0, y: -8, duration: 0.3, ease: EASE.out }, at);
        tl.fromTo(
          [copies[k], captions[k]],
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.3, ease: EASE.out, immediateRender: false },
          at + 0.4
        );
        tl.addLabel(`b${k}`, k);
      });

      const track = root.querySelector<HTMLElement>("[data-track]");
      const mm = gsap.matchMedia();

      // Desktop: the playhead follows scroll 1:1 (the tweens carry inOut).
      mm.add(MQ.desktop, () => {
        ScrollTrigger.create({
          trigger: track,
          start: "top top+=64",
          end: "bottom bottom",
          scrub: true,
          animation: tl,
        });
      });

      // Touch / narrow: each beat plays when its share of the track is reached.
      mm.add(MQ.compact, () => {
        let current = 0;
        ScrollTrigger.create({
          trigger: track,
          start: "top top+=64",
          end: "bottom bottom",
          onUpdate: (self) => {
            const k = Math.min(beats.length - 1, Math.floor(self.progress * beats.length));
            if (k === current) return;
            current = k;
            // Playhead moves evenly; the tweens inside carry the inOut curve.
            tl.tweenTo(`b${k}`, { duration: DUR.slow, ease: "none" });
          },
        });
      });

      setBuilt(true);
      return () => {
        mm.revert();
        tl.kill();
      };
    },
    { scope: rootRef, dependencies: [engineReady, layoutKey], revertOnUpdate: true }
  );

  return (
    <div ref={rootRef} className={built ? undefined : "invisible"}>
      <div data-track className="story-track relative">
        <div className="story-panel sticky top-16 grid grid-cols-1 items-center gap-8 py-6 lg:grid-cols-2 lg:gap-12">
          {/* Beat copy: all four stay in the DOM; only the active one is visible. */}
          <div className="order-2 lg:order-1">
            <div aria-hidden="true" className="mb-4 font-mono text-xs text-muted-foreground">
              <span data-step>1</span> / {beats.length}
            </div>
            <div className="grid">
              {beats.map((beat, k) => (
                <article
                  key={beat.id}
                  data-copy
                  className="[grid-area:1/1]"
                  style={{ opacity: k === 0 ? 1 : 0 }}
                >
                  <h3 className="font-serif text-2xl leading-snug tracking-tight text-foreground sm:text-3xl">
                    {beat.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {beat.body}
                  </p>
                  {beat.sources ? (
                    <ul className="mt-4 space-y-1 text-sm text-foreground/85">
                      {beat.sources.map((source) => (
                        <li key={source}>{source}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>

          <figure className="order-1 m-0 lg:order-2">
            <div
              ref={figureRef}
              className="relative aspect-[4/3] w-full rounded-xl border border-border bg-card"
            >
              {/* Hidden per-beat layouts that Flip measures. */}
              {beats.map((beat, k) => (
                <div key={beat.id} data-slots={k} aria-hidden="true" className="invisible absolute inset-0">
                  {beat.nodes.map((node, i) => (
                    <span key={i} data-slot className="absolute" style={nodeBox(node)} />
                  ))}
                </div>
              ))}

              <svg
                aria-hidden="true"
                viewBox={`0 0 ${FIGURE_W} ${FIGURE_H}`}
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full overflow-visible"
              >
                {Array.from({ length: linkCount }, (_, j) => (
                  <path
                    key={j}
                    data-link
                    d={beats[0].links[j]}
                    fill="none"
                    stroke="var(--frost)"
                    strokeOpacity={0.4}
                    strokeWidth={1}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>

              {Array.from({ length: nodeCount }, (_, i) => (
                <span
                  key={i}
                  data-node
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[100px] w-[100px] rounded-[2px]"
                >
                  <span
                    data-frost
                    className="absolute inset-0 rounded-[2px] bg-foreground"
                    style={{ opacity: beats[0].nodes[i].frost }}
                  />
                  <span
                    data-amber
                    className="absolute inset-0 rounded-[2px] bg-accent"
                    style={{ opacity: beats[0].nodes[i].amber }}
                  />
                </span>
              ))}

              {beats.map((beat, k) => (
                <FigureLabels
                  key={beat.id}
                  labels={beat.labels}
                  className="pointer-events-none"
                  style={{ opacity: k === 0 ? 1 : 0 }}
                  data-labels
                />
              ))}
            </div>
            <div className="mt-3 grid">
              {beats.map((beat, k) => (
                <figcaption
                  key={beat.id}
                  data-caption
                  className="text-sm text-muted-foreground [grid-area:1/1]"
                  style={{ opacity: k === 0 ? 1 : 0 }}
                >
                  {beat.caption}
                </figcaption>
              ))}
            </div>
          </figure>
        </div>
      </div>
    </div>
  );
}
