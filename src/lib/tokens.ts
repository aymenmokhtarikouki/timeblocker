/**
 * Lucent — design tokens (the Visual Law, encoded).
 *
 * Typed source of truth for `01_DESIGN_SYSTEM.md`. Everything the UI needs to
 * look "expensive" lives here as tokens, never as magic numbers in components:
 *   · semantic colors (Pearl light / True-OLED dark)
 *   · the Vibrant Orb gradient library (§2)
 *   · spacing (§4), radii (§5), elevation/tinted shadows (§6), z-scale (§7)
 *   · blur / frost-density tiers (§6 + §6b)
 *   · material & light tokens (§6b): edge specular, inner glow, grain, vignette
 *   · the time-of-day tint ramp
 *   · typography scale (§3)
 *
 * Consumed via `useTheme()` / `useToken()` so light↔dark swap instantly at runtime.
 */

export type ThemeName = 'light' | 'dark';

/* ────────────────────────────────────────────────────────────────────────────
 * 1 · Semantic colors (§1)
 * ──────────────────────────────────────────────────────────────────────────*/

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

/* ────────────────────────────────────────────────────────────────────────────
 * 2 · Vibrant Orb gradient library (§2) — tags / active blocks only
 *     135° two-stop linears. Apply via expo-linear-gradient, never CSS.
 * ──────────────────────────────────────────────────────────────────────────*/

export type GradientName =
  | 'deepWork'
  | 'health'
  | 'urgent'
  | 'social'
  | 'rest'
  | 'creative'
  | 'finance';

export type GradientStops = readonly [string, string];

const gradientsBase: Record<GradientName, GradientStops> = {
  deepWork: ['#4F46E5', '#9333EA'],
  health: ['#10B981', '#0D9488'],
  urgent: ['#F97316', '#E11D48'],
  social: ['#3B82F6', '#06B6D4'],
  rest: ['#475569', '#1E293B'],
  creative: ['#EC4899', '#8B5CF6'],
  finance: ['#FACC15', '#F59E0B'],
};

/** `rest` lightens in dark mode so it stays legible on OLED black. */
export const gradients: Record<ThemeName, Record<GradientName, GradientStops>> = {
  light: gradientsBase,
  dark: { ...gradientsBase, rest: ['#94A3B8', '#475569'] },
};

/** Canonical 135° vector for every gradient (top-left → bottom-right). */
export const gradientDirection = {
  start: { x: 0, y: 0 },
  end: { x: 1, y: 1 },
} as const;

/* ────────────────────────────────────────────────────────────────────────────
 * 3 · Typography (§3) — variable geometric sans, em tracking pre-resolved to px
 * ──────────────────────────────────────────────────────────────────────────*/

export interface TypeStyle {
  fontSize: number;
  fontWeight:
    | '300'
    | '400'
    | '500'
    | '600'
    | '700';
  letterSpacing: number;
  lineHeight: number;
  textTransform?: 'uppercase';
  tabular?: boolean;
}

export const typography = {
  display: { fontSize: 56, fontWeight: '300', letterSpacing: -1.68, lineHeight: 64, tabular: true },
  h1: { fontSize: 28, fontWeight: '700', letterSpacing: -0.56, lineHeight: 34 },
  h2: { fontSize: 20, fontWeight: '600', letterSpacing: -0.2, lineHeight: 26 },
  body: { fontSize: 16, fontWeight: '600', letterSpacing: 0, lineHeight: 22 },
  bodyReg: { fontSize: 15, fontWeight: '400', letterSpacing: 0, lineHeight: 22 },
  label: { fontSize: 12, fontWeight: '600', letterSpacing: 0.72, lineHeight: 14, textTransform: 'uppercase' },
  monoTime: { fontSize: 13, fontWeight: '500', letterSpacing: 0, lineHeight: 16, tabular: true },
} as const satisfies Record<string, TypeStyle>;

