"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Flip } from "gsap/Flip";
import { gsap } from "@/lib/motion/gsap";
import { DUR, EASE } from "@/lib/motion/tokens";
import raw from "@/data/demos/softmax.json";
import { DemoButton, DemoFrame, prefersReducedMotion } from "@/components/demos/demo-ui";
import { cn } from "@/lib/utils";

gsap.registerPlugin(Flip);

interface SoftmaxData {
  real: boolean;
  source: string;
  context: string;
  logits: { token: string; logit: number }[];
}
const data = raw as SoftmaxData;

function softmax(logits: number[], temperature: number) {
  const scaled = logits.map((l) => l / temperature);
  const max = Math.max(...scaled);
  const exps = scaled.map((s) => Math.exp(s - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

/**
 * Next-token probabilities from a fixed set of logits, computed in the
 * browser. The temperature slider reshapes the distribution; clicking a bar
 * appends that token to the sentence.
 */
export default function SoftmaxDemo() {
  const [temperature, setTemperature] = useState(1);
  const [appended, setAppended] = useState<string | null>(null);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tokenRef = useRef<HTMLSpanElement>(null);
  const flipFrom = useRef<HTMLElement | null>(null);
  const setters = useRef<((value: number) => void)[]>([]);

  const probs = useMemo(() => softmax(data.logits.map((l) => l.logit), temperature), [temperature]);
  const top = probs.indexOf(Math.max(...probs));

  useEffect(() => {
    const reduce = prefersReducedMotion();
    setters.current = barRefs.current.map((bar) =>
      bar
        ? gsap.quickTo(bar, "scaleX", { duration: reduce ? 0 : DUR.fast, ease: EASE.out })
        : () => {}
    );
  }, []);

  useEffect(() => {
    probs.forEach((p, i) => setters.current[i]?.(p));
  }, [probs]);

  // The appended token travels from its bar label into the sentence.
  useEffect(() => {
    const token = tokenRef.current;
    const from = flipFrom.current;
    if (!token || !from || !appended || prefersReducedMotion()) return;
    const vars = Flip.fit(token, from, { getVars: true }) as gsap.TweenVars;
    gsap.from(token, { ...vars, duration: DUR.base, ease: EASE.out, clearProps: "transform" });
    flipFrom.current = null;
  }, [appended]);

  return (
    <DemoFrame
      title="Next-token probabilities"
      real={data.real}
      source={data.source}
      controls={
        <DemoButton onClick={() => setAppended(null)} disabled={!appended}>
          Reset
        </DemoButton>
      }
    >
      <p className="font-serif text-xl text-foreground">
        {data.context}
        {appended ? (
          <span ref={tokenRef} className="inline-block whitespace-pre text-accent">
            {appended}
          </span>
        ) : (
          <span className="ml-1 inline-block h-5 w-[1.5px] translate-y-1 bg-accent" aria-hidden="true" />
        )}
      </p>

      <label className="mt-5 flex items-center gap-3 font-mono text-xs text-muted-foreground">
        <span>Temperature</span>
        <input
          type="range"
          min={0.2}
          max={2}
          step={0.05}
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
          className="flex-1 accent-[var(--amber)]"
        />
        <span className="w-10 text-right tabular-nums text-foreground">{temperature.toFixed(2)}</span>
      </label>

      <ul className="mt-4 space-y-1.5" aria-label="Probability of each next token">
        {data.logits.map((item, i) => (
          <li key={item.token}>
            <button
              type="button"
              disabled={appended !== null}
              onClick={() => {
                flipFrom.current = labelRefs.current[i];
                setAppended(item.token);
              }}
              data-cursor="Append"
              className="group grid w-full grid-cols-[6.5rem_1fr_3.5rem] items-center gap-3 rounded-md px-1 py-0.5 text-left font-mono text-xs cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`${item.token.trim()}: ${(probs[i] * 100).toFixed(1)} percent`}
            >
              <span ref={(el) => { labelRefs.current[i] = el; }} className="truncate whitespace-pre text-foreground">
                {item.token}
              </span>
              <span className="relative h-2.5 overflow-hidden rounded-sm border border-border bg-background">
                <span
                  ref={(el) => { barRefs.current[i] = el; }}
                  className={cn(
                    "absolute inset-0 origin-left",
                    i === top ? "bg-accent" : "bg-foreground/40 group-hover:bg-foreground/60"
                  )}
                  style={{ transform: `scaleX(${probs[i]})` }}
                />
              </span>
              <span className="text-right tabular-nums text-muted-foreground">
                {(probs[i] * 100).toFixed(1)}%{i === top ? " ▲" : ""}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {appended ? (
        <p className="mt-3 font-mono text-[11px] text-muted-foreground">
          This example stores one step of logits. Reset to choose again.
        </p>
      ) : null}
    </DemoFrame>
  );
}
