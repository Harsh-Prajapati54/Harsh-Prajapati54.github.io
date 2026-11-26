"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Play, RotateCcw } from "lucide-react";
import {
  useActiveViewport,
  usePrefersReducedMotion,
} from "@/lib/motion-utils";
import { cn } from "@/lib/utils";

interface AuditScenario {
  id: string;
  label: string;
  nodes: string[];
  expectedLabel: string;
  expectedValue: string;
  mismatchLabel: string;
  mismatchValue: string;
  correctedLabel: string;
  correctedValue: string;
  explanation: string;
}

const SCENARIOS: AuditScenario[] = [
  {
    id: "calibration",
    label: "Med-X Split & Threshold Audit",
    nodes: [
      "01 · Patient-ID Group",
      "02 · Forward AMP",
      "03 · Cutoff Eval",
      "04 · Calibrate",
    ],
    expectedLabel: "Protocol Invariant",
    expectedValue: "Zero patient overlap + balanced recall",
    mismatchLabel: "Naive Global 0.50 Cutoff",
    mismatchValue: "Rare pathology F1 drops",
    correctedLabel: "Per-Class Tuned Cutoff",
    correctedValue: "0.851 Macro AUROC (leak-free)",
    explanation:
      "Patient-level splits prevent longitudinal scan leakage while per-pathology cutoffs compensate for extreme class skew.",
  },
  {
    id: "causal-mask",
    label: "GPT Causal Mask Verification",
    nodes: [
      "01 · Q·K^T Logits",
      "02 · Upper-Tri Mask",
      "03 · Softmax Check",
      "04 · Assert Zero",
    ],
    expectedLabel: "Autoregressive Invariant",
    expectedValue: "P(future j > i) == 0.000",
    mismatchLabel: "Unmasked Logits (j > i)",
    mismatchValue: "Attn weight = 0.241 leaked",
    correctedLabel: "Masked (-inf upper tri)",
    correctedValue: "Attn weight = 0.000 verified",
    explanation:
      "Direct unit checks on raw PyTorch attention weights catch future-token leakage before pretraining begins.",
  },
];

type AuditStage = "idle" | "nodes" | "mismatch" | "corrected";

/**
 * Demo 4 — Sequential Pipeline Highlight + Diff Correction:
 * Lights up verification nodes in execution order, compares expected vs
 * observed values, flags a mismatch, and transitions cleanly to the fix.
 */
export function PipelineDiffDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const prefersReducedMotion = usePrefersReducedMotion();
  const isActiveViewport = useActiveViewport(containerRef);

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stage, setStage] = useState<AuditStage>("idle");
  const [activeNode, setActiveNode] = useState(-1);

  const scenario = SCENARIOS[scenarioIdx];

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (!isActiveViewport && stage !== "idle" && stage !== "corrected") {
      clearTimers();
      const id = setTimeout(() => {
        setStage("corrected");
        setActiveNode(scenario.nodes.length - 1);
      }, 0);
      return () => clearTimeout(id);
    }
  }, [isActiveViewport, stage, scenario.nodes.length]);

  useEffect(() => () => clearTimers(), []);

  const reset = () => {
    clearTimers();
    setStage("idle");
    setActiveNode(-1);
  };

  const runTrace = () => {
    clearTimers();
    if (prefersReducedMotion) {
      setActiveNode(scenario.nodes.length - 1);
      setStage("corrected");
      return;
    }

    setStage("nodes");
    setActiveNode(0);

    scenario.nodes.forEach((_, idx) => {
      if (idx === 0) return;
      timersRef.current.push(
        setTimeout(() => setActiveNode(idx), idx * 210)
      );
    });

    const nodeEndMs = scenario.nodes.length * 210 + 100;
    timersRef.current.push(
      setTimeout(() => setStage("mismatch"), nodeEndMs),
      setTimeout(() => setStage("corrected"), nodeEndMs + 720)
    );
  };

  return (
    <div
      ref={containerRef}
      className="rounded-xl border border-border bg-card p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Interactive Demo · Sequential Pipeline &amp; Diff Correction
          </div>
          <h4 className="mt-0.5 text-sm font-semibold text-foreground">
            Execution Order Trace &amp; Invariant Verification
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={runTrace}
            className="interactive-quiet inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 font-mono text-xs font-semibold text-accent-foreground hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Play className="size-3" />
            <span>{stage === "idle" ? "Run Trace" : "Replay"}</span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="interactive-quiet inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-xs text-muted-foreground hover:border-border-strong hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw className="size-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Scenario Selector */}
      <div className="mt-3.5 flex flex-wrap gap-2">
        {SCENARIOS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setScenarioIdx(idx);
              reset();
            }}
            className={cn(
              "interactive-quiet rounded-md border px-2.5 py-1 font-mono text-[11px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              idx === scenarioIdx
                ? "border-accent/55 bg-accent-tint font-medium text-accent"
                : "border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Sequential Pipeline Nodes */}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {scenario.nodes.map((node, idx) => {
          const isLit = activeNode >= idx;
          const isCurrent = stage === "nodes" && activeNode === idx;

          return (
            <div
              key={node}
              className={cn(
                "interactive-quiet rounded-lg border px-3 py-2.5 font-mono text-[11px]",
                isCurrent
                  ? "border-accent bg-accent-tint font-semibold text-accent"
                  : isLit
                    ? "border-foreground/45 bg-foreground/[0.06] text-foreground"
                    : "border-border bg-background/60 text-muted-foreground"
              )}
            >
              {node}
            </div>
          );
        })}
      </div>

      {/* Diff Comparison Card */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-background/70 p-3.5">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {scenario.expectedLabel}
          </div>
          <div className="mt-1 font-mono text-xs font-semibold text-foreground">
            {scenario.expectedValue}
          </div>
        </div>

        <div
          className={cn(
            "interactive-quiet rounded-lg border p-3.5",
            stage === "mismatch"
              ? "border-dashed border-accent bg-accent-tint"
              : stage === "corrected"
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background/70"
          )}
        >
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider">
            <span>
              {stage === "idle" || stage === "nodes"
                ? "Observed State"
                : stage === "mismatch"
                  ? scenario.mismatchLabel
                  : scenario.correctedLabel}
            </span>
            {stage === "mismatch" ? (
              <span className="inline-flex items-center gap-1 text-accent">
                <AlertTriangle className="size-3" />
                Mismatch
              </span>
            ) : stage === "corrected" ? (
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="size-3" />
                Verified
              </span>
            ) : null}
          </div>

          <div className="mt-1 font-mono text-xs font-semibold">
            {stage === "idle" || stage === "nodes"
              ? "Awaiting trace run..."
              : stage === "mismatch"
                ? scenario.mismatchValue
                : scenario.correctedValue}
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {scenario.explanation}
      </p>
    </div>
  );
}
