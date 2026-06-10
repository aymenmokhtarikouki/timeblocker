# Build Progress — Lucent

**Stack (locked):** Expo / React Native (see `00_START_HERE.md`). Say "change platform" to alter.
**Last updated:** 2026-06-10
**Bookmark (next up):** **P0.3** — Motion system (build to `05_SIGNATURE_MOTION.md`)

How this works: on `next`, build the bookmarked prompt, then move the `[ ]` to `[x]`, jot
key files + follow-ups, and advance the bookmark. Walk the master queue in `00_START_HERE.md`.

## Done
- **P0.1** — Project init & scalable architecture ✅
  - Expo Router + TS strict (`@/*`→`src/*`), NativeWind + Reanimated 3 + Gesture Handler
    + Zustand + MMKV + lucide-react-native + Skia all wired. Typecheck, lint, expo config pass.
  - Key files: `package.json`, `app.config.ts` (OLED splash/adaptive icon), `tsconfig.json`,
    `babel.config.js` (alias + reanimated plugin last), `metro.config.js` (NativeWind),
    `tailwind.config.js`, `src/styles/global.css` (runtime token vars), `src/lib/tokens.ts`,
    `src/hooks/useThemeColors.ts`, `src/app/_layout.tsx` (GH root, safe-area, no-flash splash),
    `src/app/index.tsx` (blank themed canvas), `src/assets/*` (icon/splash/adaptive).
  - Folder structure: `src/{app,components,features,context,hooks,lib,types,styles,assets}`.
  - Follow-up: full material/light token layer + `useToken()` typed names land in P0.2.
- **P0.2** — Design-token implementation ✅
  - Full Visual Law encoded in `src/lib/tokens.ts`: semantic colors, the 7 Vibrant Orb
    gradients (135° dir, `rest` lightens in dark), typography (em tracking pre-resolved to px),
    4pt spacing + layout constants, radii, `elev-*` with tinted (non-#000) shadows, z-scale,
    blur frost tiers (overCanvas 36 / overColor 56 / scrim 64), §6b material tokens
    (edge specular, inner glow opacities, grain, vignette), and the time-of-day tint ramp.
  - Runtime-switchable `Theme` via `buildTheme()`; `ThemeProvider` (`src/context/ThemeContext.tsx`)
    swaps light↔dark instantly + supports a forced override for previews. `useThemeColors` now
    delegates to it.
  - Typed `useToken()` (`src/hooks/useToken.ts`) — `color/gradient/radius/space/elevation/type/z/blur`,
    no string typos. Material primitives: `GlassSurface` (frost+specular+hairline, tier-aware),
    `EdgeSpecular`/`EdgeHairline`, `InnerGlow` (lit non-flat active surface).
  - Demo screen (`src/app/index.tsx`) renders typography/colors/gradients/elevation/glass/lit
    surfaces purely from tokens with a live light/dark toggle. Typecheck + lint clean.
  - Follow-up: animated glow "breath", Skia radial/grain/vignette layers → P0.3 + P14.12.

## In progress
_(none)_

## Up next
- **P0.3** — Motion system (the feel foundation) → `prompts/P00-foundation.md`

## Open questions / decisions for the human
- **Backend / accounts** — required before P10.2 (OAuth calendar sync), P11.8 (hand-off),
  and cloud backup in P12.4. Local-only until then?
- **Monetization** — free / freemium / paid? Affects any paywalled premium feature.
- **Confirm stack** — Expo RN is locked by default; say so if you'd rather build web first.
