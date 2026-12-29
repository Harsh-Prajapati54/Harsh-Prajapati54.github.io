import { Cells, type CellTone } from "@/components/cells";
import { ExternalLink } from "@/components/links";
import { portfolio } from "@/data/portfolio";

export function OpenSource() {
  const { title, description, link, wrongPicks, before, after } =
    portfolio.openSource;
  const rows: { tone: CellTone; text: string }[] = [
    { tone: "accent", text: before },
    { tone: "empty", text: after },
  ];

  return (
    <section
      id="open-source"
      className="container-page scroll-mt-8 pt-24 md:pt-36"
    >
      <h2 className="text-[26px] leading-tight md:text-[40px]">Open source</h2>
      <div className="mt-8 grid gap-x-16 gap-y-10 border-t border-line pt-10 lg:grid-cols-2">
        <div>
          <h3 className="text-[22px] md:text-[24px] leading-tight">{title}</h3>
          <p className="mt-4 measure">{description}</p>
          <p className="mt-4">
            <ExternalLink href={link.href}>{link.label}</ExternalLink>
          </p>
        </div>
        <div className="grid content-start gap-8">
          {rows.map((row) => (
            <figure key={row.text}>
              <Cells
                cells={Array.from({ length: wrongPicks }, () => row.tone)}
                className="w-full max-w-110 grid-cols-17 gap-1.5"
              />
              <figcaption className="mt-3 text-[16px]">{row.text}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
