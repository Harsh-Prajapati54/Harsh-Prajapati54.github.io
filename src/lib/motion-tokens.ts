/**
 * Central Motion Tokens
 *
 * Strictly 3 custom easing curves and 3 durations shared across CSS,
 * Motion (Framer Motion), and GSAP. Default `ease` and `linear` are never used.
 */

export const MOTION_CURVES = {
  /** Primary entrance & layout morph curve */
  outExpo: [0.16, 1, 0.3, 1] as const,
  /** Quiet baseline UI feedback curve */
  out: [0.22, 1, 0.36, 1] as const,
  /** Reversible continuous state shift curve */
  inOut: [0.45, 0, 0.55, 1] as const,
} as const;

export const MOTION_CSS_EASING = {
  outExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
  out: "cubic-bezier(0.22, 1, 0.36, 1)",
  inOut: "cubic-bezier(0.45, 0, 0.55, 1)",
} as const;

/** Durations in seconds for Motion/GSAP and milliseconds for CSS/timers */
export const MOTION_DURATION_S = {
  /** Quiet interactive baseline feedback (150ms, within 120–250ms) */
  fast: 0.15,
  /** Interactive bar/tab/step transitions (220ms, within 120–250ms) */
  base: 0.22,
  /** Shared-element morphs & structural sequence steps (360ms) */
  slow: 0.36,
} as const;

export const MOTION_DURATION_MS = {
  fast: 150,
  base: 220,
  slow: 360,
} as const;

/** Meaningful stagger ceiling (strictly <= 40ms between items) */
export const MOTION_STAGGER_S = 0.036;

export const MOTION_TRANSITION = {
  fast: {
    duration: MOTION_DURATION_S.fast,
    ease: MOTION_CURVES.out,
  },
  base: {
    duration: MOTION_DURATION_S.base,
    ease: MOTION_CURVES.out,
  },
  slow: {
    duration: MOTION_DURATION_S.slow,
    ease: MOTION_CURVES.outExpo,
  },
} as const;

/**
 * Evaluates a CSS cubic-bezier(x1, y1, x2, y2) curve for GSAP/rAF timelines
 * so GSAP uses the exact same custom easing curves as CSS and Motion.
 */
export function createCubicBezierEase(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): (t: number) => number {
  const sampleCurveX = (t: number) =>
    ((1 - 3 * x2 + 3 * x1) * t + (3 * x2 - 6 * x1)) * t * t + 3 * x1 * t;
  const sampleCurveY = (t: number) =>
    ((1 - 3 * y2 + 3 * y1) * t + (3 * y2 - 6 * y1)) * t * t + 3 * y1 * t;
  const sampleDerivX = (t: number) =>
    3 * (1 - 3 * x2 + 3 * x1) * t * t + 2 * (3 * x2 - 6 * x1) * t + 3 * x1;

  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const dx = sampleCurveX(t) - x;
      if (Math.abs(dx) < 1e-5) break;
      const d = sampleDerivX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= dx / d;
    }
    return sampleCurveY(Math.min(1, Math.max(0, t)));
  };
}

export const MOTION_GSAP_EASE = {
  outExpo: createCubicBezierEase(...MOTION_CURVES.outExpo),
  out: createCubicBezierEase(...MOTION_CURVES.out),
  inOut: createCubicBezierEase(...MOTION_CURVES.inOut),
} as const;

