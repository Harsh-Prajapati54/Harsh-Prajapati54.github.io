"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Play, X } from "lucide-react";
import { DemoFallback } from "@/components/demos/demo-fallback";

const LazyPipelineDiffDemo = dynamic(
  () =>
    import("@/components/demos/pipeline-diff-demo").then(
      (mod) => mod.PipelineDiffDemo
    ),
  {
    ssr: false,
    loading: () => (
      <DemoFallback
        title="Sequential Pipeline & Diff Correction"
        summary="Execution order trace comparing expected invariants against observed values."
        heightClass="min-h-[250px]"
      />
    ),
  }
);

/**
 * Visitor-triggered disclosure that lazily loads Demo 4 inside StackPhilosophy.
 */
export function VerificationTraceTrigger() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-6 border-t border-border pt-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">
          Inspect live execution trace &amp; diff check
        </span>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="interactive-quiet inline-flex items-center gap-1.5 rounded-md border border-accent/45 bg-accent-tint px-3 py-1.5 font-mono text-xs font-medium text-accent hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {open ? (
            <>
              <X className="size-3.5" />
              <span>Close Trace</span>
            </>
          ) : (
            <>
              <Play className="size-3" />
              <span>Run Verification Trace</span>
            </>
          )}
        </button>
      </div>

      {open ? (
        <div className="mt-4">
          <LazyPipelineDiffDemo />
        </div>
      ) : null}
    </div>
  );
}
