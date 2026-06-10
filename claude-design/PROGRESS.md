# Build Progress — Lucent

**Stack (locked):** Expo / React Native (see `00_START_HERE.md`). Say "change platform" to alter.
**Last updated:** 2026-06-10
**Bookmark (next up):** **P0.2** — Design-token implementation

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

## In progress
_(none)_

## Up next
- **P0.2** — Design-token implementation → `prompts/P00-foundation.md`

## Open questions / decisions for the human
- **Backend / accounts** — required before P10.2 (OAuth calendar sync), P11.8 (hand-off),
  and cloud backup in P12.4. Local-only until then?
- **Monetization** — free / freemium / paid? Affects any paywalled premium feature.
- **Confirm stack** — Expo RN is locked by default; say so if you'd rather build web first.
