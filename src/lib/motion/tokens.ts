/**
 * Motion tokens: three curves and three durations, shared by CSS (globals.css
 * defines the same values as --ease-* and --dur-*), GSAP and inline styles.
 *
 * - out:   entrances and UI feedback
 * - inOut: things moving or morphing on screen
 * - draw:  lines, arcs and curves drawing in (long settle)
 *
 * Scrubbed timelines map 1:1 to scroll position; the tweens inside them use
 * `inOut`. Simulations (gradient descent) step per frame with no easing.
 */

export const EASE_CSS = {
  out: "cubic-bezier(0.22, 1, 0.36, 1)",
  inOut: "cubic-bezier(0.77, 0, 0.175, 1)",
  draw: "cubic-bezier(0.16, 1, 0.3, 1)",
} as const;

/** Bezier control points, used to register the GSAP CustomEases. */
export const EASE_POINTS = {
  out: "0.22,1,0.36,1",
  inOut: "0.77,0,0.175,1",
  draw: "0.16,1,0.3,1",
} as const;

/** GSAP ease names (registered once in ./gsap.ts). */
export const EASE = {
  out: "hp-out",
  inOut: "hp-inOut",
  draw: "hp-draw",
} as const;

/** Durations in seconds (GSAP). */
export const DUR = {
  fast: 0.12,
  base: 0.24,
  slow: 0.52,
} as const;

/** Durations in milliseconds (CSS-in-JS, timers). */
export const DUR_MS = {
  fast: 120,
  base: 240,
  slow: 520,
} as const;

/**
 * gsap.matchMedia() conditions. Every animated component builds its desktop,
 * compact (touch / narrow) and reduced-motion variants from these.
 */
export const MQ = {
  reduce: "(prefers-reduced-motion: reduce)",
  motionOK: "(prefers-reduced-motion: no-preference)",
  desktop:
    "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (hover: hover) and (pointer: fine)",
  compact:
    "(prefers-reduced-motion: no-preference) and (max-width: 1023px), (prefers-reduced-motion: no-preference) and (pointer: coarse)",
  finePointer: "(hover: hover) and (pointer: fine)",
} as const;

export const INTRO_SESSION_KEY = "hp-intro-seen";
