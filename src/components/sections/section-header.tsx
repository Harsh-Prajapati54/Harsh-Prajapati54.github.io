"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/**
 * Editorial section header with numbered prefix (`01 / Selected Systems`)
 * and subtle GSAP ScrollTrigger reveal.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  className,
}: SectionHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-reveal]"), {
        y: 14,
        opacity: 0,
        duration: 0.42,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={cn("mb-8 md:mb-10", className)}>
      <div
        data-reveal
        className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]"
      >
        <span className="inline-flex items-center rounded-md border border-border bg-card px-2 py-0.5 font-semibold text-foreground/85">
          {index}
        </span>
        <span className="text-muted-foreground">/ {eyebrow}</span>
      </div>
      <h2
        data-reveal
        className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          data-reveal
          className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base"
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
