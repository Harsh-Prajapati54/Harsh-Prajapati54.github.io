"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Undo2 } from "lucide-react";
import { MOTION_CSS_EASING, MOTION_DURATION_MS } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";

interface TokenCandidate {
  token: string;
  logit: number;
}

interface DecodingStep {
  candidates: TokenCandidate[];
}

const DECODING_STEPS: DecodingStep[] = [
  {
    candidates: [
      { token: "mask", logit: 4.1 },
      { token: "triu", logit: 3.3 },
      { token: "torch", logit: 2.8 },
      { token: "attn", logit: 1.9 },
      { token: "zeros", logit: 1.2 },
    ],
  },
  {
    candidates: [
      { token: " =", logit: 4.5 },
      { token: ".masked_fill", logit: 3.1 },
      { token: "(T,", logit: 2.2 },
      { token: "_causal", logit: 1.7 },
      { token: ".to(", logit: 0.9 },
    ],
  },
  {
    candidates: [
      { token: " torch.triu(", logit: 4.2 },
      { token: " torch.ones(", logit: 3.4 },
      { token: " causal_grid(", logit: 2.1 },
      { token: " attn_scores", logit: 1.5 },
      { token: " diagonal", logit: 0.7 },
    ],
  },
  {
    candidates: [
      { token: "ones(T, T),", logit: 4.0 },
      { token: "scores,", logit: 3.2 },
      { token: "eye(T),", logit: 2.3 },
      { token: "device=x", logit: 1.6 },
      { token: "dtype=bool", logit: 1.0 },
    ],
  },
  {
    candidates: [
      { token: " diagonal=1)", logit: 4.6 },
      { token: " masked_fill(-inf)", logit: 3.5 },
      { token: " .bool()", logit: 2.5 },
      { token: " .unsqueeze(0)", logit: 1.4 },
      { token: " )", logit: 0.6 },
    ],
  },
];

function computeSoftmax(candidates: TokenCandidate[], temperature: number) {
  const maxLogit = Math.max(...candidates.map((c) => c.logit));
  const exps = candidates.map((c) =>
    Math.exp((c.logit - maxLogit) / Math.max(0.15, temperature))
  );
  const sum = exps.reduce((acc, val) => acc + val, 0);
  return candidates.map((c, idx) => ({
    ...c,
    prob: exps[idx] / sum,
  }));
}

/**
 * Demo 3 — Interactive Probability Bar Chart (GPT-Style LLM):
 * Live temperature slider recomputes next-token softmax distribution in
 * real time using GPU-only `transform: scaleX(...)`; clicking any token bar
 * appends that token to the generated autoregressive sequence.
 */
export function ProbabilityBarChartDemo() {
  const [temperature, setTemperature] = useState(0.8);
  const [chosenTokens, setChosenTokens] = useState<string[]>([]);

  const stepIndex = Math.min(chosenTokens.length, DECODING_STEPS.length - 1);
  const isComplete = chosenTokens.length >= DECODING_STEPS.length;

  const distribution = useMemo(
    () => computeSoftmax(DECODING_STEPS[stepIndex].candidates, temperature),
    [stepIndex, temperature]
  );

  const topToken = distribution.reduce(
    (best, curr) => (curr.prob > best.prob ? curr : best),
    distribution[0]
  );

  const appendToken = (tok: string) => {
    if (isComplete) return;
    setChosenTokens((prev) => [...prev, tok]);
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Interactive Demo · Autoregressive Softmax Sampling
          </div>
          <h4 className="mt-0.5 text-sm font-semibold text-foreground">
            Adjust Temperature &amp; Click Any Token to Append
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={chosenTokens.length === 0}
            onClick={() => setChosenTokens((prev) => prev.slice(0, -1))}
            className="interactive-quiet inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-foreground hover:border-border-strong disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Undo2 className="size-3" />
            <span>Undo</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setChosenTokens([]);
              setTemperature(0.8);
            }}
            className="interactive-quiet inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground hover:border-border-strong hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw className="size-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Temperature Slider */}
      <div className="mt-4 rounded-lg border border-border bg-background/70 p-3.5">
        <div className="flex items-center justify-between font-mono text-xs">
          <label htmlFor="llm-temp-slider" className="text-foreground">
            Sampling Temperature (&tau;)
          </label>
          <span className="font-semibold tabular-nums text-accent">
            &tau; = {temperature.toFixed(1)}
          </span>
        </div>
        <input
          id="llm-temp-slider"
          type="range"
          min={0.2}
          max={2.0}
          step={0.1}
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="mt-2 h-2 w-full cursor-pointer accent-accent"
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] text-muted-foreground">
          <span>0.2 · Sharp / Greedy</span>
          <span>1.0 · Calibrated</span>
          <span>2.0 · Flat / Exploratory</span>
        </div>
      </div>

      {/* Live Token Probability Bars */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          <span>
            {isComplete
              ? "Sequence Complete (5/5 tokens)"
              : `Step ${chosenTokens.length + 1} Next-Token Probabilities`}
          </span>
          <span>Click Bar to Sample</span>
        </div>

        {distribution.map((item) => {
          const isTop = item.token === topToken.token;
          return (
            <button
              key={item.token}
              type="button"
              disabled={isComplete}
              onClick={() => appendToken(item.token)}
              className={cn(
                "interactive-quiet group block w-full rounded-lg border p-2.5 text-left cursor-pointer disabled:opacity-50 disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isTop
                  ? "border-accent/50 bg-accent-tint hover:border-accent"
                  : "border-border bg-background/70 hover:border-border-strong hover:bg-card-elevated"
              )}
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-semibold text-foreground">
                  &ldquo;{item.token}&rdquo;
                </span>
                <span
                  className={cn(
                    "tabular-nums font-semibold",
                    isTop ? "text-accent" : "text-muted-foreground"
                  )}
                >
                  {(item.prob * 100).toFixed(1)}%
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-xs border border-border bg-background">
                <div
                  style={{
                    transform: `scaleX(${item.prob})`,
                    transformOrigin: "left center",
                    transition: `transform ${MOTION_DURATION_MS.fast}ms ${MOTION_CSS_EASING.out}`,
                  }}
                  className={cn(
                    "h-full w-full",
                    isTop ? "bg-accent" : "bg-foreground/45"
                  )}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Generated Sequence */}
      <div className="mt-4 rounded-lg border border-border bg-background p-3.5">
        <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Active Token Sequence
        </div>
        <div className="font-mono text-xs leading-relaxed text-foreground sm:text-sm">
          <span className="text-muted-foreground">def causal_attn(): </span>
          {chosenTokens.map((tok, i) => (
            <span key={`${i}-${tok}`} className="font-semibold text-accent">
              {tok}
            </span>
          ))}
          {!isComplete ? (
            <span className="ml-0.5 inline-block border-b-2 border-accent px-1 text-[11px] text-muted-foreground">
              _
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
