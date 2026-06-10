import { useTheme } from '@/context/ThemeContext';
import {
  type ElevationName,
  type GradientName,
  type GradientStops,
  type RadiusName,
  type ThemeColors,
  type TypeStyle,
  type TypeVariant,
  type ZName,
  type BlurTier,
  elevationStyle,
} from '@/lib/tokens';

/**
 * Typed token accessors — no string typos, fully autocompleted.
 *
 * `useToken()` returns small, focused getters bound to the active theme so
 * components never reach for raw hex or magic numbers. Re-skinning the app is
 * editing `tokens.ts` only; nothing in component code changes.
 *
 * @example
 *   const t = useToken();
 *   t.color('accent')            // active accent hex
 *   t.gradient('deepWork')       // ['#4F46E5', '#9333EA']
 *   t.radius('3xl')              // 32
 *   t.elevation('sm')           // tinted shadow style object
 *   t.type('h1')                 // { fontSize: 28, fontWeight: '700', ... }
 *   t.z('header')                // 20
 *   t.blur('overColor')          // 56
 */
export function useToken() {
  const theme = useTheme();

  return {
    theme,
    color: (name: keyof ThemeColors): string => theme.colors[name],
    gradient: (name: GradientName): GradientStops => theme.gradients[name],
    radius: (name: RadiusName): number => theme.radius[name],
    space: (step: keyof typeof theme.space): number => theme.space[step],
    elevation: (name: ElevationName) => elevationStyle(theme, name),
    type: (variant: TypeVariant): TypeStyle => theme.typography[variant],
    z: (name: ZName): number => theme.zIndex[name],
    blur: (tier: BlurTier): number => theme.blur[tier],
    material: theme.material,
    gradientDirection: theme.gradientDirection,
  };
}
