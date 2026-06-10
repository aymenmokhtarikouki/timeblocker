/**
 * Lucent — the Motion System (the Feel Law, encoded).
 *
 * The single source of truth for `05_SIGNATURE_MOTION.md`. Every spring, every
 * easing curve, every duration in the app comes from here — components NEVER
 * inline raw spring numbers or bezier values. Import a preset by name.
 *
 *   · §1 — the 8 spring presets (smooth/snappy/bouncy/drag/gentle/micro/wobble/lazy)
 *   · §2 — timed easing curves + the duration ladder
 *   · helpers — velocity hand-off, staggered delays, reduced-motion config swap
 *
 * Implementation is Reanimated 3 only. These are plain config objects + worklet
 * helpers, safe to use on the UI thread.
 */

import { Easing, withSpring, withTiming, type WithSpringConfig, type WithTimingConfig } from 'react-native-reanimated';

/* ────────────────────────────────────────────────────────────────────────────
 * 1 · Spring presets (§1)
 *     Rule: bigger/more important element → softer/slower (gentle/lazy).
 *           smaller/more frequent interaction → tighter/faster (snappy/micro).
 * ──────────────────────────────────────────────────────────────────────────*/

export const springs = {
  /** Settled, no overshoot — sheets, layout shifts, route changes, reflow. */
  smooth: { stiffness: 300, damping: 30 },
  /** Quick, crisp, tiny overshoot — toggles, taps, segmented control, chips. */
  snappy: { stiffness: 500, damping: 25 },
  /** Lively, visible overshoot — block fly-in, celebrations, "added". */
  bouncy: { stiffness: 400, damping: 20 },
  /** Tight follow + clean snap — drag-follow and snap-to-grid release. */
  drag: { stiffness: 700, damping: 40, mass: 0.6 },
  /** Slow, luxurious, weighty — large/hero moves, onboarding, empty orbs. */
  gentle: { stiffness: 180, damping: 26 },
  /** Near-instant, no overshoot — checkbox, radio, ≤8px state flips. */
  micro: { stiffness: 800, damping: 32 },
  /** Oscillates 2–3× then settles — invalid input wobble, rejection. */
  wobble: { stiffness: 600, damping: 12 },
  /** Heavy, deliberate float — the Zen empty state, ambient hero motion. */
  lazy: { stiffness: 120, damping: 22, mass: 1.2 },
} as const satisfies Record<string, WithSpringConfig>;

export type SpringName = keyof typeof springs;

/* ────────────────────────────────────────────────────────────────────────────
 * 2 · Timed easing curves (§2) — only where springs don't fit
 *     Never the default linear easing, never Easing.ease.
 * ──────────────────────────────────────────────────────────────────────────*/

export const easings = {
  /** General cross-fades, color/opacity transitions. */
  standard: Easing.bezier(0.2, 0, 0, 1),
  /** Things arriving (fade/scale in) — fast then settle. */
  entrance: Easing.out(Easing.cubic),
  /** Things leaving — slow then accelerate away. */
  exit: Easing.in(Easing.cubic),
  /** Hero moments needing extra deceleration drama. */
  emphasized: Easing.bezier(0.3, 0, 0, 1),
  /** ONLY for continuous loops (gradient drift, shimmer, ring rotation). */
  linear: Easing.linear,
} as const;

export type EasingName = keyof typeof easings;

/* ────────────────────────────────────────────────────────────────────────────
 * 2b · Duration ladder (timed motion only — springs have no duration)
 *      Anything a user waits on stays ≤ base (240ms). Ambient loops ≥ 600ms.
 * ──────────────────────────────────────────────────────────────────────────*/

export const durations = {
  instant: 120,
  quick: 180,
  base: 240,
  slow: 360,
  /** Ambient/decorative loop floor — reads as atmosphere, not a glitch. */
  ambient: 600,
} as const;

export type DurationName = keyof typeof durations;

/** Exits run ~0.7× their enter duration — users have already moved on. */
export const EXIT_RATIO = 0.7;

/* ────────────────────────────────────────────────────────────────────────────
 * 3 · Choreography constants (§3)
 * ──────────────────────────────────────────────────────────────────────────*/

/** Per-item stagger for cascading mounts (30–50ms reads as craft). */
export const STAGGER_MS = 40;
/** Clamp cumulative stagger so item 20 doesn't wait ~800ms. */
export const STAGGER_MAX_ITEMS = 8;

/**
 * Staggered entrance delay for a list/grid item by index, clamped so deep
 * items don't lag. `cascadeDelay(index)` → ms.
 */
export function cascadeDelay(index: number, step = STAGGER_MS, maxItems = STAGGER_MAX_ITEMS): number {
  'worklet';
  return Math.min(index, maxItems) * step;
}

/* ────────────────────────────────────────────────────────────────────────────
 * 4 · Builders — keep config out of components
 * ──────────────────────────────────────────────────────────────────────────*/

/** A spring animation from a named preset: `spring(1, 'snappy')`. */
export function spring<T extends number>(toValue: T, preset: SpringName = 'smooth', extra?: WithSpringConfig) {
  'worklet';
  return withSpring(toValue, { ...springs[preset], ...extra });
}

/** A timed animation from a named curve + duration: `timing(1, 'base', 'entrance')`. */
export function timing<T extends number>(
  toValue: T,
  duration: DurationName | number = 'base',
  easing: EasingName = 'standard',
  extra?: WithTimingConfig,
) {
  'worklet';
  const ms = typeof duration === 'number' ? duration : durations[duration];
  return withTiming(toValue, { duration: ms, easing: easings[easing], ...extra });
}

/**
 * Velocity hand-off (§6) — seed the settle spring with the gesture's exit
 * velocity so release is continuous with the finger, never a fresh animation.
 * `settle(snapTarget, e.velocityY)`.
 */
export function settle(toValue: number, velocity: number, preset: SpringName = 'drag', extra?: WithSpringConfig) {
  'worklet';
  return withSpring(toValue, { ...springs[preset], velocity, ...extra });
}

/* ────────────────────────────────────────────────────────────────────────────
 * 5 · The Lift (§4) — press feedback config, shared by Lift component & others
 * ──────────────────────────────────────────────────────────────────────────*/

export const lift = {
  /** Default control scale on press-in. */
  scale: 0.97,
  /** Cards lift less (and raise elevation). */
  scaleCard: 0.98,
  /** The FAB lifts more (and deepens its shadow). */
  scaleFab: 0.94,
  /** Surface brightness lift on press (1–2%). */
  brightness: 0.02,
} as const;
