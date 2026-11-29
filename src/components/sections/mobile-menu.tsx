"use client";

import { ArrowUpRight } from "lucide-react";
import type { NavLink } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { SmartLink } from "@/components/ui/smart-link";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  links: NavLink[];
  activeHref: string;
  name: string;
  resumeUrl: string;
  githubUrl: string;
}

/** Mobile navigation sheet. Loaded on first open so Radix stays off first load. */
export function MobileMenu({
  open,
  onOpenChange,
  links,
  activeHref,
  name,
  resumeUrl,
  githubUrl,
}: MobileMenuProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="max-w-xs bg-background p-6">
        <SheetHeader className="pr-8">
          <SheetTitle className="font-mono text-sm font-semibold text-foreground">
            {name}
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            AI/ML Engineer · PyTorch First-Principles
          </SheetDescription>
        </SheetHeader>

        <Separator className="my-5" />

        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {links.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => onOpenChange(false)}
                className={cn(
                  "interactive-quiet rounded-lg border px-3 py-2.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "border-accent bg-card text-foreground"
                    : "border-transparent text-foreground/85 hover:bg-foreground/[0.05] hover:text-foreground focus-visible:bg-foreground/[0.05] focus-visible:text-foreground"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <Separator className="my-5" />

        <div className="flex flex-col gap-2.5">
          <SmartLink
            href={resumeUrl}
            className="interactive-quiet inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-foreground px-4 py-2.5 font-mono text-xs font-semibold text-background hover:bg-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Resume</span>
            <ArrowUpRight className="size-3.5" />
          </SmartLink>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-quiet inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 font-mono text-xs font-medium text-foreground hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <GitHubIcon className="size-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
