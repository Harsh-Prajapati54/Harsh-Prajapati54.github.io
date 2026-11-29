"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Frame shared by every demo. The "Illustration" caption shows only while the
 * demo's data file has `real: false`; a real export flips it off with no code
 * change.
 */
export function DemoFrame({
  title,
  real,
  source,
  controls,
  children,
  className,
}: {
  title: string;
  real: boolean;
  source: string;
  controls?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-xl border border-border bg-card p-4 sm:p-5", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {controls ? <div className="flex flex-wrap items-center gap-2">{controls}</div> : null}
      </div>
      <div className="mt-4">{children}</div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        {real ? null : (
          <span className="mr-1.5 rounded-sm border border-border-strong px-1.5 py-0.5 font-mono text-[10px] text-foreground">
            Illustration
          </span>
        )}
        {source}
      </p>
    </div>
  );
}

export function DemoButton({
  className,
  primary,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "interactive-quiet inline-flex h-8 items-center gap-1.5 rounded-md border px-3 font-mono text-xs font-medium cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        primary
          ? "border-foreground bg-foreground text-background hover:border-accent hover:bg-accent"
          : "border-border-strong bg-background text-foreground hover:border-accent hover:text-accent",
        className
      )}
    />
  );
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
