import { ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import {
  galleryProjects,
  getProject,
  portfolioData,
  visibleNavLinks,
} from "@/data/portfolio";
import { Navbar } from "@/components/sections/navbar";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { MetricChart } from "@/components/ui/metric-chart";
import { SmartLink } from "@/components/ui/smart-link";
import { DemoSlot } from "@/components/work/demo-slot";
import { RevealHeading } from "@/components/motion/reveal-heading";

export const dynamicParams = false;

export function generateStaticParams() {
  return galleryProjects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${portfolioData.profile.name}`,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, type: "article" },
    twitter: { card: "summary_large_image", title: project.title, description: project.summary },
  };
}

const directional = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
};

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = galleryProjects.findIndex((item) => item.id === project.id);
  const prev = index > 0 ? galleryProjects[index - 1] : null;
  const next = index < galleryProjects.length - 1 ? galleryProjects[index + 1] : null;
  const { deepDive } = project;
  const homeLinks = visibleNavLinks.map((link) => ({ ...link, href: `/${link.href}` }));

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar
        links={homeLinks}
        name={portfolioData.profile.name}
        monogram={portfolioData.profile.monogram}
        resumeUrl={portfolioData.links.resumePdf}
        githubUrl={portfolioData.links.github}
      />

      <ViewTransition enter={directional} exit={directional} default="none">
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Link
            href="/#work"
            transitionTypes={["nav-back"]}
            className="link-draw inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to work</span>
          </Link>

          <ViewTransition name={`project-${project.id}`} share="morph" default="none">
            <header className="mt-6 rounded-xl border border-border bg-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                {project.status ? <StatusBadge status={project.status} /> : null}
                <Badge variant="default" className="font-mono text-[11px]">
                  {project.category}
                </Badge>
                <Badge variant="outline" className="font-mono text-[11px]">
                  {project.metricBadge}
                </Badge>
              </div>
              <h1 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
                {project.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {deepDive.overview}
              </p>
            </header>
          </ViewTransition>

          {project.demo ? (
            <section aria-labelledby="demo-heading" className="mt-12">
              <RevealHeading as="h2" className="font-serif text-2xl tracking-tight text-foreground">
                <span id="demo-heading">Interactive demo</span>
              </RevealHeading>
              <div className="mt-5">
                <DemoSlot demo={project.demo} />
              </div>
            </section>
          ) : null}

          {deepDive.pipeline.length ? (
            <section className="mt-12">
              <RevealHeading as="h2" className="font-serif text-2xl tracking-tight text-foreground">
                Pipeline
              </RevealHeading>
              <ol className="mt-5 space-y-3">
                {deepDive.pipeline.map((step) => (
                  <li key={step.stage} className="rounded-xl border border-border bg-card p-4">
                    <div className="font-mono text-[11px] text-muted-foreground">{step.stage}</div>
                    <h3 className="mt-1.5 text-sm font-semibold text-foreground">{step.component}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {deepDive.engineeringDecisions.length ? (
            <section className="mt-12">
              <RevealHeading as="h2" className="font-serif text-2xl tracking-tight text-foreground">
                Engineering decisions
              </RevealHeading>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {deepDive.engineeringDecisions.map((decision) => (
                  <li key={decision} className="border-l border-border-strong pl-4">
                    {decision}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {deepDive.benchmarks.length ? (
            <section className="mt-12">
              <RevealHeading as="h2" className="font-serif text-2xl tracking-tight text-foreground">
                Benchmarks
              </RevealHeading>
              <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {deepDive.benchmarks.map((item) => (
                  <div key={item.label} className="rounded-xl border border-border bg-card p-4">
                    <dt className="font-mono text-[11px] text-muted-foreground">{item.label}</dt>
                    <dd className="mt-1.5 font-mono text-base font-semibold text-foreground">{item.value}</dd>
                    {item.note ? <dd className="mt-1 text-xs text-muted-foreground">{item.note}</dd> : null}
                  </div>
                ))}
              </dl>
              {deepDive.chart ? <MetricChart chart={deepDive.chart} className="mt-4" /> : null}
            </section>
          ) : null}

          <section className="mt-12 border-t border-border pt-6">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {project.links.map((link) => (
                <SmartLink
                  key={link.label}
                  href={link.url}
                  data-cursor="Open"
                  className="interactive-quiet inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-card px-3.5 py-2 font-mono text-xs font-medium text-foreground hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </SmartLink>
              ))}
              {project.privateRepo ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <Lock className="size-3.5" aria-hidden="true" />
                  Private repository
                </span>
              ) : null}
            </div>
          </section>

          <nav aria-label="Other projects" className="mt-12 flex flex-wrap justify-between gap-4 border-t border-border pt-6">
            {prev ? (
              <Link
                href={`/work/${prev.id}`}
                transitionTypes={["nav-back"]}
                className="link-draw inline-flex items-center gap-1.5 font-mono text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>{prev.shortTitle}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/work/${next.id}`}
                transitionTypes={["nav-forward"]}
                className="link-draw inline-flex items-center gap-1.5 font-mono text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
              >
                <span>{next.shortTitle}</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            ) : null}
          </nav>
        </main>
      </ViewTransition>
    </div>
  );
}
