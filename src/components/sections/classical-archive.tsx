import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/section-header";
import { ClassicalLabs } from "@/components/sections/classical-labs";

/**
 * Compact 3-column horizontal strip for foundational Scikit-Learn &
 * classical ML baselines (`ML-Projects`), paired with on-demand interactive labs.
 */
export function ClassicalArchive() {
  const { classicalArchive } = portfolioData;

  return (
    <section className="border-y border-border bg-card/50 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            index="03"
            eyebrow="Classical ML Archive"
            title={classicalArchive.title}
            subtitle={classicalArchive.subtitle}
            className="mb-0 md:mb-0"
          />

          <a
            href={classicalArchive.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-quiet inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-border bg-card px-4 py-2 font-mono text-xs font-medium text-accent hover:border-accent/60 hover:bg-accent-tint focus-visible:border-accent/60 focus-visible:bg-accent-tint sm:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <FolderGit2 className="size-3.5" />
            <span>ML-Projects Archive</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card md:grid-cols-3 md:divide-x md:divide-y-0">
          {classicalArchive.projects.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between p-5 sm:p-6"
            >
              <div>
                <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {item.method}
                </div>
                <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <ClassicalLabs />
      </div>
    </section>
  );
}
