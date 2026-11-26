"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowRight, ArrowUpRight, Layers, Play } from "lucide-react";
import { portfolioData, type FlagshipProject } from "@/data/portfolio";
import { BentoCard } from "@/components/motion/bento-card";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { SmartLink } from "@/components/ui/smart-link";
import { SectionHeader } from "@/components/sections/section-header";
import {
  ArchitectureDrawer,
  type DrawerTabId,
} from "@/components/sections/architecture-drawer";
import { usePrefersReducedMotion } from "@/lib/motion-utils";

const INTERACTIVE_DEMO_PROJECT_IDS = new Set([
  "gpt-from-scratch",
  "med-x",
  "ask-my-paper",
]);

interface ViewTransitionLike {
  finished: Promise<void>;
  skipTransition: () => void;
}

type DocumentWithVT = Document & {
  startViewTransition?: (update: () => void) => ViewTransitionLike;
};

/**
 * Asymmetric 5-Project Flagship Bento Grid paired with a View Transitions API
 * shared-element morph into the Architecture Deep-Dive / Interactive Demo view.
 */
export function FlagshipBento() {
  const [selectedProject, setSelectedProject] =
    useState<FlagshipProject | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [initialTab, setInitialTab] = useState<DrawerTabId>("pipeline");
  const [morphCardId, setMorphCardId] = useState<string | null>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const triggerRef = useRef<HTMLElement | null>(null);
  const activeTransitionRef = useRef<ViewTransitionLike | null>(null);

  const canUseViewTransition = () =>
    typeof document !== "undefined" &&
    typeof (document as DocumentWithVT).startViewTransition === "function" &&
    !prefersReducedMotion;

  const openDeepDive = (
    project: FlagshipProject,
    tab: DrawerTabId,
    triggerEl: HTMLElement | null
  ) => {
    triggerRef.current = triggerEl;

    if (!canUseViewTransition()) {
      setSelectedProject(project);
      setInitialTab(tab);
      setDrawerOpen(true);
      return;
    }

    if (activeTransitionRef.current) {
      activeTransitionRef.current.skipTransition();
      activeTransitionRef.current = null;
    }

    flushSync(() => {
      setMorphCardId(project.id);
    });

    const doc = document as DocumentWithVT;
    const transition = doc.startViewTransition!(() => {
      flushSync(() => {
        setMorphCardId(null);
        setSelectedProject(project);
        setInitialTab(tab);
        setDrawerOpen(true);
      });
    });

    activeTransitionRef.current = transition;
    transition.finished
      .catch(() => undefined)
      .finally(() => {
        if (activeTransitionRef.current === transition) {
          activeTransitionRef.current = null;
        }
      });
  };

  const handleDrawerOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setDrawerOpen(true);
      return;
    }

    const closingProject = selectedProject;
    if (!canUseViewTransition() || !closingProject) {
      setDrawerOpen(false);
      requestAnimationFrame(() => {
        triggerRef.current?.focus({ preventScroll: true });
      });
      return;
    }

    if (activeTransitionRef.current) {
      activeTransitionRef.current.skipTransition();
      activeTransitionRef.current = null;
    }

    const doc = document as DocumentWithVT;
    const transition = doc.startViewTransition!(() => {
      flushSync(() => {
        setDrawerOpen(false);
        setMorphCardId(closingProject.id);
      });
    });

    activeTransitionRef.current = transition;
    transition.finished
      .catch(() => undefined)
      .finally(() => {
        setMorphCardId(null);
        if (activeTransitionRef.current === transition) {
          activeTransitionRef.current = null;
        }
        triggerRef.current?.focus({ preventScroll: true });
      });
  };

  return (
    <section id="work" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="Selected Systems"
          title="Flagship AI & Deep Learning Architectures"
          subtitle="End-to-end models, pretraining pipelines, clinical vision benchmarks, and retrieval systems engineered with first-principles PyTorch rigor."
        />

        {/* 6-column Bento Grid: 2 Wide Featured Cards (3 cols each) + 3 Standard Cards (2 cols each) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {portfolioData.flagshipProjects.map((project) => {
            const isWide = project.layout === "wide";
            const colSpanClass = isWide
              ? "md:col-span-2 lg:col-span-3"
              : "md:col-span-1 lg:col-span-2";
            const hasDemo = INTERACTIVE_DEMO_PROJECT_IDS.has(project.id);
            const isMorphingSource = morphCardId === project.id && !drawerOpen;

            return (
              <BentoCard
                key={project.id}
                className={colSpanClass}
                style={
                  isMorphingSource
                    ? { viewTransitionName: "flagship-detail-card" }
                    : undefined
                }
              >
                <article className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    {/* Category & Status Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                        {project.category}
                      </span>
                      <StatusBadge status={project.status} />
                    </div>

                    {/* Metric Badge */}
                    <div className="mt-3">
                      <Badge
                        variant="default"
                        className="font-mono text-[11px] font-medium"
                      >
                        {project.metricBadge}
                      </Badge>
                    </div>

                    {/* Title & Summary */}
                    <h3 className="mt-4 font-serif text-2xl leading-snug tracking-tight text-foreground sm:text-[1.65rem]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>

                    {/* Wide cards surface a compact pipeline stage preview */}
                    {isWide ? (
                      <div className="mt-5 grid grid-cols-1 gap-2 rounded-lg border border-border bg-background/70 p-3.5 sm:grid-cols-2">
                        {project.deepDive.pipeline.slice(0, 2).map((stage) => (
                          <div key={stage.stage} className="min-w-0">
                            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                              {stage.stage}
                            </div>
                            <div className="mt-0.5 truncate text-xs font-medium text-foreground">
                              {stage.component}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  {/* Stack + Footer Actions */}
                  <div className="mt-6 border-t border-border pt-4">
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

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) =>
                            openDeepDive(project, "pipeline", e.currentTarget)
                          }
                          className="interactive-quiet inline-flex items-center gap-1.5 rounded-md border border-accent/45 bg-accent-tint px-3 py-1.5 font-mono text-xs font-semibold text-accent hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Layers className="size-3.5" />
                          <span>Architecture Deep-Dive</span>
                          <ArrowRight className="size-3.5" />
                        </button>

                        {hasDemo ? (
                          <button
                            type="button"
                            onClick={(e) =>
                              openDeepDive(project, "demo", e.currentTarget)
                            }
                            className="interactive-quiet inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-xs font-medium text-foreground hover:border-accent/50 hover:text-accent focus-visible:border-accent/50 focus-visible:text-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <Play className="size-3 text-accent" />
                            <span>Interactive Demo</span>
                          </button>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {project.links.map((link) => (
                          <SmartLink
                            key={link.label}
                            href={link.url}
                            placeholderNote={`Update ${link.url} in src/data/portfolio.ts`}
                            className="interactive-quiet inline-flex items-center gap-1 font-mono text-xs font-medium text-accent underline-offset-4 hover:underline focus-visible:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="size-3.5" />
                          </SmartLink>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </BentoCard>
            );
          })}
        </div>
      </div>

      <ArchitectureDrawer
        project={selectedProject}
        open={drawerOpen}
        initialTab={initialTab}
        useViewTransition={canUseViewTransition()}
        onOpenChange={handleDrawerOpenChange}
      />
    </section>
  );
}
