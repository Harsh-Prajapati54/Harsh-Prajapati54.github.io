import { portfolioData } from "@/data/portfolio";

/**
 * "How I build": four beats, one persistent figure.
 *
 * Geometry lives in a 100 × 75 viewBox (the figure is always 4:3). Nodes are
 * rectangles in those units; links are SVG path strings in the same units.
 * The same data renders the static figures (no JS, reduced motion) and drives
 * the scroll-scrubbed Flip + MorphSVG sequence.
 */

import {
  LINK_COUNT,
  NODE_COUNT,
  type Beat,
  type FigureNode,
} from "@/data/how-i-build-geometry";

export * from "@/data/how-i-build-geometry";

const hidden = (cx: number, cy: number): FigureNode => ({
  x: cx - 0.2,
  y: cy - 0.2,
  w: 0.4,
  h: 0.4,
  frost: 0,
  amber: 0,
});
const point = (x: number, y: number) => `M${x} ${y} L${x} ${y}`;

/* Beat 1: eight token chips; the newest token looks back at every earlier one. */
const chipX = (i: number) => 8 + i * 11;
const chipCenter = (i: number) => chipX(i) + 4;
const beat1Nodes: FigureNode[] = Array.from({ length: NODE_COUNT }, (_, i) =>
  i < 8
    ? { x: chipX(i), y: 40, w: 8, h: 6, frost: i === 7 ? 0 : 0.18, amber: i === 7 ? 1 : 0 }
    : hidden(chipCenter(7), 43)
);
const beat1Links = Array.from({ length: LINK_COUNT }, (_, j) => {
  const x0 = chipCenter(7);
  const x1 = chipCenter(j);
  const lift = 4 + (x0 - x1) * 0.35;
  return `M${x0} 40 Q${(x0 + x1) / 2} ${40 - lift} ${x1} 40`;
});

/* Beat 2: a 4 × 4 heatmap (rows = samples, columns = classes); amber opacity
   is intensity, and a tick under each column marks that class's threshold. */
const heat = [
  [0.15, 0.62, 0.3, 0.8],
  [0.55, 0.2, 0.9, 0.35],
  [0.25, 0.7, 0.45, 0.1],
  [0.85, 0.3, 0.2, 0.6],
];
const thresholds = [0.5, 0.45, 0.6, 0.4];
const cellX = (c: number) => 20 + c * 16;
const cellY = (r: number) => 10 + r * 12.5;
const beat2Nodes: FigureNode[] = Array.from({ length: NODE_COUNT }, (_, i) => {
  const r = Math.floor(i / 4);
  const c = i % 4;
  return { x: cellX(c), y: cellY(r), w: 14, h: 10.5, frost: 0.06, amber: heat[r][c] };
});
const beat2Links = Array.from({ length: LINK_COUNT }, (_, k) => {
  if (k >= 4) return point(50, 64);
  const x = cellX(k) + 14 * thresholds[k];
  return `M${x} 61 L${x} 66`;
});

/* Beat 3: the autoposter pipeline, four real stages. */
const boxX = (i: number) => 6 + i * 23;
const beat3Nodes: FigureNode[] = Array.from({ length: NODE_COUNT }, (_, i) =>
  i < 4
    ? { x: boxX(i), y: 30, w: 18, h: 14, frost: i === 2 ? 0 : 0.12, amber: i === 2 ? 1 : 0 }
    : hidden(boxX(i % 4) + 9, 37)
);
const beat3Links = Array.from({ length: LINK_COUNT }, (_, k) =>
  k < 3 ? `M${boxX(k) + 18} 37 L${boxX(k + 1)} 37` : point(50, 37)
);

/* Beat 4: litgpt PR #2355 — a branch off main with three commits, still open. */
const sq = (cx: number, cy: number, s = 3.2, frost = 0.7, amber = 0): FigureNode => ({
  x: cx - s / 2,
  y: cy - s / 2,
  w: s,
  h: s,
  frost,
  amber,
});
const beat4Nodes: FigureNode[] = [
  sq(14, 52),
  sq(30, 52),
  sq(62, 52),
  sq(80, 52),
  sq(46, 30),
  sq(56, 30),
  sq(66, 30),
  sq(80, 30, 4.6, 0, 1),
  ...Array.from({ length: 8 }, () => hidden(50, 52)),
];
const beat4Links = [
  "M6 52 L94 52",
  "M30 52 C37 52 37 30 44 30 L66 30",
  "M66 30 L77.7 30",
  ...Array.from({ length: 4 }, () => point(50, 52)),
];

const philosophy = portfolioData.stackAndPhilosophy.philosophy;

export const beats: Beat[] = [
  {
    id: "first-principles",
    title: "First principles",
    body: philosophy[0].description,
    sources: portfolioData.stackAndPhilosophy.primarySources,
    caption: "A causal mask: each token attends only to the tokens before it.",
    nodes: beat1Nodes,
    links: beat1Links,
    labels: [{ x: chipCenter(7), y: 52, text: "newest token", align: "middle" }],
  },
  {
    id: "evaluation",
    title: "Evaluation",
    body: philosophy[1].description,
    caption: "Schematic: per-class scores, each with its own threshold tick.",
    nodes: beat2Nodes,
    links: beat2Links,
    labels: [
      { x: 20, y: 71, text: "classes", align: "start" },
      { x: 84, y: 71, text: "thresholds", align: "end" },
    ],
  },
  {
    id: "shipping",
    title: "Shipping",
    body: "The autoposter runs daily on GitHub Actions and delivers through Google Drive; Ask My Paper answers through Groq after hybrid retrieval and reranking.",
    caption: "Instagram autoposter: generated, rendered, scheduled, delivered.",
    nodes: beat3Nodes,
    links: beat3Links,
    labels: [
      { x: boxX(0) + 9, y: 50, text: "Groq", align: "middle" },
      { x: boxX(1) + 9, y: 50, text: "Pillow", align: "middle" },
      { x: boxX(2) + 9, y: 50, text: "GitHub Actions", align: "middle" },
      { x: boxX(3) + 9, y: 50, text: "Google Drive", align: "middle" },
    ],
  },
  {
    id: "open-source",
    title: "Open source",
    body: "On CPU, float16 sampling in litgpt could pick zero-probability tokens. Computing softmax in float32 cut wrong picks from 17 to 0 in 10,000 seeds (PR #2355, open).",
    caption: "litgpt PR #2355: a branch off main with three commits, open for review.",
    nodes: beat4Nodes,
    links: beat4Links,
    labels: [
      { x: 6, y: 59, text: "main", align: "start" },
      { x: 80, y: 23, text: "PR #2355, open", align: "middle" },
    ],
  },
];
