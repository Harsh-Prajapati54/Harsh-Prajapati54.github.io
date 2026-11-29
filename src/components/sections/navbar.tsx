"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, Menu } from "lucide-react";
import type { NavLink } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { SmartLink } from "@/components/ui/smart-link";
import { cn } from "@/lib/utils";

const loadMobileMenu = () =>
  import("@/components/sections/mobile-menu").then((mod) => mod.MobileMenu);
const MobileMenu = dynamic(loadMobileMenu, { ssr: false });

export interface NavbarProps {
  links: NavLink[];
  name: string;
  monogram: string;
  resumeUrl: string;
  githubUrl: string;
}

/**
 * Sticky navigation. The active section comes from an IntersectionObserver
 * (no per-scroll layout reads). One amber indicator moves between links with a
 * CSS transition (interruptible: it retargets from wherever it is).
 */
export function Navbar({ links, name, monogram, resumeUrl, githubUrl }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileRequested, setMobileRequested] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const placedRef = useRef(false);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting);
        // The last section in document order that crosses the reading line wins.
        let current = "";
        for (const el of sections) if (visible.get(el.id)) current = `#${el.id}`;
        setActiveHref(current);
      },
      // A thin band 30–35% down the viewport acts as the reading line.
      { rootMargin: "-30% 0px -65% 0px" }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [links]);

  useLayoutEffect(() => {
    const indicator = indicatorRef.current;
    const nav = navRef.current;
    if (!indicator || !nav) return;
    const link = activeHref
      ? nav.querySelector<HTMLAnchorElement>(`a[href="${activeHref}"]`)
      : null;
    if (!link) {
      indicator.style.opacity = "0";
      return;
    }
    const inset = 12;
    const x = link.offsetLeft + inset;
    const scaleX = Math.max(0, link.offsetWidth - inset * 2) / 100;
    // First placement jumps; later changes glide (state transition).
    indicator.dataset.glide = placedRef.current ? "true" : "false";
    placedRef.current = true;
    indicator.style.transform = `translateX(${x}px) scaleX(${scaleX})`;
    indicator.style.opacity = "1";
  }, [activeHref]);

  const prefetchMenu = useCallback(() => {
    void loadMobileMenu();
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="interactive-quiet group inline-flex items-center gap-2.5 rounded-md text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="interactive-quiet inline-flex size-7 items-center justify-center rounded-md border border-border-strong bg-card font-mono text-xs font-semibold text-foreground group-hover:border-accent group-hover:text-accent group-focus-visible:border-accent group-focus-visible:text-accent">
            {monogram}
          </span>
          <span className="interactive-quiet font-mono text-sm font-medium tracking-tight text-foreground group-hover:text-accent group-focus-visible:text-accent">
            {name}
          </span>
        </a>

        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="relative hidden items-center gap-1 md:flex"
        >
          {links.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "interactive-quiet relative rounded-md px-3 py-1.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground focus-visible:bg-foreground/[0.05] focus-visible:text-foreground"
                )}
              >
                {item.label}
              </a>
            );
          })}
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="nav-indicator pointer-events-none absolute -bottom-px left-0 h-0.5 w-[100px] origin-left bg-accent opacity-0"
          />
        </nav>

        <div className="flex items-center gap-2">
          <SmartLink
            href={resumeUrl}
            className="interactive-quiet hidden sm:inline-flex items-center gap-1 rounded-full border border-foreground bg-foreground px-3.5 py-1.5 font-mono text-xs font-semibold text-background hover:border-accent hover:bg-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Resume</span>
            <ArrowUpRight className="size-3.5" />
          </SmartLink>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="interactive-quiet inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <GitHubIcon className="size-4" />
          </a>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-expanded={mobileOpen}
            onPointerEnter={prefetchMenu}
            onFocus={prefetchMenu}
            onClick={() => {
              setMobileRequested(true);
              setMobileOpen(true);
            }}
            className="interactive-quiet inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:border-border-strong hover:bg-card-elevated focus-visible:border-border-strong focus-visible:bg-card-elevated md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Menu className="size-4" />
          </button>

          {mobileRequested ? (
            <MobileMenu
              open={mobileOpen}
              onOpenChange={setMobileOpen}
              links={links}
              activeHref={activeHref}
              name={name}
              resumeUrl={resumeUrl}
              githubUrl={githubUrl}
            />
          ) : null}
        </div>
      </div>
    </header>
  );
}
