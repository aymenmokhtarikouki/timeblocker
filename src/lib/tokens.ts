/**
 * Lucent — design tokens (foundation).
 *
 * This is the typed source of truth for raw color values. P0.2 expands this with
 * the full material/light token layer (edge specular, inner glow, frost tiers,
 * grain, vignette, tinted shadows). For now it provides the semantic color sets
 * consumed by `useThemeColors()` and the runtime theme object.
 */

export type ThemeName = 'light' | 'dark';

export interface ThemeColors {
  canvas: string;
  surface: string;
  elevated: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  borderSubtle: string;
  accent: string;
  success: string;
  warning: string;
  critical: string;
  glass: string;
}

export const palette: Record<ThemeName, ThemeColors> = {
  light: {
    canvas: '#FBFBFD',
    surface: '#FFFFFF',
    elevated: '#F3F3F6',
    textPrimary: '#111113',
    textSecondary: '#86868B',
    textTertiary: '#B0B0B6',
    borderSubtle: 'rgba(0,0,0,0.06)',
    accent: '#4F46E5',
    success: '#34C759',
    warning: '#FF9F0A',
    critical: '#FF453A',
    glass: 'rgba(255,255,255,0.60)',
  },
  dark: {
    canvas: '#000000',
    surface: '#0E0E11',
    elevated: '#1A1A1E',
    textPrimary: '#FFFFFF',
    textSecondary: '#9898A0',
    textTertiary: '#6A6A72',
    borderSubtle: 'rgba(255,255,255,0.08)',
    accent: '#6366F1',
    success: '#30D158',
    warning: '#FF9F0A',
    critical: '#FF453A',
    glass: 'rgba(20,20,24,0.55)',
  },
};

/** Spacing scale (4pt base) per design system §4. */
export const space = {
  0: 0,
  2: 2,
  4: 4,
  8: 8,
  12: 12,
  16: 16,
  20: 20,
  24: 24,
  32: 32,
  40: 40,
  48: 48,
  64: 64,
} as const;

/** Corner radii per design system §5. Sharp 90° corners are forbidden. */
export const radius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  '2xl': 28,
  '3xl': 32,
  full: 9999,
} as const;
