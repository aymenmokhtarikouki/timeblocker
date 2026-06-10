/**
 * useReduceMotion — the accessibility gate for all motion (§10).
 *
 * Reduce Motion means *calmer*, not *dead*:
 *   · large springs/slides → quick cross-fades (timing, 150ms, standard)
 *   · overshoot/bounce → removed (settle straight to target)
 *   · ambient loops → freeze to their most beautiful single frame
 *   · parallax → disabled
 *   · haptics still fire (they're an accessibility aid)
 *
 * Wraps Reanimated's `useReducedMotion()` and exposes small, ergonomic helpers
 * components call to pick the right animation without branching everywhere.
 *
 * @example
 * const rm = useReduceMotion();
 * scale.value = rm.spring(1, 'bouncy'); // → cross-fade-equivalent when RM on
 */

import { useMemo } from 'react';
import {
  useReducedMotion as useRNReducedMotion,
  withSpring,
  withTiming,
  type WithSpringConfig,
  type WithTimingConfig,
} from 'react-native-reanimated';
import { springs, easings, type SpringName, type EasingName, type DurationName, durations } from '@/lib/motion';

/** Cross-fade fallback used in place of springs/slides when RM is on. */
const RM_FALLBACK: WithTimingConfig = { duration: 150, easing: easings.standard };

export interface ReduceMotionApi {
  /** True when the OS "Reduce Motion" accessibility setting is enabled. */
  enabled: boolean;
  /**
   * Spring when motion is allowed; a 150ms cross-fade-equivalent timing when
   * reduced (settles straight to target, no overshoot).
   */
  spring: (toValue: number, preset?: SpringName, extra?: WithSpringConfig) => number;
  /** Timed animation; collapses to the calm 150ms fallback when reduced. */
  timing: (toValue: number, duration?: DurationName | number, easing?: EasingName, extra?: WithTimingConfig) => number;
  /**
   * For ambient loops: returns the still "frozen" frame value when reduced,
   * else `undefined` so the caller runs its normal loop.
   * `const frozen = rm.freeze(0.8);` → use `frozen ?? animatedLoop`.
   */
  freeze: <T>(stillFrame: T) => T | undefined;
}

export function useReduceMotion(): ReduceMotionApi {
  const enabled = useRNReducedMotion();

  return useMemo<ReduceMotionApi>(
    () => ({
      enabled,
      spring: (toValue, preset = 'smooth', extra) => {
        'worklet';
        return enabled
          ? withTiming(toValue, RM_FALLBACK)
          : withSpring(toValue, { ...springs[preset], ...extra });
      },
      timing: (toValue, duration = 'base', easing = 'standard', extra) => {
        'worklet';
        const ms = enabled ? 150 : typeof duration === 'number' ? duration : durations[duration];
        return withTiming(toValue, { duration: ms, easing: easings[easing], ...extra });
      },
      freeze: (stillFrame) => (enabled ? stillFrame : undefined),
    }),
    [enabled],
  );
}
