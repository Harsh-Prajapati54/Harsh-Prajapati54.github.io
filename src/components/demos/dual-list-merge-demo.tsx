"use client";

import { useEffect, useRef, useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import { Play, RotateCcw } from "lucide-react";
import { MOTION_DURATION_MS, MOTION_TRANSITION } from "@/lib/motion-tokens";
import {
  useActiveViewport,
  usePrefersReducedMotion,
} from "@/lib/motion-utils";
import { cn } from "@/lib/utils";

interface RetrievalItem {
  id: string;
  source: "Dense (Qdrant)" | "Sparse (Docling)";
  label: string;
  excerpt: string;
  fusionScore: number;
  rerankScore: number;
  cited: boolean;
}

interface QueryPreset {
  id: string;
  query: string;
  denseIds: string[];
  sparseIds: string[];
  items: RetrievalItem[];
  answerTokens: string[];
}

const PRESETS: QueryPreset[] = [
  {
    id: "rerank",
    query: "How does FlashRank prevent noisy chunk context?",
    denseIds: ["C1", "C3", "C4"],
    sparseIds: ["C2", "C4", "C1"],
    items: [
      {
        id: "C1",
        source: "Dense (Qdrant)",
        label: "Sec 3.2 · Second-Stage Cross-Encoder",
        excerpt:
          "FlashRank scores full query-passage pairs jointly, demoting high-cosine topical neighbors that lack direct causal evidence.",
        fusionScore: 0.78,
        rerankScore: 0.94,
        cited: true,
      },
      {
        id: "C2",
        source: "Sparse (Docling)",
        label: "Sec 2.1 · Docling Markdown Hierarchy",
        excerpt:
          "Structured PDF parsing retains section headers and benchmark tables intact prior to embedding.",
        fusionScore: 0.84,
        rerankScore: 0.62,
        cited: false,
      },
      {
        id: "C3",
        source: "Dense (Qdrant)",
        label: "Sec 4.1 · Top-K Prompt Filtering",
        excerpt:
          "Only post-rerank chunks above the relevance threshold enter the Groq synthesis prompt window.",
        fusionScore: 0.71,
        rerankScore: 0.88,
        cited: true,
      },
      {
        id: "C4",
        source: "Sparse (Docling)",
        label: "Sec 1.3 · Ollama Embedding Pipeline",
        excerpt:
          "Local embeddings run offline before indexing metadata vectors into Qdrant Cloud.",
        fusionScore: 0.75,
        rerankScore: 0.54,
        cited: false,
      },
    ],
    answerTokens: [
      "FlashRank",
      "cross-encodes",
      "merged",
      "candidates",
      "[C1],",
      "promoting",
      "direct",
      "evidence",
      "and",
      "filtering",
      "prompt",
      "context",
      "[C3].",
    ],
  },
  {
    id: "tables",
    query: "Why pair Docling with PyMuPDF for scientific PDFs?",
    denseIds: ["T2", "T1", "T4"],
    sparseIds: ["T1", "T3", "T2"],
    items: [
      {
        id: "T1",
        source: "Sparse (Docling)",
        label: "Sec 2.0 · Multi-Column Layout Recovery",
        excerpt:
          "Docling reconstructs reading order and table cell boundaries instead of interleaving two-column prose.",
        fusionScore: 0.81,
        rerankScore: 0.95,
        cited: true,
      },
      {
        id: "T2",
        source: "Dense (Qdrant)",
        label: "Sec 2.2 · PyMuPDF Fast Span Extraction",
        excerpt:
          "PyMuPDF streams raw page geometry quickly for pre-filtering and metadata extraction.",
        fusionScore: 0.85,
        rerankScore: 0.86,
        cited: true,
      },
      {
        id: "T3",
        source: "Sparse (Docling)",
        label: "Sec 3.1 · Vector Collection Schema",
        excerpt:
          "Chunks carry page indices and section tags in Qdrant payloads for traceable citations.",
        fusionScore: 0.73,
        rerankScore: 0.58,
        cited: false,
      },
      {
        id: "T4",
        source: "Dense (Qdrant)",
        label: "Sec 4.2 · Inference Latency Budget",
        excerpt:
          "Compact clean chunks reduce Groq input tokens and keep answer generation responsive.",
        fusionScore: 0.69,
        rerankScore: 0.51,
        cited: false,
      },
    ],
    answerTokens: [
      "Docling",
      "recovers",
      "table",
      "cells",
      "and",
      "column",
      "order",
      "[T1],",
      "while",
      "PyMuPDF",
      "streams",
      "page",
      "spans",
      "fast",
      "[T2].",
    ],
  },
];

type Phase = "idle" | "split" | "merged" | "reranked" | "streaming" | "done";

/**
 * Demo 1 — Dual-List Merge & Re-Sort (Ask My Paper Hybrid RAG):
 * Splits an input query into Dense & Sparse lists, merges and sorts by fusion
 * score, runs a FlashRank secondary reorder pass, and streams cited output.
 */
export function DualListMergeDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const prefersReducedMotion = usePrefersReducedMotion();
  const isActiveViewport = useActiveViewport(containerRef);

  const [presetIdx, setPresetIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [streamCount, setStreamCount] = useState(0);

  const preset = PRESETS[presetIdx];

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (!isActiveViewport && phase !== "idle" && phase !== "done") {
      clearTimers();
      const id = setTimeout(() => {
        setPhase("done");
        setStreamCount(preset.answerTokens.length);
      }, 0);
      return () => clearTimeout(id);
    }
  }, [isActiveViewport, phase, preset.answerTokens.length]);

  useEffect(() => () => clearTimers(), []);

  const resetDemo = () => {
    clearTimers();
    setPhase("idle");
    setStreamCount(0);
  };

  const runSequence = (targetPreset: QueryPreset = preset) => {
    clearTimers();
    if (prefersReducedMotion) {
      setPhase("done");
      setStreamCount(targetPreset.answerTokens.length);
      return;
    }

    setPhase("split");
    setStreamCount(0);

    timersRef.current.push(
      setTimeout(() => setPhase("merged"), 320),
      setTimeout(() => setPhase("reranked"), 920),
      setTimeout(() => {
        setPhase("streaming");
        targetPreset.answerTokens.forEach((_, idx) => {
          const id = setTimeout(() => {
            setStreamCount(idx + 1);
            if (idx === targetPreset.answerTokens.length - 1) {
              setPhase("done");
            }
          }, idx * 36);
          timersRef.current.push(id);
        });
      }, 1520)
    );
  };

  const selectPreset = (idx: number) => {
    setPresetIdx(idx);
    resetDemo();
  };

  const itemMap = new Map(preset.items.map((item) => [item.id, item]));
  const orderedMerged = [...preset.items].sort((a, b) =>
    phase === "reranked" || phase === "streaming" || phase === "done"
      ? b.rerankScore - a.rerankScore
      : b.fusionScore - a.fusionScore
  );

  const isSplitStage = phase === "idle" || phase === "split";
  const showCitations = phase === "streaming" || phase === "done";

  return (
    <div
      ref={containerRef}
      className="rounded-xl border border-border bg-card p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Interactive Demo · Dual-List Merge &amp; Rerank
          </div>
          <h4 className="mt-0.5 text-sm font-semibold text-foreground">
            Hybrid Retrieval Fusion + FlashRank Reorder
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => runSequence(preset)}
            className="interactive-quiet inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 font-mono text-xs font-semibold text-accent-foreground hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Play className="size-3" />
            <span>{phase === "idle" ? "Run Fusion" : "Replay"}</span>
          </button>
          <button
            type="button"
            onClick={resetDemo}
            aria-label="Reset simulation"
            className="interactive-quiet inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-xs text-muted-foreground hover:border-border-strong hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw className="size-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Query Selector */}
      <div className="mt-3.5 flex flex-wrap gap-2">
        {PRESETS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectPreset(idx)}
            className={cn(
              "interactive-quiet rounded-md border px-2.5 py-1 text-left font-mono text-[11px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              idx === presetIdx
                ? "border-accent/55 bg-accent-tint text-accent font-medium"
                : "border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground"
            )}
          >
            &ldquo;{item.query}&rdquo;
          </button>
        ))}
      </div>

      {/* Stage Status Bar */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        <span>
          Stage:{" "}
          <strong className="text-foreground">
            {phase === "idle" && "Ready — Trigger Run Fusion"}
            {phase === "split" && "01 · Parallel Dense + Sparse Retrieval"}
            {phase === "merged" && "02 · Merged & Sorted by RRF Score"}
            {phase === "reranked" && "03 · FlashRank Cross-Encoder Reorder"}
            {phase === "streaming" && "04 · Grounded Answer Streaming"}
            {phase === "done" && "Complete · Grounded Sources Highlighted"}
          </strong>
        </span>
      </div>

      {/* List Stage */}
      <LayoutGroup id={`dual-merge-${preset.id}`}>
        {isSplitStage ? (
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-background/70 p-3">
              <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Dense Vector List (Qdrant)
              </div>
              <div className="space-y-2">
                {preset.denseIds.map((id, rank) => {
                  const chunk = itemMap.get(id)!;
                  return (
                    <motion.div
                      key={`dense-${id}`}
                      layout={!prefersReducedMotion ? "position" : false}
                      transition={MOTION_TRANSITION.base}
                      className="rounded-md border border-border bg-card p-2.5"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-semibold text-foreground">
                          #{rank + 1} · {chunk.id}
                        </span>
                        <span className="text-muted-foreground">
                          cos {(0.86 - rank * 0.06).toFixed(2)}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-xs text-muted-foreground">
                        {chunk.label}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-background/70 p-3">
              <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Sparse Lexical List (Docling)
              </div>
              <div className="space-y-2">
                {preset.sparseIds.map((id, rank) => {
                  const chunk = itemMap.get(id)!;
                  return (
                    <motion.div
                      key={`sparse-${id}`}
                      layout={!prefersReducedMotion ? "position" : false}
                      transition={MOTION_TRANSITION.base}
                      className="rounded-md border border-border bg-card p-2.5"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-semibold text-foreground">
                          #{rank + 1} · {chunk.id}
                        </span>
                        <span className="text-muted-foreground">
                          bm25 {(0.88 - rank * 0.07).toFixed(2)}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-xs text-muted-foreground">
                        {chunk.label}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-3 space-y-2">
            {orderedMerged.map((chunk, rank) => {
              const isReranked =
                phase === "reranked" || phase === "streaming" || phase === "done";
              const isHighlighted = showCitations && chunk.cited;
              const score = isReranked ? chunk.rerankScore : chunk.fusionScore;

              return (
                <motion.div
                  key={chunk.id}
                  layout={!prefersReducedMotion ? "position" : false}
                  transition={MOTION_TRANSITION.slow}
                  style={{
                    transitionDuration: `${MOTION_DURATION_MS.fast}ms`,
                  }}
                  className={cn(
                    "rounded-lg border p-3 transition-colors",
                    isHighlighted
                      ? "border-accent bg-accent-tint"
                      : "border-border bg-background/75"
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex size-5 items-center justify-center rounded border text-[10px] font-semibold",
                          isHighlighted
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-border bg-card text-foreground"
                        )}
                      >
                        {rank + 1}
                      </span>
                      <span className="font-semibold text-foreground">
                        [{chunk.id}] {chunk.label}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "font-semibold tabular-nums",
                        isHighlighted ? "text-accent" : "text-muted-foreground"
                      )}
                    >
                      {isReranked ? "rerank" : "rrf"} {score.toFixed(2)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {chunk.excerpt}
                  </p>
                </motion.div>
              );
            })}
          </div>
        )}
      </LayoutGroup>

      {/* Output Stream Box */}
      <div className="mt-4 rounded-lg border border-border bg-background p-3.5">
        <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Grounded Response Stream
        </div>
        <p className="min-h-[2.75rem] text-xs leading-relaxed text-foreground sm:text-sm">
          {streamCount === 0 ? (
            <span className="text-muted-foreground">
              Click &ldquo;Run Fusion&rdquo; to merge retrieved candidates,
              rerank with FlashRank, and stream cited evidence.
            </span>
          ) : (
            preset.answerTokens.slice(0, streamCount).map((tok, i) => {
              const isCitation = tok.startsWith("[");
              return (
                <span
                  key={`${i}-${tok}`}
                  className={cn(
                    isCitation && "font-mono font-semibold text-accent"
                  )}
                >
                  {tok}{" "}
                </span>
              );
            })
          )}
        </p>
      </div>
    </div>
  );
}
