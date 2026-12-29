import { Cells, type CellTone } from "@/components/cells";

/** A 3 by 3 attention mask: each row sees itself and the ones before it. */
const cells = Array.from({ length: 9 }, (_, index): CellTone =>
  index % 3 <= Math.floor(index / 3) ? "accent" : "empty",
);

export function LogoMark() {
  return <Cells cells={cells} className="w-6 grid-cols-3 gap-0.5" />;
}
