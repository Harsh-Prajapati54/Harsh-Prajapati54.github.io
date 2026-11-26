"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Cpu, Layers, CheckCircle2 } from "lucide-react";
import type { FlagshipProject } from "@/data/portfolio";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { MetricChart } from "@/components/ui/metric-chart";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SmartLink } from "@/components/ui/smart-link";

interface ArchitectureDrawerProps {
  project: FlagshipProject | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Slide-over Architecture Deep-Dive drawer with Radix accessibility (`Esc`,
 * backdrop click, focus trap), spring animation, and interactive spec tabs.
 */
export function ArchitectureDrawer({
  project,
  open,
  onOpenChange,
}: ArchitectureDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full max-w-2xl overflow-y-auto bg-background p-0 sm:max-w-2xl"
      >
        {project ? (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="flex min-h-full flex-col"
          >
            {/* Header Block */}
            <div className="border-b border-border bg-card px-6 pb-6 pt-7 sm:px-8">
              <SheetHeader className="pr-10">
                <div className="mb-2.5 flex flex-wrap items-center gap-2">
                  <StatusBadge status={project.status} />
                  <Badge variant="default" className="font-mono text-[11px]">
                    {project.category}
                  </Badge>
                  <Badge variant="outline" className="font-mono text-[11px]">
                    {project.metricBadge}
                  </Badge>
                </div>
                <SheetTitle className="font-serif text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
                  {project.title}
                </SheetTitle>
                <SheetDescription className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.deepDive.overview}
                </SheetDescription>
              </SheetHeader>

              {/* Compute Profile */}
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                  <Cpu className="size-3.5 text-foreground/75" />
                  {project.deepDive.computeProfile}
                </span>
              </div>
            </div>

            {/* Body Tabs */}
            <div className="flex-1 px-6 py-6 sm:px-8">
              <Tabs defaultValue="pipeline" className="w-full">
                <TabsList className="w-full justify-start overflow-x-auto">
                  <TabsTrigger value="pipeline">System Pipeline</TabsTrigger>
                  <TabsTrigger value="decisions">
                    Engineering Decisions
                  </TabsTrigger>
                  <TabsTrigger value="benchmarks">
                    Benchmarks & Specs
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="pipeline" className="mt-5 space-y-3">
                  {project.deepDive.pipeline.map((step, idx) => (
                    <div
                      key={step.stage}
                      className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-border-strong"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {step.stage}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          Stage {idx + 1}/{project.deepDive.pipeline.length}
                        </span>
                      </div>
                      <h4 className="mt-1.5 text-sm font-semibold text-foreground">
                        {step.component}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="decisions" className="mt-5">
                  <div className="rounded-xl border border-border bg-card p-5">
                    <h4 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                      <Layers className="size-3.5 text-foreground/75" />
                      Key Architectural Choices
                    </h4>
                    <ul className="space-y-3.5">
                      {project.deepDive.engineeringDecisions.map((decision) => (
                        <li
                          key={decision}
                          className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                        >
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-foreground/75" />
                          <span>{decision}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>

                <TabsContent value="benchmarks" className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {project.deepDive.benchmarks.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-border bg-card p-4"
                      >
                        <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                          {item.label}
                        </div>
                        <div className="mt-1.5 font-mono text-base font-semibold text-accent">
                          {item.value}
                        </div>
                        {item.note ? (
                          <p className="mt-1 text-xs text-muted-foreground">
                            {item.note}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>

                  {project.deepDive.chart ? (
                    <MetricChart chart={project.deepDive.chart} />
                  ) : null}
                </TabsContent>
              </Tabs>

              <Separator className="my-6" />

              {/* Stack Pills */}
              <div>
                <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Stack & Components
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="rounded-md font-mono text-[11px]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-auto border-t border-border bg-card px-6 py-4 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.links.map((link) => (
                    <SmartLink
                      key={link.label}
                      href={link.url}
                      placeholderNote={`Set ${link.url} in src/data/portfolio.ts`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-accent/45 bg-accent-tint px-3.5 py-2 font-mono text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="size-3.5" />
                    </SmartLink>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="font-mono text-xs text-muted-foreground hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
                >
                  Press Esc to close
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
