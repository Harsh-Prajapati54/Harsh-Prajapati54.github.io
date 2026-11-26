import { cn } from "@/lib/utils";

interface DemoFallbackProps {
  title: string;
  summary: string;
  heightClass?: string;
  className?: string;
}

/**
 * Clean static fallback displayed while a lazy code-split interactive demo
 * chunk is loading or when rendered without interactive hydration.
 */
export function DemoFallback({
  title,
  summary,
  heightClass = "min-h-[260px]",
  className,
}: DemoFallbackProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col justify-between rounded-xl border border-border bg-card p-5",
        heightClass,
        className
      )}
    >
      <div>
        <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Interactive Simulation
        </div>
        <h4 className="mt-1.5 text-sm font-semibold text-foreground">
          {title}
        </h4>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          {summary}
        </p>
      </div>
      <div className="mt-4 rounded-lg border border-dashed border-border-strong bg-background/60 px-3 py-2 font-mono text-[11px] text-muted-foreground">
        Loading interactive visualization module...
      </div>
    </div>
  );
}
