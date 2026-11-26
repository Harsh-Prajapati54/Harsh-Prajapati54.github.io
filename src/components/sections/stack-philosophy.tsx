import { BookOpen, Terminal } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { BentoCard } from "@/components/motion/bento-card";
import { SectionHeader } from "@/components/sections/section-header";
import { VerificationTraceTrigger } from "@/components/sections/verification-trace-trigger";

/**
 * Two-column Bento split detailing the grouped AI/ML stack and
 * first-principles engineering discipline.
 */
export function StackPhilosophy() {
  const { stackAndPhilosophy } = portfolioData;

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Stack & Engineering Discipline"
          title="Tooling, Systems & How I Engineer"
          subtitle="Focused exclusively on PyTorch deep learning, retrieval infrastructure, empirical evaluation, and compute-aware training."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Bento Card — Core Stack */}
          <BentoCard className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                    <Terminal className="size-4 text-foreground/75" />
                    <span>Core Stack</span>
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    AI / ML Systems
                  </span>
                </div>

                <div className="space-y-6">
                  {stackAndPhilosophy.skillGroups.map((group) => (
                    <div key={group.title}>
                      <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                        {group.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-border bg-background/70 px-3 py-1.5 font-mono text-xs text-foreground/90"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Right Bento Card — How I Engineer */}
          <BentoCard className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                    <BookOpen className="size-4 text-foreground/75" />
                    <span>How I Engineer</span>
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    First Principles
                  </span>
                </div>

                <div className="space-y-5">
                  {stackAndPhilosophy.philosophy.map((item, idx) => (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-border bg-background/70 font-mono text-[11px] font-semibold text-foreground/85">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Primary Sources Strip */}
              <div className="mt-7 rounded-xl border border-border bg-background/70 p-4">
                <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Primary Technical References
                </div>
                <ul className="space-y-1 text-xs font-medium text-foreground">
                  {stackAndPhilosophy.primarySources.map((book) => (
                    <li key={book} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-foreground/55" />
                      <span className="italic">{book}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <VerificationTraceTrigger />
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
