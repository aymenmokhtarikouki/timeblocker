import { useTheme } from '@/context/ThemeContext';
import { type ThemeColors, type ThemeName } from '@/lib/tokens';
import { useThemeName as useThemeNameFromContext } from '@/context/ThemeContext';

/**
 * Convenience accessor for just the semantic color set of the active theme.
 *
 * Kept for ergonomics where a component only needs colors. It now reads from
 * the runtime `ThemeProvider` (P0.2) so it stays in sync with `useToken()` and
 * swaps instantly on theme change. Prefer `useToken()` for anything beyond colors.
 */
export function useThemeColors(): ThemeColors {
  return useTheme().colors;
}

export function useThemeName(): ThemeName {
  return useThemeNameFromContext();
}
