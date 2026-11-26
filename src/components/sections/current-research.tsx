"use client";

import { motion } from "motion/react";
import { Cpu, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Badge, StatusBadge } from "@/components/ui/badge";

/**
 * Editorial research banner highlighting active Multimodal VLM R&D
 * under constrained VRAM budgets.
 */
export function CurrentResearch() {
  const { currentResearch } = portfolioData;

  return (
    <section id="research" className="pb-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl border border-border-strong bg-card p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                  <Sparkles className="size-3 text-foreground/75" />
                  {currentResearch.sectionLabel}
                </span>
                <StatusBadge status={currentResearch.status} />
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                  <Cpu className="size-3.5 text-foreground/75" />
                  {currentResearch.vramBudget}
                </span>
              </div>

              <h2 className="font-serif text-2xl leading-snug tracking-tight text-foreground sm:text-3xl">
                {currentResearch.title}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {currentResearch.summary}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-xl border border-border bg-background/75 p-4 shadow-xs">
                <div className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Active R&D Primitives
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentResearch.focusAreas.map((area) => (
                    <Badge
                      key={area}
                      variant="default"
                      className="rounded-md font-mono text-[11px]"
                    >
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
