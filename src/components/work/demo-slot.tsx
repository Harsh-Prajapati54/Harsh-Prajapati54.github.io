"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import dynamic from "next/dynamic";
import type { DemoId } from "@/data/portfolio";
import { DemoFallback } from "@/components/demos/demo-fallback";

const FALLBACK: Record<DemoId, { title: string; summary: string }> = {
  rag: { title: "Hybrid retrieval, step by step", summary: "BM25 and dense lists fuse with RRF (k=60), FlashRank reorders, and the answer cites its chunks." },
  softmax: { title: "Next-token probabilities", summary: "A temperature slider reshapes the softmax over a fixed set of logits." },
  gradcam: { title: "X-ray and Grad-CAM", summary: "Drag between the image and its heatmap; 14 class scores sit against their thresholds." },
};

const load = (demo: DemoId): ComponentType =>
  dynamic(
    () =>
      ({
        rag: () => import("@/components/demos/rag-demo"),
        softmax: () => import("@/components/demos/softmax-demo"),
        gradcam: () => import("@/components/demos/gradcam-demo"),
      })[demo](),
    { ssr: false, loading: () => <DemoFallback {...FALLBACK[demo]} /> }
  );

/** Loads the demo chunk only when it comes near the viewport. */
export function DemoSlot({ demo }: { demo: DemoId }) {
  const ref = useRef<HTMLDivElement>(null);
  const [Demo, setDemo] = useState<ComponentType | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setDemo(() => load(demo));
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [demo]);

  return <div ref={ref}>{Demo ? <Demo /> : <DemoFallback {...FALLBACK[demo]} />}</div>;
}
