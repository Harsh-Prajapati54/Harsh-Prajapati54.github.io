import { ArrowUpRight, BookMarked } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { SmartLink } from "@/components/ui/smart-link";
import { SectionHeader } from "@/components/sections/section-header";

/**
 * Magazine/journal-style editorial list for Hashnode technical notes.
 */
export function Writing() {
  const { writing } = portfolioData;

  return (
    <section
      id="writing"
      className="border-t border-border bg-card/50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            index="05"
            eyebrow="Technical Writing"
            title="Research Notes & Engineering Deep-Dives"
            subtitle="Long-form implementation notes documenting PyTorch internals, clinical model calibration, and hybrid retrieval architectures."
            className="mb-0 md:mb-0"
          />

          <SmartLink
            href={writing.profileUrl}
            placeholderNote="Set your Hashnode profile URL in src/data/portfolio.ts ([INSERT_HASHNODE_URL])"
            className="interactive-quiet inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-accent/45 bg-accent-tint px-4 py-2 font-mono text-xs font-medium text-accent hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground sm:self-end cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BookMarked className="size-3.5" />
            <span>Hashnode Publication</span>
            <ArrowUpRight className="size-3.5" />
          </SmartLink>
        </div>

        <div className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {writing.articles.map((article) => (
            <SmartLink
              key={article.id}
              href={article.url}
              placeholderNote={`Set ${article.url} in src/data/portfolio.ts once published on Hashnode`}
              className="interactive-quiet group block w-full text-left hover:bg-card-elevated focus-visible:bg-card-elevated cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              <article className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-7">
                <div className="max-w-3xl">
                  <div className="mb-2 flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                    <Badge variant="default" className="rounded-md font-mono">
                      {article.tag}
                    </Badge>
                    <StatusBadge status={article.status} />
                    <span className="text-muted-foreground">
                      {article.dateLabel}
                    </span>
                    <span className="text-border-strong">•</span>
                    <span className="text-muted-foreground">
                      {article.readingTime}
                    </span>
                  </div>

                  <h3 className="interactive-quiet font-serif text-xl leading-snug text-foreground group-hover:text-accent group-focus-visible:text-accent sm:text-2xl">
                    {article.title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {article.summary}
                  </p>
                </div>

                <div className="interactive-quiet inline-flex shrink-0 items-center gap-1.5 self-start font-mono text-xs font-semibold text-accent underline-offset-4 group-hover:underline group-focus-visible:underline sm:self-center">
                  <span>Read note</span>
                  <ArrowUpRight className="size-4" />
                </div>
              </article>
            </SmartLink>
          ))}
        </div>
      </div>
    </section>
  );
}
