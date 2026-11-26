import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}

/**
 * Static editorial Bento surface without decorative scroll reveals, hover lift,
 * tilt, or pointer glow.
 */
export function BentoCard({ children, className, style }: BentoCardProps) {
  return (
    <div
      style={style}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border bg-card",
        className
      )}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
