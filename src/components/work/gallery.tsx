import { ViewTransition, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { galleryProjects } from "@/data/portfolio";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/sections/section-header";
import { Miniature } from "@/components/work/miniature";
import { GalleryMotion } from "@/components/work/gallery-motion";

/**
 * Projects gallery. Desktop with a fine pointer: the section pins and the
 * slides move sideways with scroll (CSS sets the layout before first paint,
 * so nothing shifts when the script arrives). Touch, narrow screens, reduced
 * motion and no-JS: a vertical stack. Every card opens its case study with a
 * shared-element morph.
 */
export function Gallery() {
  const count = galleryProjects.length;
  return (
    <section
      id="work"
      className="gallery py-16 sm:py-20 lg:py-24"
      style={{ "--slides": count } as CSSProperties}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="Selected Systems"
          title="Flagship AI & Deep Learning Architectures"
          subtitle="End-to-end models, pretraining pipelines, clinical vision benchmarks, and retrieval systems engineered with first-principles PyTorch rigor."
        />
      </div>

      <div data-gallery-wrapper className="gallery-wrapper">
        <div className="gallery-pin">
          <ol data-gallery-track className="gallery-track">
            {galleryProjects.map((project, index) => (
              <li key={project.id} data-gallery-slide className="gallery-slide">
                <Link
                  href={`/work/${project.id}`}
                  transitionTypes={["nav-forward"]}
                  data-cursor="Open"
                  className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ViewTransition name={`project-${project.id}`} share="morph" default="none">
                    <article className="interactive-quiet flex h-full flex-col rounded-xl border border-border bg-card p-6 group-hover:border-border-strong group-focus-visible:border-border-strong sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                          {String(index + 1).padStart(2, "0")} / {project.category}
                        </span>
                        {project.status ? <StatusBadge status={project.status} /> : null}
                      </div>

                      {project.demo ? (
                        <Miniature kind={project.demo} className="mt-5" />
                      ) : null}

                      <h3 className="mt-5 font-serif text-2xl leading-snug tracking-tight text-foreground sm:text-[1.65rem]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {project.summary}
                      </p>

                      <div className="mt-auto pt-5">
                        <Badge variant="default" className="font-mono text-[11px] font-medium">
                          {project.metricBadge}
                        </Badge>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-border bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <span className="link-draw mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-foreground">
                          <span>Open case study</span>
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </article>
                  </ViewTransition>
                </Link>
              </li>
            ))}
          </ol>

          <div aria-hidden="true" className="gallery-progress mx-auto hidden w-full max-w-6xl items-center gap-4 px-8 font-mono text-xs text-muted-foreground">
            <span data-gallery-count>01</span>
            <span className="relative h-px flex-1 bg-border">
              <span data-gallery-bar className="absolute inset-0 origin-left scale-x-0 bg-accent" />
            </span>
            <span>{String(count).padStart(2, "0")}</span>
          </div>
        </div>
      </div>

      <GalleryMotion />
    </section>
  );
}
