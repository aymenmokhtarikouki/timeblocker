import { useColorScheme } from 'react-native';
import { palette, type ThemeColors, type ThemeName } from '@/lib/tokens';

/**
 * Resolves the active theme color set from the OS scheme.
 *
 * This is the foundation hook. The full priority-based theme engine
 * (user override > system) with flash-less switching lands in P0.6; here it
 * tracks the OS scheme so screens render correct colors in light + OLED dark.
 */
export function useThemeColors(): ThemeColors {
  const scheme = useColorScheme();
  const name: ThemeName = scheme === 'dark' ? 'dark' : 'light';
  return palette[name];
}

export function useThemeName(): ThemeName {
  const scheme = useColorScheme();
  return scheme === 'dark' ? 'dark' : 'light';
}
