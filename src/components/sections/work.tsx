import { AskMyPaper } from "@/components/sections/ask-my-paper";
import { Ergo } from "@/components/sections/ergo";
import { LlmFromScratch } from "@/components/sections/llm-from-scratch";
import { MedX } from "@/components/sections/med-x";

export function Work() {
  return (
    <section id="work" className="container-page scroll-mt-8 pt-24 md:pt-36">
      <h2 className="text-[26px] leading-tight md:text-[40px]">Work</h2>
      <Ergo />
      <MedX />
      <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-2 md:gap-0">
        <LlmFromScratch />
        <AskMyPaper />
      </div>
    </section>
  );
}
