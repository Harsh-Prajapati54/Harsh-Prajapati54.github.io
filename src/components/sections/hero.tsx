import { CodeTile } from "@/components/code-tile";
import { ExpertPicker } from "@/components/expert-picker";
import { FactList } from "@/components/fact-list";
import { buttonStyles } from "@/components/links";
import { portfolio } from "@/data/portfolio";

export function Hero() {
  const { heading, text, facts, code, previewCaption } = portfolio.hero;

  return (
    <section className="container-page pt-12 md:pt-20">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
        <div>
          <h1 className="text-[32px] leading-[1.14] sm:text-[44px] lg:text-[54px] lg:leading-[1.08]">
            {heading}
          </h1>
          <p className="mt-6 measure text-[18px]">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className={buttonStyles.primary}>
              See my work
            </a>
            <a href="#contact" className={buttonStyles.secondary}>
              Email me
            </a>
          </div>
        </div>
        <FactList facts={facts} strong />
      </div>
      <div className="mt-12 md:mt-16">
        <CodeTile file={code}>
          <ExpertPicker caption={previewCaption} />
        </CodeTile>
      </div>
    </section>
  );
}
