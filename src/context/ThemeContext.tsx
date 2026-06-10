import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { buildTheme, type Theme, type ThemeName } from '@/lib/tokens';

/**
 * Runtime theme provider (foundation).
 *
 * P0.2 wires a runtime-switchable `Theme` object so light↔dark swap instantly
 * from a single source. The full priority engine (user override > system) with
 * flash-less switching + persistence lands in P0.6; this version tracks the OS
 * scheme and accepts an optional forced override for the token demo / previews.
 */

interface ThemeContextValue {
  theme: Theme;
  name: ThemeName;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  children,
  forced,
}: {
  children: ReactNode;
  /** Optional hard override, mainly for the token demo screen. */
  forced?: ThemeName;
}) {
  const scheme = useColorScheme();
  const name: ThemeName = forced ?? (scheme === 'dark' ? 'dark' : 'light');
  const value = useMemo<ThemeContextValue>(
    () => ({ theme: buildTheme(name), name }),
    [name],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** Full theme object (colors + gradients + material + scales). */
export function useTheme(): Theme {
  const ctx = useContext(ThemeContext);
  if (ctx) return ctx.theme;
  // Fallback so hooks work outside a provider (tests, isolated previews).
  return buildTheme('light');
}

export function useThemeName(): ThemeName {
  const ctx = useContext(ThemeContext);
  return ctx?.name ?? 'light';
}
