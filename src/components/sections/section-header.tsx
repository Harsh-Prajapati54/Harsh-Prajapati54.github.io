import { RevealHeading } from "@/components/motion/reveal-heading";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/**
 * Section header (`01 / Selected Systems`); the title reveals line by line.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-8 md:mb-10", className)}>
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
        <span className="inline-flex items-center rounded-md border border-border bg-card px-2 py-0.5 font-semibold text-foreground/85">
          {index}
        </span>
        <span className="text-muted-foreground">/ {eyebrow}</span>
      </div>
      <RevealHeading className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </RevealHeading>
      {subtitle ? (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
