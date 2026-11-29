import type { CSSProperties, HTMLAttributes } from "react";
import {
  FIGURE_H,
  FIGURE_W,
  type Beat,
  type FigureLabel,
  type FigureNode,
} from "@/data/how-i-build-geometry";
import { cn } from "@/lib/utils";

/** Percent box for a node defined in viewBox units. */
export function nodeBox(node: FigureNode): CSSProperties {
  return {
    left: `${(node.x / FIGURE_W) * 100}%`,
    top: `${(node.y / FIGURE_H) * 100}%`,
    width: `${(node.w / FIGURE_W) * 100}%`,
    height: `${(node.h / FIGURE_H) * 100}%`,
  };
}

export function labelStyle(label: FigureLabel): CSSProperties {
  const shift =
    label.align === "middle" ? "-50%" : label.align === "end" ? "-100%" : "0";
  return {
    left: `${(label.x / FIGURE_W) * 100}%`,
    top: `${(label.y / FIGURE_H) * 100}%`,
    transform: `translate(${shift}, -50%)`,
  };
}

export function FigureLabels({
  labels,
  className,
  ...rest
}: { labels: FigureLabel[] } & HTMLAttributes<HTMLDivElement> & {
  "data-labels"?: boolean;
}) {
  return (
    <div aria-hidden="true" className={cn("absolute inset-0", className)} {...rest}>
      {labels.map((label) => (
        <span
          key={label.text}
          className="absolute whitespace-nowrap font-mono text-[11px] text-muted-foreground"
          style={labelStyle(label)}
        >
          {label.text}
        </span>
      ))}
    </div>
  );
}

/**
 * One beat's figure, drawn from data with no motion. Used for the server
 * render, without JavaScript and with reduced motion.
 */
export function StoryFigure({ beat }: { beat: Beat }) {
  return (
    <figure className="m-0">
      <div className="relative aspect-[4/3] w-full rounded-xl border border-border bg-card">
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${FIGURE_W} ${FIGURE_H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          {beat.links.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="var(--frost)"
              strokeOpacity={0.4}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        {beat.nodes.map((node, i) =>
          node.frost === 0 && node.amber === 0 ? null : (
            <span key={i} aria-hidden="true" className="absolute rounded-[2px]" style={nodeBox(node)}>
              <span className="absolute inset-0 rounded-[2px] bg-foreground" style={{ opacity: node.frost }} />
              <span className="absolute inset-0 rounded-[2px] bg-accent" style={{ opacity: node.amber }} />
            </span>
          )
        )}
        <FigureLabels labels={beat.labels} />
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">{beat.caption}</figcaption>
    </figure>
  );
}
