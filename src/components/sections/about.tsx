import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { FactList } from "@/components/fact-list";
import { portfolio } from "@/data/portfolio";

/** Checked at build time: the photo is optional. */
const hasPhoto = existsSync(join(process.cwd(), "public", "harsh.jpg"));

export function About() {
  return (
    <section id="about" className="container-page scroll-mt-8 py-24 md:py-36">
      <h2 className="text-[26px] leading-tight md:text-[40px]">About</h2>
      <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          {hasPhoto ? (
            <Image
              src="/harsh.jpg"
              alt={portfolio.name}
              width={160}
              height={160}
              className="mb-6 size-40 rounded-panel object-cover"
            />
          ) : null}
          <p className="text-[21px] leading-[1.5] md:text-[23px]">
            {portfolio.about.statement}
          </p>
        </div>
        <FactList facts={portfolio.about.facts} />
      </div>
    </section>
  );
}
