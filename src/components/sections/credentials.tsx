import { Award, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { BentoCard } from "@/components/motion/bento-card";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/sections/section-header";

/**
 * Two-column editorial grid for Education, Certifications, and
 * Competitive Coding milestones.
 */
export function Credentials() {
  const { education, milestones } = portfolioData.credentials;

  return (
    <section
      id="about"
      className="border-t border-border py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Background & Credentials"
          title="Education, Certifications & Competitive Coding"
          subtitle="Academic training in Computer Science & Engineering paired with foundational ML certification and algorithmic problem solving."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Education Card */}
          <BentoCard className="lg:col-span-6" delay={0.02}>
            <div className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                    <GraduationCap className="size-4 text-foreground/75" />
                    <span>Education</span>
                  </div>
                  <Badge variant="default" className="font-mono text-[11px]">
                    {education.period}
                  </Badge>
                </div>

                <h3 className="font-serif text-2xl leading-snug text-foreground">
                  {education.degree}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {education.specialization}
                </p>

                <p className="mt-3 text-sm font-medium text-foreground">
                  {education.institution}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {education.location}
                </p>

                <div className="mt-5 rounded-xl border border-border bg-background/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                      Graduate Research Trajectory
                    </div>
                    <StatusBadge status="planned" />
                  </div>
                  <p className="mt-2 text-sm font-medium text-foreground">
                    {education.nextTarget}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Relevant Foundations
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-border bg-background/70 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Certifications & Competitive Coding */}
          <BentoCard className="lg:col-span-6" delay={0.06}>
            <div className="p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                  <Award className="size-4 text-foreground/75" />
                  <span>Certifications & Milestones</span>
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  Verified & Participated
                </span>
              </div>

              <div className="divide-y divide-border">
                {milestones.map((item) => (
                  <div
                    key={item.title}
                    className="py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-foreground sm:text-base">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[11px] font-medium text-muted-foreground">
                        {item.period}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {item.issuer}
                    </div>
                    {item.detail ? (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {item.detail}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