export type TypeVariant = keyof typeof typography;

/* ────────────────────────────────────────────────────────────────────────────
 * 4 · Spacing scale (4pt base, §4)
 * ──────────────────────────────────────────────────────────────────────────*/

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

/** Layout constants derived from §4. */
export const layout = {
  screenGutter: 20,
  bentoGutter: 12,
  sheetPadding: 24,
  minTouchTarget: 44,
} as const;

/* ────────────────────────────────────────────────────────────────────────────
 * 5 · Radii (§5) — sharp 90° corners are forbidden
 * ──────────────────────────────────────────────────────────────────────────*/

export const radius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  '2xl': 28,
  '3xl': 32,
  full: 9999,
} as const;

export type RadiusName = keyof typeof radius;

/* ────────────────────────────────────────────────────────────────────────────
 * 6 · Elevation & tinted shadows (§6 + §6b)
 *     Shadows are never pure #000 — they carry a low-opacity ambient tint
 *     (cool by day, warm by evening; see timeOfDayTint). iOS reads shadow*,
 *     Android falls back to `elevation`.
 * ──────────────────────────────────────────────────────────────────────────*/

export interface Elevation {
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export const elevation = {
  none: { shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0, shadowRadius: 0, elevation: 0 },
  sm: { shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.03, shadowRadius: 20, elevation: 3 },
  md: { shadowOffset: { width: 0, height: 16 }, shadowOpacity: 0.05, shadowRadius: 32, elevation: 8 },
  xl: { shadowOffset: { width: 0, height: 24 }, shadowOpacity: 0.08, shadowRadius: 48, elevation: 16 },
} as const satisfies Record<string, Elevation>;

export type ElevationName = keyof typeof elevation;

/* ────────────────────────────────────────────────────────────────────────────
 * 7 · Z-index hierarchy (§7)
 * ──────────────────────────────────────────────────────────────────────────*/

export const zIndex = {
  canvas: 0,
  grid: 10,
  header: 20,
  fab: 30,
  sheet: 50,
  toast: 60,
} as const;

export type ZName = keyof typeof zIndex;

/* ────────────────────────────────────────────────────────────────────────────
 * 8 · Blur / frost-density tiers (§6 + §6b)
 *     Glass over bare canvas blurs lighter; glass over colorful blocks blurs
 *     denser so color bleeds softly but text stays crisp.
 * ──────────────────────────────────────────────────────────────────────────*/

export const blur = {
  /** Over the bare canvas (headers, tab bar over empty space). */
  overCanvas: 36,
  /** Over colorful blocks/gradients (sheets above the schedule, FAB over color). */
  overColor: 56,
  /** Heavy modal scrims. */
  scrim: 64,
} as const;

export type BlurTier = keyof typeof blur;

export const blurTint: Record<ThemeName, 'systemMaterial' | 'systemMaterialDark'> = {
  light: 'systemMaterial',
  dark: 'systemMaterialDark',
};

/* ────────────────────────────────────────────────────────────────────────────
 * 6b · Material & light tokens — the details that read as "expensive"
 *      Felt before noticed. None may be skipped on hero surfaces.
 * ──────────────────────────────────────────────────────────────────────────*/

export interface MaterialTokens {
  /** 1px inner highlight along a glass surface's top edge, fading down. */
  edgeSpecular: { color: string; fadeTo: string };
  /** Soft inward luminance on active/live elements (brightest at center). */
  innerGlow: { color: string; opacityResting: number; opacityActive: number };
  /** Ultra-faint dither over large dark surfaces to kill OLED banding. */
  grainOpacity: number;
  /** Imperceptible corner darkening/cooling that pulls focus to center. */
  vignette: { color: string; opacity: number };
  /** Tinted shadow color (a dark tint of accent/warm, never pure #000). */
  shadowColor: string;
}

export const material: Record<ThemeName, MaterialTokens> = {
  light: {
    edgeSpecular: { color: 'rgba(255,255,255,0.5)', fadeTo: 'rgba(255,255,255,0)' },
    innerGlow: { color: 'rgba(79,70,229,1)', opacityResting: 0.06, opacityActive: 0.22 },
    grainOpacity: 0.015,
    vignette: { color: 'rgba(40,50,80,1)', opacity: 0.04 },
    // cool, very dark indigo tint rather than pure black
    shadowColor: '#1B1A2E',
  },
  dark: {
    edgeSpecular: { color: 'rgba(255,255,255,0.12)', fadeTo: 'rgba(255,255,255,0)' },
    innerGlow: { color: 'rgba(99,102,241,1)', opacityResting: 0.08, opacityActive: 0.28 },
    grainOpacity: 0.025,
    vignette: { color: 'rgba(0,0,0,1)', opacity: 0.35 },
    shadowColor: '#000000',
  },
};

/* ────────────────────────────────────────────────────────────────────────────
 * 9 · Time-of-day tint ramp (§6b)
 *     A faint ambient hue that warms toward evening — drives tinted shadows
 *     and ambient glow temperature. Resolve with `tintForHour(hour)`.
 * ──────────────────────────────────────────────────────────────────────────*/

export interface TimeTint {
  /** Hex hue used to tint shadows / ambient glow at this part of day. */
  hue: string;
  /** Friendly label for debugging / analytics. */
  label: string;
}

export const timeOfDayTint = {
  dawn: { hue: '#8FA8D8', label: 'dawn' }, // 5–8  cool blue
  morning: { hue: '#A9C2E8', label: 'morning' }, // 8–12 bright cool
  afternoon: { hue: '#CFE0F0', label: 'afternoon' }, // 12–17 neutral-cool
  evening: { hue: '#E8B488', label: 'evening' }, // 17–21 warm amber
  night: { hue: '#3A3A5C', label: 'night' }, // 21–5  deep cool
} as const satisfies Record<string, TimeTint>;

export type TimeTintName = keyof typeof timeOfDayTint;

export function tintForHour(hour: number): TimeTint {
  if (hour >= 5 && hour < 8) return timeOfDayTint.dawn;
  if (hour >= 8 && hour < 12) return timeOfDayTint.morning;
  if (hour >= 12 && hour < 17) return timeOfDayTint.afternoon;
  if (hour >= 17 && hour < 21) return timeOfDayTint.evening;
  return timeOfDayTint.night;
}

/* ────────────────────────────────────────────────────────────────────────────
 * Theme assembly — one runtime-switchable object
 * ──────────────────────────────────────────────────────────────────────────*/

export interface Theme {
  name: ThemeName;
  colors: ThemeColors;
  gradients: Record<GradientName, GradientStops>;
  gradientDirection: typeof gradientDirection;
  material: MaterialTokens;
  blurTint: 'systemMaterial' | 'systemMaterialDark';
  /** Shared, theme-agnostic scales (kept on the theme for one-import ergonomics). */
  typography: typeof typography;
  space: typeof space;
  layout: typeof layout;
  radius: typeof radius;
  elevation: typeof elevation;
  zIndex: typeof zIndex;
  blur: typeof blur;
}

export function buildTheme(name: ThemeName): Theme {
  return {
    name,
    colors: palette[name],
    gradients: gradients[name],
    gradientDirection,
    material: material[name],
    blurTint: blurTint[name],
    typography,
    space,
    layout,
    radius,
    elevation,
    zIndex,
    blur,
  };
}

export const themes: Record<ThemeName, Theme> = {
  light: buildTheme('light'),
  dark: buildTheme('dark'),
};

/**
 * Compose an elevation token with the theme's tinted shadow color into a
 * ready-to-spread RN style. Use everywhere instead of inline shadow numbers.
 */
export function elevationStyle(theme: Theme, name: ElevationName) {
  return { ...elevation[name], shadowColor: theme.material.shadowColor };
}
