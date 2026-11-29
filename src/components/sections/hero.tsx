import { ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { SmartLink } from "@/components/ui/smart-link";
import { NumberTicker } from "@/components/motion/number-ticker";
import { HeroScene } from "@/components/hero/hero-scene";
import { HeroTagline } from "@/components/hero/hero-tagline";
import heroTokens from "@/data/demos/hero-tokens.json";

/**
 * Hero. The headline is static and visible from first paint (it is the LCP
 * element). During the once-per-session intro the tagline is generated token
 * by token over a causal attention mask. Behind it, the static attention grid
 * upgrades to WebGL.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border bg-background"
    >
      <div className="hero-scene pointer-events-none absolute inset-0">
        <HeroScene />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        {/* Eyebrow Badge */}
        <div className="mb-6">
          <Badge
            variant="default"
            className="rounded-full border-border bg-card px-3.5 py-1 font-mono text-[11px] font-medium tracking-wide text-foreground/85"
          >
            <span className="size-1.5 rounded-full bg-foreground/60" />
            {portfolioData.profile.eyebrowBadge}
          </Badge>
        </div>

        {/* Main Heading — visible immediately at first paint (LCP) */}
        <h1 className="max-w-4xl font-serif text-[2.5rem] leading-[1.06] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem]">
          <span className="block">{portfolioData.profile.heroHeadlineLead}</span>
          <span className="block italic text-foreground/85">
            {portfolioData.profile.heroHeadlineEmphasis}
          </span>
        </h1>

        {/* Tagline — one-time causal-arc token signature animation */}
        <HeroTagline
          text={portfolioData.profile.heroSubheadline}
          tokens={heroTokens.tokens}
          attention={heroTokens.attention}
          className="mt-6 max-w-2xl"
        />

        {/* Primary CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-semibold text-background hover:bg-accent focus-visible:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Explore Projects</span>
            <ArrowDownRight className="size-4" />
          </a>

          <a
            href={portfolioData.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <GitHubIcon className="size-4" />
            <span>View GitHub</span>
            <ArrowUpRight className="size-3.5" />
          </a>

          <SmartLink
            href={portfolioData.links.resumePdf}
            className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg border border-border-strong bg-card px-5 text-sm font-medium text-foreground hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <FileText className="size-4" />
            <span>Download CV</span>
          </SmartLink>
        </div>

        {/* Compact Monospace Metric Strip */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-xl border border-border bg-card sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.heroMetrics.map((metric, idx) => (
            <div
              key={metric.id}
              className={`flex flex-col justify-between p-5 ${
                idx !== 0 ? "border-t border-border sm:border-t-0" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-border" : ""} ${
                idx >= 2 ? "sm:border-t sm:border-border lg:border-t-0" : ""
              } ${idx > 0 ? "lg:border-l lg:border-border" : ""}`}
            >
              <div className="font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-[1.65rem]">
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
