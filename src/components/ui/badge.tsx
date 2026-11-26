import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-border bg-foreground/[0.05] text-foreground/85",
        outline:
          "border-border bg-transparent text-muted-foreground",
        subtle:
          "border-border bg-card text-muted-foreground",
        accent:
          "border-accent/45 bg-accent-tint text-accent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export type StatusKind =
  | "completed"
  | "in-progress"
  | "planned"
  | "merged"
  | "open"
  | "draft";

const STATUS_META: Record<
  StatusKind,
  { label: string; classes: string; indicatorClass: string }
> = {
  completed: {
    label: "Completed",
    classes: "border-solid border-foreground bg-foreground text-background",
    indicatorClass: "bg-background",
  },
  merged: {
    label: "Merged",
    classes: "border-solid border-foreground bg-foreground text-background",
    indicatorClass: "bg-background",
  },
  "in-progress": {
    label: "In progress",
    classes: "border-solid border-accent/60 bg-accent-tint text-accent",
    indicatorClass: "bg-accent",
  },
  open: {
    label: "Open",
    classes: "border-solid border-accent/60 bg-accent-tint text-accent",
    indicatorClass: "bg-accent",
  },
  planned: {
    label: "Planned",
    classes:
      "border-dashed border-foreground/35 bg-transparent text-foreground/75",
    indicatorClass: "border border-foreground/60 bg-transparent",
  },
  draft: {
    label: "Draft",
    classes:
      "border-dashed border-foreground/35 bg-transparent text-foreground/75",
    indicatorClass: "border border-foreground/60 bg-transparent",
  },
};

export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  status: StatusKind;
  label?: string;
}

/**
 * 3-colour accessible status badge differentiating Completed / In progress /
 * Planned and Merged / Open / Draft strictly via solid fill, accent-tinted
 * outline, and dashed border treatments without extra hues.
 */
export function StatusBadge({
  status,
  label,
  className,
  ...props
}: StatusBadgeProps) {
  const meta = STATUS_META[status];

  return (
    <span
      data-status={status}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider",
        meta.classes,
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full", meta.indicatorClass)}
      />
      <span>{label ?? meta.label}</span>
    </span>
  );
}
