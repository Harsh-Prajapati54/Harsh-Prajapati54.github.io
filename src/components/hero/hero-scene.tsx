"use client";

import { useEffect, useRef, useState } from "react";
import { DUR, MQ } from "@/lib/motion/tokens";

const CELL = 32;
const MAX_SHIFT = 24;

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

function isLowPower() {
  const nav = navigator as NavigatorWithHints;
  return (
    nav.connection?.saveData === true ||
    (nav.deviceMemory !== undefined && nav.deviceMemory <= 4) ||
    (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 4)
  );
}

/**
 * The hero's one ambient piece. A static CSS grid renders first and stays as
 * the fallback (no WebGL, reduced motion, low-power devices, data saver). The
 * shader loads after first paint, brightens cells near the pointer on desktop
 * and shifts up to 24px with scroll. It draws only when something changes and
 * stops entirely while the hero is offscreen.
 */
export function HeroScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const section = wrap?.closest("section");
    if (!wrap || !canvas || !section) return;
    if (window.matchMedia(MQ.reduce).matches || isLowPower()) return;

    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const { createAttentionGrid } = await import("@/lib/motion/attention-grid");
      if (disposed) return;
      const fine = window.matchMedia(MQ.finePointer).matches;
      const grid = createAttentionGrid(canvas, { cell: CELL, maxDpr: fine ? 1.5 : 1 });
      if (!grid) return;

      let inView = true;
      let raf = 0;
      let target = { x: -9999, y: -9999, amount: 0 };
      const current = { x: -9999, y: -9999, amount: 0 };
      let lastTime = 0;

      const frame = (time: number) => {
        raf = 0;
        const dt = lastTime ? Math.min(64, time - lastTime) : 16;
        lastTime = time;
        // Ease toward the pointer; ramp in over ~base, decay over ~slow.
        const follow = 1 - Math.exp(-dt / 60);
        const tau = (target.amount > current.amount ? DUR.base : DUR.slow) * 1000 / 3;
        current.x += (target.x - current.x) * follow;
        current.y += (target.y - current.y) * follow;
        current.amount += (target.amount - current.amount) * (1 - Math.exp(-dt / tau));
        grid.setPointer(current.x, current.y, current.amount);
        grid.render();
        const settled =
          Math.abs(target.amount - current.amount) < 0.005 &&
          Math.abs(target.x - current.x) < 0.5 &&
          Math.abs(target.y - current.y) < 0.5;
        if (!settled && inView) raf = requestAnimationFrame(frame);
        else lastTime = 0;
      };
      const kick = () => {
        if (!raf && inView) raf = requestAnimationFrame(frame);
      };

      const resize = () => grid.resize(wrap.clientWidth, wrap.clientHeight);
      resize();
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(wrap);

      const onMove = (event: PointerEvent) => {
        const rect = wrap.getBoundingClientRect();
        target = { x: event.clientX - rect.left, y: event.clientY - rect.top, amount: 1 };
        if (current.amount < 0.01) {
          current.x = target.x;
          current.y = target.y;
        }
        kick();
      };
      const onLeave = () => {
        target = { ...target, amount: 0 };
        kick();
      };
      if (fine) {
        section.addEventListener("pointermove", onMove, { passive: true });
        section.addEventListener("pointerleave", onLeave, { passive: true });
      }

      let scrollRaf = 0;
      const onScroll = () => {
        if (scrollRaf || !inView) return;
        scrollRaf = requestAnimationFrame(() => {
          scrollRaf = 0;
          const shift = Math.min(MAX_SHIFT, window.scrollY * 0.06);
          wrap.style.transform = `translate3d(0, ${-shift}px, 0)`;
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });

      const io = new IntersectionObserver(([entry]) => {
        inView = entry?.isIntersecting ?? true;
        if (!inView && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      });
      io.observe(section);

      setLive(true);
      cleanup = () => {
        cancelAnimationFrame(raf);
        cancelAnimationFrame(scrollRaf);
        resizeObserver.disconnect();
        io.disconnect();
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("scroll", onScroll);
        grid.destroy();
      };
    };

    // After first paint and the intro's first beats, when the browser is idle.
    const kickoff = () => void start();
    const idle =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(kickoff, { timeout: 3000 })
        : undefined;
    const timeout = idle === undefined ? setTimeout(kickoff, 1800) : undefined;

    return () => {
      disposed = true;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timeout !== undefined) clearTimeout(timeout);
      cleanup();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -bottom-6 top-0"
    >
      <div className="hero-grid-fallback absolute inset-0" data-hidden={live ? "" : undefined} />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
