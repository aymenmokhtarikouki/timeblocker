# Phase 0 · Foundation & Architecture

> Read `00_START_HERE.md`, `01_DESIGN_SYSTEM.md`, `02_DATA_MODEL.md`, `03_SCREEN_MAP.md`,
> `04_RN_CODE_RULES.md`, `05_SIGNATURE_MOTION.md` before any prompt here. Each prompt is one `next`.
> Persona: **Principal React Native / Expo Engineer with an elite motion-design eye**.
> Stack: **React Native + Expo + TypeScript strict + NativeWind + Reanimated 3 + Gesture Handler**.
> Every component: `View/Text/Pressable`. Every animation: Reanimated 3. Every blur: `expo-blur BlurView`.
> Every gradient: `expo-linear-gradient`. Zero web APIs. Zero framer-motion. No stubs, no placeholder code.
>
> 🎬 **Elite-feel mandate (every prompt):** this phase lays the *foundation the entire app's feel is
> built on*. The motion system, tokens, and theme engine here must encode `05_SIGNATURE_MOTION.md`
> exactly — all 8 spring presets, the lit-material tokens (§6b), the named transitions. Get this
> right and elite feel becomes free downstream; get it wrong and every screen inherits flat motion.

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
Also encode the **material & light tokens** (§6b): edge-specular colors (`rgba(255,255,255,0.5)`
light / `0.12` dark), inner-glow opacities, frost-density tiers (canvas ~30–40 / over-color ~50–60),
grain opacity (~0.02), tinted-shadow colors (a dark tint of accent/warm, never pure `#000`), and the
time-of-day tint ramp. These are tokens, not magic numbers in components.
**Done when:** a demo screen renders surfaces/text/borders/gradients/glass purely from tokens, correct
in both themes, and a glass card shows its top-edge specular and a lit (non-flat) active surface.

### P0.3 — Motion system (the feel foundation — build to `05_SIGNATURE_MOTION.md`)
**Goal:** One source for all motion so the whole app feels like one cohesive, living object.
**Build:** `lib/motion.ts` exporting **all 8 spring presets** — `smooth / snappy / bouncy / drag /
gentle / micro / wobble / lazy` (exact configs in `05 §1`) — plus the timed easing curves
(`easeStandard / easeEntrance / easeExit / easeEmphasized`) and the duration ladder. Then the
**reusable signature-motion primitives** every later phase composes:
- `<Pressable>`-wrapping **`Lift`** component (scale 0.97, configurable depth, brightness lift).
- **Cascade** helper (staggered `entering` with `index*40` clamp) for lists/grids.
- **Dissolve** + `Layout` reflow helper for removals.
- A **velocity-handoff** helper for drag release (`withSpring(target, { ...drag, velocity })`).
- An **ambient loop** hook (`useBreath`, `usePulse`, `useDrift`) that auto-freezes under Reduce Motion.
- `useReducedMotion()` integrated everywhere → graceful `withTiming` cross-fades, loops freeze to a
  still frame (never strip feedback). Document each with a one-line usage example.
**Done when:** a sample button Lifts, a sample list Cascades, a sample element Settles from a drag with
velocity hand-off, the pulse/breath loops run and freeze correctly under Reduce Motion — all from these
shared primitives, zero inline spring numbers.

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
**Build:** Glass bottom tab bar (Today/Analytics/Templates/Settings) — a real `BlurView` with a
top-edge specular hairline so it reads as floating glass, not a bar — `strokeWidth={1.5}` icons;
safe-area + notch handling; placeholder themed screens per tab.
**Feel:** the active tab's icon scale-pops (`springSnappy`) and its label/indicator **slides** to the
new tab (never blinks); inactive→active icon color cross-fades; a `soft` haptic on tab change. The bar
**translates away** on timeline scroll-down and returns on scroll-up (`springSmooth`, velocity-aware),
and lifts above the keyboard. Route changes use The Bloom-class transition, not a hard cut.
**States:** active/inactive tab, hidden/visible bar, keyboard-open, mid-transition.
**Done when:** all four tabs navigate with the sliding indicator + haptic, bar hides/shows smoothly with
no jank, glass + specular correct in light/dark, perfect with safe areas.
