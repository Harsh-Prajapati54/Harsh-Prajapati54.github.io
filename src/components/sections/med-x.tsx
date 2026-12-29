import Image from "next/image";
import { ExternalLink, buttonStyles } from "@/components/links";
import { portfolio } from "@/data/portfolio";

/** Bars run from 0.5 (guessing) to 1.0 (perfect). */
const toPercent = (auroc: number) => `${((auroc - 0.5) / 0.5) * 100}%`;

export function MedX() {
  const { title, description, keyFact, builtWith, demo, code, imageAlt, chart } =
    portfolio.medX;

  return (
    <article className="mt-20 grid gap-x-16 gap-y-12 rounded-panel bg-surface p-5 py-8 sm:p-8 md:mt-28 lg:grid-cols-2 lg:p-12">
      <div>
        <h3 className="text-[24px] leading-tight md:text-[30px]">{title}</h3>
        <p className="mt-4 measure">{description}</p>
        <p className="mt-4 font-semibold">{keyFact}</p>
        <p className="mt-4 text-[16px] text-muted">Built with {builtWith}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ExternalLink href={demo.href} className={buttonStyles.primary}>
            {demo.label}
          </ExternalLink>
          <ExternalLink href={code.href}>{code.label}</ExternalLink>
        </div>
        <Image
          src="/gradcam-result.jpg"
          alt={imageAlt}
          width={232}
          height={217}
          unoptimized
          className="mt-8 rounded-panel"
        />
      </div>

      <figure>
        <figcaption>
          <h4 className="font-semibold">{chart.title}</h4>
        </figcaption>
        <ul className="mt-4 text-[15px]">
          {chart.conditions.map((condition) => (
            <li
              key={condition.name}
              className="grid h-7 lg:h-8 grid-cols-[8.25rem_1fr_2.75rem] items-center gap-x-3"
            >
              <span>{condition.name}</span>
              <span aria-hidden="true" className="relative flex h-full items-center">
                <span
                  className="h-3 bg-graphite"
                  style={{ width: toPercent(condition.auroc) }}
                />
                <span
                  className="absolute inset-y-0 w-0.5 bg-orange"
                  style={{ left: toPercent(chart.average) }}
                />
              </span>
              <span className="text-right tabular-nums">
                {condition.auroc.toFixed(3)}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-[31em] text-[15px] leading-6 text-muted">{chart.note}</p>
      </figure>
    </article>
  );
}
