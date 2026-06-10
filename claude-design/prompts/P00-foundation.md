# Phase 0 · Foundation & Architecture

> Read `00_START_HERE.md`, `01_DESIGN_SYSTEM.md`, `02_DATA_MODEL.md`, `03_SCREEN_MAP.md`,
> `04_RN_CODE_RULES.md` before any prompt here. Each prompt is one `next`.
> Persona: **Principal React Native / Expo Engineer**.
> Stack: **React Native + Expo + TypeScript strict + NativeWind + Reanimated 3 + Gesture Handler**.
> Every component: `View/Text/Pressable`. Every animation: Reanimated 3. Every blur: `expo-blur BlurView`.
> Every gradient: `expo-linear-gradient`. Zero web APIs. Zero framer-motion. No stubs, no placeholder code.

---

### P0.1 — Project init & scalable architecture
**Goal:** Stand up a clean Expo (React Native + TypeScript strict) project ready for feature work.
**Build:**
- Expo Router app with TS strict (zero `any`), path alias `@/*` → `/src/*`.
- NativeWind (Tailwind preset) + Reanimated 3 + Gesture Handler + Zustand + MMKV +
  lucide-react-native + Skia wired and verified building on iOS & Android.
- Folder structure: `src/app` (routes), `/components` (ui atoms), `/features` (per-domain),
  `/context`, `/hooks`, `/lib` (store, db, motion, date), `/types`, `/styles`, `/assets`.
- `app.json`/`app.config.ts` with bundle ids, OLED-aware splash, adaptive icon placeholders.
**Done when:** app boots to a blank themed canvas on both platforms; lint + typecheck pass; no template garbage.

### P0.2 — Design-token implementation
**Goal:** Encode `01_DESIGN_SYSTEM.md` as real, runtime-switchable tokens.
**Build:** NativeWind theme mapping every semantic color, the gradient library, radii, spacing
(4pt), shadows (`elev-*`), z-scale, and blur constants. Tokens read from a runtime theme object
so light/dark swap instantly. Helper `useToken()` + typed token names (no string typos).
**Done when:** a demo screen renders surfaces/text/borders/gradients purely from tokens, correct in both themes.

### P0.3 — Motion system
**Goal:** One source for all spring physics so the whole app feels cohesive.
**Build:** `lib/motion.ts` exporting `springSmooth/Snappy/Bouncy/Drag` (values in §8) + reusable
animated wrappers (`Pressable` scale-tap 0.97, fade, slide-up). `useReducedMotion()` swaps springs
for short fades when the OS asks. Document usage.
**Done when:** a sample button/sheet animate with the presets; reduced-motion verified.

### P0.4 — Global state store
**Goal:** Boilerplate-free, slice-based Zustand store matching `AppState`.
**Build:** Slices `ui / schedule (blocks, templates, instances, recurrences) / library (tags,
categories, clients) / settings`. Actions: `addBlock` (with collision check hook), `updateBlock`
(patch), `deleteBlock`, `setTheme`, `applyTemplate`, `resetAll` (Danger Zone). Selector hooks use
shallow compare so timeline re-renders only on its own data.
**Done when:** store typed to `02_DATA_MODEL.md`; mutations work in a dev harness with no over-render.

### P0.5 — Offline-first persistence + sync manager
**Goal:** Instant, durable local storage; app fully usable offline.
**Build:** MMKV for settings/UI + small data; SQLite for blocks/templates at scale. A sync manager
mirrors every store mutation to disk via a debounced/idle write queue (no main-thread jank), with
rapid-edit conflict safety and quota/error handling. Hydrate store on launch.
**Done when:** data survives reload; rapid drag edits never corrupt; writes off the UI thread.

### P0.6 — Theme engine (OLED / Pearl / system)
**Goal:** Flash-less light ↔ True-OLED-dark switching, system-aware + manual override.
**Build:** `ThemeContext` + `useTheme`; detect OS scheme; priority user > system; persist to settings;
apply resolved theme to the navigation theme and root background to kill white-flash on launch.
**Done when:** toggling theme is instant with zero layout shift or flash; relaunch remembers choice.

### P0.7 — Core data model wiring
**Goal:** Make `02_DATA_MODEL.md` real and enforced.
**Build:** `types/` with every interface; runtime type guards for boundary data; factory helpers
(`createBlock`, `createTag`…) with sane defaults from settings; uuid + timestamp utilities.
**Done when:** store, db, and factories all share these types; guards reject malformed input in tests.

### P0.8 — Date / time / timezone / DST utilities
**Goal:** Correct, DST-safe time math (foundation for timeline, recurrence, alarms).
**Build:** dayjs/luxon wrapper in `lib/date.ts`: parse/format respecting `timeFormat`, block↔pixel
conversion helpers, duration math, timezone-aware "now", DST-safe add/subtract, week boundaries
honoring `firstDayOfWeek`. Pure & unit-testable.
**Done when:** helpers handle a DST crossover and 12h/24h formatting correctly.

### P0.9 — Error boundaries & premium fallback UI
**Goal:** Never show a raw red error screen.
**Build:** Root + per-route error boundaries rendering a calm, on-brand fallback (drifting orb,
"Something slipped — tap to retry"), with reset + optional report. Wrap async data loads.
**Done when:** a forced throw shows the branded fallback and recovers on retry.

### P0.10 — App shell, tab navigation & safe areas
**Goal:** The navigational skeleton from `03_SCREEN_MAP.md`.
**Build:** Glass bottom tab bar (Today/Analytics/Templates/Settings) with springy active state and
`strokeWidth={1.5}` icons; safe-area + notch handling; tab bar auto-hides on timeline scroll-down,
returns on scroll-up; placeholder themed screens per tab.
**States:** active/inactive tab, hidden/visible bar, keyboard-open.
**Done when:** all four tabs navigate, bar hides/shows smoothly, perfect in light/dark + safe areas.
