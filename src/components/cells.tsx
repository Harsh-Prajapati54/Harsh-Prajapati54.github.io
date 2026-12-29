export type CellTone =
  | "ink"
  | "muted"
  | "accent"
  | "empty"
  | "code"
  | "code-empty";

const tones: Record<CellTone, string> = {
  ink: "bg-graphite",
  muted: "bg-muted",
  accent: "bg-orange",
  empty: "border border-muted",
  code: "bg-code-keyword",
  "code-empty": "border border-code-gutter",
};

interface CellsProps {
  cells: CellTone[];
  /** Sets columns, gap and width, e.g. "grid-cols-8 gap-1 w-47". */
  className: string;
  /** Text for screen readers. Leave out when the text beside it says the same. */
  label?: string;
}

/** The one small square that every drawing on the page is built from. */
export function Cells({ cells, className, label }: CellsProps) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`grid shrink-0 ${className}`}
    >
      {cells.map((tone, index) => (
        <span key={index} className={`aspect-square ${tones[tone]}`} />
      ))}
    </div>
  );
}
