"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Flip } from "gsap/Flip";
import { gsap } from "@/lib/motion/gsap";
import { DUR, EASE } from "@/lib/motion/tokens";
import raw from "@/data/demos/rag.json";
import { DemoButton, DemoFrame, prefersReducedMotion } from "@/components/demos/demo-ui";
import { cn } from "@/lib/utils";

gsap.registerPlugin(Flip);

interface RagData {
  real: boolean;
  source: string;
  query: string;
  k: number;
  chunks: Record<string, string>;
  bm25: string[];
  dense: string[];
  flashrank: Record<string, number>;
  topK: number;
  answer: { text: string; cites: string[] }[];
}
const data = raw as RagData;

type Phase = "lists" | "fused" | "reranked" | "answered";
const ORDER: Phase[] = ["lists", "fused", "reranked", "answered"];

interface Entry {
  key: string;
  id: string;
  list: "bm25" | "dense";
  rank: number;
}

/**
 * Ask My Paper, step by step: the query's BM25 and dense rankings physically
 * merge into one list ranked by RRF (scores computed here from the ranks,
 * k = 60), FlashRank reorders it, and the answer streams in while the chunks
 * it cites light up.
 */
export default function RagDemo() {
  const rootRef = useRef<HTMLDivElement>(null);
  const answerRef = useRef<HTMLParagraphElement>(null);
  const [phase, setPhase] = useState<Phase>("lists");
  const [cited, setCited] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const timeline = useRef<ReturnType<typeof gsap.timeline> | null>(null);

  const entries: Entry[] = useMemo(
    () => [
      ...data.bm25.map((id, i) => ({ key: `b-${id}`, id, list: "bm25" as const, rank: i + 1 })),
      ...data.dense.map((id, i) => ({ key: `d-${id}`, id, list: "dense" as const, rank: i + 1 })),
    ],
    []
  );

  // RRF exactly as the retriever computes it: sum of 1 / (k + rank), rank from 1.
  const rrf = useMemo(() => {
    const scores: Record<string, number> = {};
    for (const e of entries) scores[e.id] = (scores[e.id] ?? 0) + 1 / (data.k + e.rank);
    return scores;
  }, [entries]);
  const fusedOrder = useMemo(() => Object.keys(rrf).sort((a, b) => rrf[b] - rrf[a]), [rrf]);
  const rerankOrder = useMemo(
    () => [...fusedOrder].sort((a, b) => (data.flashrank[b] ?? 0) - (data.flashrank[a] ?? 0)),
    [fusedOrder]
  );

  const place = (entry: Entry, p: Phase) => {
    if (p === "lists") return { col: entry.list === "bm25" ? 1 : 3, row: entry.rank };
    const order = p === "fused" ? fusedOrder : rerankOrder;
    return { col: 2, row: order.indexOf(entry.id) + 1 };
  };

  // A chunk found by both retrievers keeps its BM25 copy; the dense copy merges into it.
  const isDuplicate = (entry: Entry) => entry.list === "dense" && data.bm25.includes(entry.id);

  const applyLayout = (p: Phase, animate: boolean) => {
    const root = rootRef.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-entry]"));
    const state = animate ? Flip.getState(els) : null;
    els.forEach((el) => {
      const entry = entries.find((e) => e.key === el.dataset.entry)!;
      const { col, row } = place(entry, p);
      el.style.gridColumn = String(col);
      el.style.gridRow = String(row);
    });
    const merged = els.filter((el) => p !== "lists" && isDuplicate(entries.find((e) => e.key === el.dataset.entry)!));
    if (state) {
      return Flip.from(state, {
        duration: DUR.slow,
        ease: EASE.inOut,
        stagger: 0.03,
        onComplete: () => {
          if (merged.length) gsap.to(merged, { opacity: 0, duration: DUR.fast, ease: EASE.out });
        },
      });
    }
    // Duplicate copies show only in the two-list view (guard: GSAP warns on an empty target list).
    const duplicates = els.filter((el) => isDuplicate(entries.find((e) => e.key === el.dataset.entry)!));
    if (duplicates.length) gsap.set(duplicates, { opacity: p === "lists" ? 1 : 0 });
    return null;
  };

  const go = (next: Phase, animate: boolean) => {
    setPhase(next);
    // Layout updates after React has rendered the new labels.
    requestAnimationFrame(() => applyLayout(next, animate));
  };

  const streamAnswer = (animate: boolean) => {
    const target = answerRef.current;
    if (!target) return;
    target.textContent = "";
    if (!animate) {
      target.textContent = data.answer.map((s) => s.text).join(" ");
      setCited([...new Set(data.answer.flatMap((s) => s.cites))]);
      return;
    }
    const tl = gsap.timeline();
    timeline.current = tl;
    let at = 0;
    data.answer.forEach((sentence, i) => {
      const words = sentence.text.split(" ");
      tl.call(() => setCited((prev) => [...new Set([...prev, ...sentence.cites])]), [], at);
      words.forEach((word, w) => {
        tl.call(
          () => {
            target.textContent += (i > 0 || w > 0 ? " " : "") + word;
          },
          [],
          at + w * 0.035
        );
      });
      at += words.length * 0.035 + 0.12;
    });
    tl.call(() => setRunning(false), [], at);
  };

  const step = () => {
    const reduce = prefersReducedMotion();
    const next = ORDER[ORDER.indexOf(phase) + 1];
    if (!next) return;
    if (next === "answered") {
      setPhase("answered");
      streamAnswer(!reduce);
    } else go(next, !reduce);
  };

  const run = () => {
    const reduce = prefersReducedMotion();
    reset();
    if (reduce) {
      setPhase("answered");
      requestAnimationFrame(() => applyLayout("reranked", false));
      streamAnswer(false);
      return;
    }
    setRunning(true);
    const tl = gsap.timeline();
    timeline.current = tl;
    tl.call(() => go("fused", true), [], 0.2)
      .call(() => go("reranked", true), [], 0.2 + DUR.slow + 0.45)
      .call(
        () => {
          setPhase("answered");
          streamAnswer(true);
        },
        [],
        0.2 + 2 * (DUR.slow + 0.45)
      );
  };

  const reset = () => {
    timeline.current?.kill();
    setRunning(false);
    setCited([]);
    if (answerRef.current) answerRef.current.textContent = "";
    go("lists", false);
  };

  useEffect(() => {
    applyLayout("lists", false);
    return () => {
      timeline.current?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const label = (entry: Entry) => {
    if (phase === "lists") return `#${entry.rank}`;
    if (phase === "fused") return `RRF ${rrf[entry.id].toFixed(4)}`;
    return `FR ${(data.flashrank[entry.id] ?? 0).toFixed(2)}`;
  };
  const kept = (id: string) => phase === "lists" || phase === "fused" || rerankOrder.indexOf(id) < data.topK;

  return (
    <DemoFrame
      title="Hybrid retrieval, step by step"
      real={data.real}
      source={data.source}
      controls={
        <>
          <DemoButton primary onClick={run} disabled={running} data-cursor="Play">
            Run query
          </DemoButton>
          <DemoButton onClick={step} disabled={running || phase === "answered"}>
            Step
          </DemoButton>
          <DemoButton onClick={reset}>Reset</DemoButton>
        </>
      }
    >
      <p className="font-mono text-xs text-muted-foreground">
        Query: <span className="text-foreground">{data.query}</span>
      </p>

      <div className="mt-4 grid grid-cols-3 gap-x-3 font-mono text-[11px] text-muted-foreground">
        <span>BM25</span>
        <span className="text-center">
          {phase === "lists" ? "Fused" : phase === "fused" ? `RRF, k=${data.k}` : `FlashRank, top ${data.topK}`}
        </span>
        <span className="text-right">Dense</span>
      </div>

      <div
        ref={rootRef}
        className="relative mt-2 grid grid-cols-3 gap-x-3 gap-y-1.5"
        style={{ gridTemplateRows: `repeat(${Math.max(data.bm25.length, data.dense.length, fusedOrder.length)}, 2rem)` }}
      >
        {entries.map((entry) => {
          const active = phase === "answered" && cited.includes(entry.id);
          return (
            <div
              key={entry.key}
              data-entry={entry.key}
              className={cn(
                "flex items-center justify-between rounded-md border px-2 font-mono text-[11px] tabular-nums transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)]",
                active ? "border-accent bg-accent-tint text-foreground" : "border-border bg-background text-foreground",
                !kept(entry.id) && "opacity-40"
              )}
            >
              <span>{entry.id}</span>
              <span className="text-muted-foreground">{label(entry)}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 rounded-lg border border-border bg-background p-3">
        <div className="font-mono text-[11px] text-muted-foreground">Answer</div>
        <p ref={answerRef} aria-live="polite" className="mt-1 min-h-[3.5rem] text-sm leading-relaxed text-foreground" />
      </div>

      <details className="mt-3 text-xs text-muted-foreground">
        <summary className="cursor-pointer font-mono">Chunk text</summary>
        <ul className="mt-2 space-y-1">
          {Object.entries(data.chunks).map(([id, text]) => (
            <li key={id}>
              <span className={cn("font-mono", cited.includes(id) && phase === "answered" ? "text-accent" : "text-foreground")}>{id}</span>{" "}
              {text}
            </li>
          ))}
        </ul>
      </details>
    </DemoFrame>
  );
}
