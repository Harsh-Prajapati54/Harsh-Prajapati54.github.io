import type { ProjectChart } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface MetricChartProps {
  chart: ProjectChart;
  className?: string;
}

/**
 * 3-colour horizontal benchmark chart using GPU-only `transform: scaleX(...)`
 * and strict solid/outline/dashed/accent differentiation.
 */
export function MetricChart({ chart, className }: MetricChartProps) {
  const baselinePct =
    chart.baselineValue !== undefined
      ? Math.min(100, Math.max(0, (chart.baselineValue / chart.max) * 100))
      : null;

  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-4",
        className
      )}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
          {chart.title}
        </div>
        <div className="font-mono text-[11px] text-muted-foreground">
          Scale: 0 – {chart.max.toFixed(1)} {chart.unit}
        </div>
      </div>

      <div className="relative space-y-3">
        {chart.items.map((item) => {
          const ratio = Math.min(1, Math.max(0, item.value / chart.max));

          const barStyle =
            item.variant === "accent"
              ? "border-accent bg-accent"
              : item.variant === "solid"
                ? "border-foreground/70 bg-foreground/65"
                : item.variant === "outline"
                  ? "border-foreground/60 bg-foreground/10"
                  : "border-dashed border-foreground/45 bg-transparent";

          const valueColor =
            item.variant === "accent" ? "text-accent" : "text-foreground";

          return (
            <div key={item.label} className="space-y-1">
              <div className="flex items-baseline justify-between gap-2 font-mono text-xs">
                <span className="text-foreground/85">{item.label}</span>
                <span className={cn("font-semibold tabular-nums", valueColor)}>
                  {item.value.toFixed(3)}
                </span>
              </div>

              <div className="relative h-3 w-full overflow-hidden rounded-sm border border-border bg-background">
                {baselinePct !== null ? (
                  <div
                    aria-hidden="true"
                    style={{
                      transform: `translateX(${baselinePct}%)`,
                    }}
                    className="pointer-events-none absolute inset-0 z-10"
                  >
                    <div className="h-full w-px border-l border-dashed border-foreground/50" />
                  </div>
                ) : null}

                <div
                  role="img"
                  aria-label={`${item.label}: ${item.value.toFixed(3)} ${chart.unit}`}
                  style={{
                    transform: `scaleX(${ratio})`,
                    transformOrigin: "left center",
                    transition:
                      "transform var(--motion-duration-base) var(--motion-ease-out)",
                  }}
                  className={cn("h-full w-full rounded-xs border", barStyle)}
                />
              </div>

              {item.note ? (
                <div className="font-mono text-[10px] text-muted-foreground">
                  {item.note}
                </div>
              ) : null}
            </div>
          );
        })}

        {chart.baselineLabel && chart.baselineValue !== undefined ? (
          <div className="flex items-center gap-2 pt-1 font-mono text-[10px] text-muted-foreground">
            <span
              aria-hidden="true"
              className="inline-block w-3 border-t border-dashed border-foreground/55"
            />
            <span>
              Reference line: {chart.baselineLabel} (
              {chart.baselineValue.toFixed(3)})
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
