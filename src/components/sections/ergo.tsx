import { Cells, type CellTone } from "@/components/cells";
import { CodeTile } from "@/components/code-tile";
import { LinkRow } from "@/components/links";
import { portfolio } from "@/data/portfolio";

/** 64 blocks: three local, then one global. Only block 1 has no experts. */
const blocks = Array.from({ length: 64 }, (_, index): CellTone => {
  if (index === 0) return "ink";
  return (index + 1) % 4 === 0 ? "accent" : "empty";
});

/** The same rule as the code beside it, for 8 tokens and a window of 3. */
const mask = Array.from({ length: 64 }, (_, index): CellTone => {
  const i = Math.floor(index / 8);
  const j = index % 8;
  return j <= i && j > i - 3 ? "code" : "code-empty";
});

export function Ergo() {
  const { title, description, keyFact, links, code, previewCaption } =
    portfolio.ergo;
  const { caption, local, global, first } = portfolio.ergo.blocks;
  const legend: { tone: CellTone; text: string }[] = [
    { tone: "empty", text: local },
    { tone: "accent", text: global },
    { tone: "ink", text: first },
  ];

  return (
    <article className="mt-8 border-t border-line pt-10 md:mt-10 md:pt-12">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div>
          <h3 className="text-[24px] leading-tight md:text-[36px]">{title}</h3>
          <p className="mt-4 measure">{description}</p>
        </div>
        <div className="lg:pt-15">
          <p className="max-w-[24em] font-semibold">{keyFact}</p>
          <div className="mt-4">
            <LinkRow links={links} />
          </div>
        </div>
      </div>

      <figure className="mt-12">
        <figcaption className="text-[15px]">{caption}</figcaption>
        <Cells
          cells={blocks}
          label={`64 squares in a row. Block 1: ${first}. Every fourth block: ${global}. The rest: ${local}.`}
          className="mt-3 grid-cols-16 gap-1 md:grid-cols-64"
        />
        <ul className="mt-4 flex flex-col gap-x-8 gap-y-2 text-[15px] text-muted md:flex-row md:flex-wrap">
          {legend.map((item) => (
            <li key={item.text} className="flex items-center gap-2.5">
              <Cells cells={[item.tone]} className="w-3.5" />
              {item.text}
            </li>
          ))}
        </ul>
      </figure>

      <div className="mt-12">
        <CodeTile file={code}>
          <Cells
            cells={mask}
            label="8 by 8 grid. Each row is a token, with up to 3 squares filled: itself and the 2 tokens before it."
            className="w-47 grid-cols-8 gap-1"
          />
          <p className="measure">{previewCaption}</p>
        </CodeTile>
      </div>
    </article>
  );
}
