"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { SmartLink } from "@/components/ui/smart-link";
import { NumberTicker } from "@/components/motion/number-ticker";

/**
 * Above-the-fold Hero with GSAP kinetic line reveal, concise positioning,
 * primary CTAs, and monospace benchmark metric strip.
 */
export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-hero-animate]"), {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden border-b border-border bg-background"
    >
      {/* Restrained architectural grid derived solely from text opacity tint */}
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        {/* Eyebrow Badge */}
        <div data-hero-animate className="mb-6">
          <Badge
            variant="default"
            className="rounded-full border-border bg-card px-3.5 py-1 font-mono text-[11px] font-medium tracking-wide text-foreground/85"
          >
            <span className="size-1.5 rounded-full bg-foreground/60" />
            {portfolioData.profile.eyebrowBadge}
          </Badge>
        </div>

        {/* Kinetic Headline */}
        <h1 className="max-w-4xl font-serif text-[2.5rem] leading-[1.06] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem]">
          <span className="block overflow-hidden">
            <span data-hero-animate className="block">
              {portfolioData.profile.heroHeadlineLead}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span
              data-hero-animate
              className="block italic text-foreground/85"
            >
              {portfolioData.profile.heroHeadlineEmphasis}
            </span>
          </span>
        </h1>

        {/* Subheadline */}
        <p
          data-hero-animate
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {portfolioData.profile.heroSubheadline}
        </p>

        {/* Primary CTAs */}
        <div
          data-hero-animate
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href="#work"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-accent-foreground shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Explore Projects</span>
            <ArrowDownRight className="size-4" />
          </a>

          <a
            href={portfolioData.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-medium text-accent transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <GitHubIcon className="size-4" />
            <span>View GitHub</span>
            <ArrowUpRight className="size-3.5" />
          </a>

          <SmartLink
            href={portfolioData.links.resumePdf}
            placeholderNote="Add your Resume PDF URL in src/data/portfolio.ts ([INSERT_RESUME_PDF_URL])"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-accent/45 bg-accent-tint px-5 text-sm font-medium text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <FileText className="size-4" />
            <span>Download CV</span>
          </SmartLink>
        </div>

        {/* Compact Monospace Metric Strip */}
        <div
          data-hero-animate
          className="mt-12 grid grid-cols-1 overflow-hidden rounded-xl border border-border bg-card shadow-xs sm:grid-cols-2 lg:grid-cols-4"
        >
          {portfolioData.heroMetrics.map((metric, idx) => (
            <div
              key={metric.id}
              className={`flex flex-col justify-between p-5 ${
                idx !== 0 ? "border-t border-border sm:border-t-0" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-border" : ""} ${
                idx >= 2 ? "sm:border-t sm:border-border lg:border-t-0" : ""
              } ${idx > 0 ? "lg:border-l lg:border-border" : ""}`}
            >
              <div className="font-mono text-2xl font-semibold tracking-tight text-accent sm:text-[1.65rem]">
                {metric.numericValue !== undefined ? (
                  <NumberTicker
                    value={metric.numericValue}
                    decimals={metric.decimals ?? 0}
                    suffix={metric.suffix ?? ""}
                  />
                ) : (
                  <span>{metric.value}</span>
                )}
              </div>
              <div className="mt-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  {metric.label}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  {metric.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
