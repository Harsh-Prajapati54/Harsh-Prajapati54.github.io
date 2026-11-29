/** Shared geometry types for the "How I build" figure (no content imports). */

export const FIGURE_W = 100;
export const FIGURE_H = 75;
export const NODE_COUNT = 16;
export const LINK_COUNT = 7;

export interface FigureNode {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Frost fill opacity (structure). */
  frost: number;
  /** Amber fill opacity (what is active, or intensity in the heatmap). */
  amber: number;
}

export interface FigureLabel {
  x: number;
  y: number;
  text: string;
  align?: "start" | "middle" | "end";
}

export interface Beat {
  id: string;
  title: string;
  body: string;
  sources?: string[];
  caption: string;
  nodes: FigureNode[];
  links: string[];
  labels: FigureLabel[];
}
