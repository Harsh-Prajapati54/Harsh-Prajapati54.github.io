"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { SmartLink } from "@/components/ui/smart-link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

/**
 * Sticky editorial navigation bar with active section scroll-spy,
 * dark/light palette toggle, and an accessible slide-over mobile drawer.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");

  useEffect(() => {
    const sectionIds = portfolioData.navLinks
      .map((link) => link.href.replace(/^#/, ""))
      .filter(Boolean);

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActiveFromScroll = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (window.scrollY < 120) {
        setActiveHref("");
        return;
      }

      if (docHeight - scrollBottom < 64) {
        setActiveHref(`#${sectionIds[sectionIds.length - 1]}`);
        return;
      }

      const anchorLine = window.scrollY + 140;
      let current = "";
      for (const el of elements) {
        if (el.offsetTop <= anchorLine) {
          current = `#${el.id}`;
        }
      }
      setActiveHref(current);
    };

    const observer = new IntersectionObserver(
      () => {
        updateActiveFromScroll();
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    updateActiveFromScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveFromScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <a
          href="#top"
          onClick={() => setActiveHref("")}
          className="interactive-quiet group inline-flex items-center gap-2.5 rounded-md text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="interactive-quiet inline-flex size-7 items-center justify-center rounded-md border border-border-strong bg-card font-mono text-xs font-semibold text-foreground group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground group-focus-visible:border-accent group-focus-visible:bg-accent group-focus-visible:text-accent-foreground">
            {portfolioData.profile.monogram}
          </span>
          <span className="interactive-quiet font-mono text-sm font-medium tracking-tight text-foreground group-hover:text-accent group-focus-visible:text-accent">
            {portfolioData.profile.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {portfolioData.navLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "interactive-quiet relative rounded-md px-3 py-1.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "bg-accent-tint text-accent font-semibold"
                    : "text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground focus-visible:bg-foreground/[0.05] focus-visible:text-foreground"
                )}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-accent"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Right CTAs, Theme Toggle & Mobile Menu */}
        <div className="flex items-center gap-2">
          <SmartLink
            href={portfolioData.links.resumePdf}
            placeholderNote="Add your Resume PDF URL in src/data/portfolio.ts ([INSERT_RESUME_PDF_URL])"
            className="interactive-quiet hidden sm:inline-flex items-center gap-1 rounded-full border border-accent bg-accent px-3.5 py-1.5 font-mono text-xs font-semibold text-accent-foreground hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Resume</span>
            <ArrowUpRight className="size-3.5" />
          </SmartLink>

          <a
            href={portfolioData.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="interactive-quiet inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-accent hover:border-accent/60 hover:bg-accent-tint focus-visible:border-accent/60 focus-visible:bg-accent-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <GitHubIcon className="size-4" />
          </a>

          <ThemeToggle />

          {/* Mobile Drawer */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="interactive-quiet inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:border-border-strong hover:bg-card-elevated focus-visible:border-border-strong focus-visible:bg-card-elevated md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Menu className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="max-w-xs bg-background p-6">
              <SheetHeader className="pr-8">
                <SheetTitle className="font-mono text-sm font-semibold text-foreground">
                  {portfolioData.profile.name}
                </SheetTitle>
                <SheetDescription className="text-xs text-muted-foreground">
                  AI/ML Engineer · PyTorch First-Principles
                </SheetDescription>
              </SheetHeader>

              <Separator className="my-5" />

              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {portfolioData.navLinks.map((item) => {
                  const isActive = activeHref === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => {
                        setActiveHref(item.href);
                        setMobileOpen(false);
                      }}
                      className={cn(
                        "interactive-quiet rounded-lg px-3 py-2.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isActive
                          ? "border border-accent/40 bg-accent-tint font-semibold text-accent"
                          : "text-foreground/85 hover:bg-foreground/[0.05] hover:text-foreground focus-visible:bg-foreground/[0.05] focus-visible:text-foreground"
                      )}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              <Separator className="my-5" />

              <div className="flex flex-col gap-2.5">
                <ThemeToggle showLabel />

                <SmartLink
                  href={portfolioData.links.resumePdf}
                  placeholderNote="Add your Resume PDF URL in src/data/portfolio.ts ([INSERT_RESUME_PDF_URL])"
                  className="interactive-quiet inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 font-mono text-xs font-semibold text-accent-foreground hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="size-3.5" />
                </SmartLink>

                <a
                  href={portfolioData.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-quiet inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 font-mono text-xs font-medium text-accent hover:border-accent/60 hover:bg-accent-tint focus-visible:border-accent/60 focus-visible:bg-accent-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <GitHubIcon className="size-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
