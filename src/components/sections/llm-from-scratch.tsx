import { Cells, type CellTone } from "@/components/cells";
import { HalfProject } from "@/components/sections/half-project";
import { portfolio } from "@/data/portfolio";

const input: CellTone[] = [
  "ink",
  "empty",
  "muted",
  "ink",
  "muted",
  "empty",
  "ink",
  "empty",
];
/** The same tokens moved one place to the left, plus the next one to guess. */
const target: CellTone[] = [...input.slice(1), "accent"];

export function LlmFromScratch() {
  return (
    <HalfProject
      project={portfolio.llmFromScratch}
      caption="The model learns to guess the next token."
      className="md:pr-10"
    >
      <Cells
        cells={[...input, ...target]}
        label="Two rows of 8 squares. The second row is the first moved by one place, and its last square is the token to guess."
        className="w-full max-w-85 grid-cols-8 gap-1.5"
      />
    </HalfProject>
  );
}
