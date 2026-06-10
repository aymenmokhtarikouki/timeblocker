# Lucent · Claude Design — START HERE

This directory is the **single source of truth** for designing and building the
Lucent mobile app. If it's not in this directory, it's reference only.
Read this file first, every session.

The build runs on one command: **`next`**. You say `next`, Claude executes the next
prompt in the queue to a production, ultra-premium standard, then stops. Repeat until the
app is complete. Quality is never traded for speed.

---

## The files in this directory

| File | What it is |
| --- | --- |
| `00_START_HERE.md` | This file. The protocol + the master prompt queue (checklist). |
| `01_DESIGN_SYSTEM.md` | The design skill: every token, color, type, material, and component contract. **Visual law (how it looks).** |
| `02_DATA_MODEL.md` | The complete, production data model. **Type law.** |
| `03_SCREEN_MAP.md` | Navigation, routes, and every screen in the app. |
| `04_RN_CODE_RULES.md` | **React Native code law.** Every syntax rule, banned web pattern, and RN-specific implementation. **Code law.** |
| `05_SIGNATURE_MOTION.md` | The spring system, choreography, named signature transitions, living-interface motion, gesture physics, micro-interaction catalog, and haptics-as-feel. **Feel law (how it moves).** |
| `design.md` | **Portable design brief.** A standalone, self-contained design spec for external AI design tools (e.g. Google Stitch / Gemini / Firebase Studio). Not part of the `next` loop — hand it to the other tool to generate stunning mockups. |
| `prompts/PXX-*.md` | The actual build prompts, grouped by phase. Each is self-contained. |
| `PROGRESS.md` | The live bookmark — what's done and what's next. |

> **Five files are loaded as context for every prompt:**
> `01_DESIGN_SYSTEM.md`, `02_DATA_MODEL.md`, `03_SCREEN_MAP.md`, `04_RN_CODE_RULES.md`, `05_SIGNATURE_MOTION.md`.
> Never build from memory — reread them. `04_RN_CODE_RULES.md` is the final authority on **how**
> code is written; `01` is the authority on **how it looks**; `05` is the authority on **how it
> moves and feels**. A screen that satisfies `01` but not `05` (pixel-perfect but flat motion) is
> **not done**. If a prompt conflicts with the code law, `04_RN_CODE_RULES.md` wins.

---

## Locked stack (decided — change only on request)

A real mobile app with widgets, Live Activities, OS notifications, and haptics cannot be
built as a plain web page, so the target is **native via Expo**:

- **React Native + Expo (Expo Router)** — file-based navigation, native modules.
- **NativeWind** — Tailwind syntax for styling (keeps the token system identical).
- **Reanimated 3 + Gesture Handler** — physics-spring motion and gestures.
- **Zustand + MMKV** — state and instant offline persistence; **SQLite** for large datasets.
- **lucide-react-native** — icons at `strokeWidth={1.5}`.
- **@shopify/react-native-skia** — charts, gradient meshes, ambient shaders.
- **expo-notifications / expo-haptics / expo-av** — alarms, haptics, soundscapes.

The **design tokens and prompts are framework-agnostic**: they describe *what* and *how it
looks/behaves*. Only the foundation prompts (Phase 0–1) name the stack. If you ever want a
web build instead, only those change. _(Cloud sync, cross-device, and OAuth calendar sync
need a backend/account system — flagged where they appear; decide before those phases.)_

---

## How `next` works (the loop)

1. Open `PROGRESS.md`, find the first unchecked prompt ID in the master queue below.
2. Open that prompt's phase file in `prompts/`. Read the full prompt.
3. Reread the relevant parts of `01_DESIGN_SYSTEM.md`, `02_DATA_MODEL.md`, `03_SCREEN_MAP.md`,
   and `05_SIGNATURE_MOTION.md` (the feel — springs, signature transitions, micro-interactions).
4. Build it **end-to-end**: real, working, wired-in code — no stubs, no placeholder text,
   no "TODO". A new screen must be reachable and rendering real (or realistically mocked) data.
5. Verify against the **Definition of Done** (below).
6. Check the item off in `PROGRESS.md`, note key files + any follow-up, move the bookmark.
7. Report briefly: what you built, key files, anything needing a decision — then **stop**
   and wait for the next `next`. Do not auto-advance unless told `next x N`.

### Commands
- **`next`** — build the next prompt. · **`next x N`** — build N consecutive prompts, still
  reporting between each. · **`status`** — summarize `PROGRESS.md`. · **`redo <id>`** /
  **`skip <id>`** — rebuild / defer a prompt (note why). · **`jump <id>`** — set the bookmark.

---

## Definition of Done (every prompt must pass)

- ✅ **Feature-complete** per the prompt and `02_DATA_MODEL.md`.
- ✅ **Pixel-faithful** to `01_DESIGN_SYSTEM.md` — tokens only, hairline borders, soft radii,
  glass elevations, **lit materials** (§6b: edge specular / inner glow / grain where specified —
  no flat fills on hero surfaces); zero banned patterns (no harsh shadows/sharp corners/hardcoded color).
- ✅ **Elite feel** per `05_SIGNATURE_MOTION.md` — nothing teleports; every tappable has The Lift;
  gestures track 1:1 and hand velocity to a spring; multi-element mounts Cascade (stagger); key
  success/snap/error moments pair motion **+ haptic**; spring weight matches element size; ambient
  life present where specified. Pass the §12 elite-feel checklist.
- ✅ **All states** present: default · empty · loading/skeleton · error · long-content ·
  conflict (where relevant). Happy-path-only is **not** done.
- ✅ **Light + True-OLED-dark** both correct.
- ✅ **Accessible**: labels, focus/touch targets ≥44pt, reduced-motion honored (graceful
  cross-fades, not stripped feedback), ≥4.5:1 contrast.
- ✅ **Type-safe** (no `any`), **builds and runs** clean, holds 120/60fps on target, **`PROGRESS.md` updated**.
- ✅ **React Native code law** (`04_RN_CODE_RULES.md`) obeyed — zero web-only APIs, zero
  framer-motion, zero CSS backdrop-filter, zero `div/span/button`, zero `localStorage`.
  Every animation is Reanimated 3. Every blur is `BlurView`. Every gradient is `LinearGradient`.
  Every gesture is Gesture Handler. Every navigation is Expo Router.
- ✅ **The screenshot test:** a 3-second silent recording of any interaction reads as flagship,
  feature-worthy, screenshot-into-a-gallery premium. If not, it's not done.

---

## Master prompt queue (the order `next` follows)

### Phase 0 — Foundation & Architecture → `prompts/P00-foundation.md`
- P0.1 Project init & scalable architecture
- P0.2 Design-token implementation (NativeWind theme + runtime vars)
- P0.3 Motion system (Reanimated spring presets)
- P0.4 Global state store (Zustand slices)
- P0.5 Offline-first persistence + sync manager (MMKV/SQLite)
- P0.6 Theme engine (True-OLED dark / Pearl light / system, no FOUC)
- P0.7 Core data model wiring (from `02_DATA_MODEL.md`)
- P0.8 Date / time / timezone / DST utilities
- P0.9 Error boundaries & premium fallback UI
- P0.10 App shell, tab navigation & safe areas

### Phase 1 — Design System & Component Library → `prompts/P01-design-system.md`
- P1.1 Typography engine (variable font, scale, tabular nums)
- P1.2 Color token layer (OLED/Pearl, semantic only)
- P1.3 "Vibrant Orb" gradient library + `TagOrb`
- P1.4 Button / pill / FAB
- P1.5 Glassmorphic bottom sheet
- P1.6 Bento card
- P1.7 Inputs (text, time-dial, slider, segmented, toggle)
- P1.8 Chips / tags / badges
- P1.9 Icon system + base icon picker
- P1.10 Toast / banner + shared haptic patterns
- P1.11 State primitives (empty / loading / skeleton / error)

### Phase 2 — Daily Timeline Canvas → `prompts/P02-timeline.md`
- P2.1 Timeline visual design spec
- P2.2 Base 24h timeline grid (hairlines)
- P2.3 Current-time indicator + live auto-scroll
- P2.4 Time-block component (default/active/ghost/completed/conflict)
- P2.5 Render blocks from store (layout & overlap math)
- P2.6 Infinite bi-directional date paging
- P2.7 Pinch-to-zoom timeline controller
- P2.8 Compact agenda view
- P2.9 Sticky blurred date-header strip
- P2.10 Animated "Zen" empty state
- P2.11 Inline block expand / collapse
- P2.12 Swipe to complete / skip

### Phase 3 — Block Creation & Editing → `prompts/P03-block-editor.md`
- P3.1 New-block quick-creation sheet
- P3.2 Category-orb selector
- P3.3 Smart duration calculation
- P3.4 Tag picker (primary / secondary / client, multi-tag)
- P3.5 Notes & sub-checklist field
- P3.6 Quick-save + fly-to-timeline animation
- P3.7 Collision detection & resolution (overlap / auto-shift / trim)
- P3.8 Edit & delete existing block
- P3.9 Per-block notification & pre-alarm settings

### Phase 4 — Physics Gesture Engine → `prompts/P04-gestures.md`
- P4.1 Physics drag-to-move
- P4.2 Dynamic resize handles
- P4.3 Magnetic snap-grid logic
- P4.4 Multi-select & batch drag
- P4.5 Ghost previews + conflict feedback
- P4.6 Haptic / micro-interaction feedback

### Phase 5 — Tags, Categories & Clients → `prompts/P05-tags-clients.md`
- P5.1 Tag manager screen (CRUD)
- P5.2 Color & gradient picker (palettes + custom HEX/P3)
- P5.3 Icon library picker (searchable)
- P5.4 Categories (nesting tags)
- P5.5 Client tags + billable tracking
- P5.6 Tag search & filter

### Phase 6 — Templates & Routines → `prompts/P06-templates.md`
- P6.1 Template library management
- P6.2 Routine construction canvas (fixed & relative timing)
- P6.3 Save a day as a template
- P6.4 Apply template (one-tap / drag / ghost preview)
- P6.5 Master linking + global-update prompt + local override
- P6.6 Routine versioning & snapshots
- P6.7 Template analytics comparison

### Phase 7 — Recurrence & Cycles → `prompts/P07-recurrence.md`
- P7.1 Recurrence rule engine + type
- P7.2 Day-of-week repetition UI
- P7.3 Custom cycle UI + preview mini-calendar
- P7.4 End conditions (never / until / count)
- P7.5 Pause & resume / vacation mode
- P7.6 Recurrence DST & timezone correctness
- P7.7 Edit this instance vs whole series

### Phase 8 — Notifications & Alarms → `prompts/P08-notifications.md`
- P8.1 Permission priming + scheduling service
- P8.2 Start / end alerts (global + per-block)
- P8.3 Pre-alarms (stacked + wrap-up prompts)
- P8.4 Rich media alarms, sound picker, fade-in volume
- P8.5 Haptic patterns per tag / block
- P8.6 Persistent ongoing notification + progress
- P8.7 Notification settings screen

### Phase 9 — Analytics & Insights → `prompts/P09-analytics.md`
- P9.1 Analytics bento dashboard
- P9.2 Data-viz widgets (animated pie / bar)
- P9.3 Timeframe toggle (daily → yearly)
- P9.4 Category breakdown drill-down
- P9.5 Adherence score (completed vs missed)
- P9.6 Streak & habit tracking
- P9.7 Time-spent heatmap
- P9.8 Monthly trends comparison
- P9.9 Insight feed
- P9.10 Client filter + PDF/CSV export + custom data points

### Phase 10 — External Calendar Sync → `prompts/P10-calendar-sync.md`
- P10.1 Connection hub UI
- P10.2 OAuth2 auth flow _(needs backend — flag)_
- P10.3 Event-fetching service
- P10.4 External read-only block wrapper
- P10.5 Conflict detection + isolation toggle
- P10.6 Bi-directional reconciliation
- P10.7 Convert external event → time block
- P10.8 Sync-status global indicator

### Phase 11 — Widgets, Live Activities & System → `prompts/P11-widgets-system.md`
- P11.1 "Now & Next" home-screen widget
- P11.2 Interactive timeline widget
- P11.3 Live Activity / Dynamic Island (iOS) + media notification (Android)
- P11.4 Lock-screen complications
- P11.5 Widget quick actions (complete / skip / pause)
- P11.6 Focus-mode integration
- P11.7 Universal share extension
- P11.8 Cross-device hand-off _(needs backend — flag)_

### Phase 12 — Settings, Data, Backup & Security → `prompts/P12-settings-data-security.md`
- P12.1 Settings dashboard (bento / nested)
- P12.2 Appearance settings + live preview
- P12.3 Time format / first-day / default behaviors
- P12.4 Backup (cloud) + manual JSON/CSV export
- P12.5 End-to-end encryption + security badge
- P12.6 Danger zone (slide-to-confirm destruction)
- P12.7 Privacy-first telemetry (opt-in)
- P12.8 Audit / activity log
- P12.9 Secure-offline-mode indicator

### Phase 13 — Onboarding & First-Run → `prompts/P13-onboarding.md`
- P13.1 Onboarding flow
- P13.2 Permission-priming sequence
- P13.3 Sample data & starter templates
- P13.4 Guided first-block creation

### Phase 14 — Polish: A11y · Performance · Motion · Zen → `prompts/P14-polish.md`
- P14.1 Semantic accessibility roles & labels
- P14.2 Keyboard / switch-control navigation
- P14.3 High-contrast + colorblind patterns
- P14.4 Dynamic font scaling
- P14.5 Screen-reader live regions
- P14.6 Reduced-motion mode
- P14.7 Timeline virtualization
- P14.8 Memoization strategy
- P14.9 Heavy calc on background thread
- P14.10 Lazy loading / code splitting
- P14.11 Runtime performance monitoring
- P14.12 Zen ambient shader engine
- P14.13 Haptic engine refinement
- P14.14 Micro-soundscape system
- P14.15 Glassmorphism & depth calibration
- P14.16 Work-mode / Flow-mode transitions

### Phase 15 — QA & Release → `prompts/P15-qa-release.md`
- P15.1 Unit tests (logic)
- P15.2 Component tests
- P15.3 End-to-end flow tests
- P15.4 Mock service layer
- P15.5 CI pipeline
- P15.6 Visual regression
- P15.7 Release prep & store assets

---

## Guardrails (apply to every prompt, always)

- `01_DESIGN_SYSTEM.md` is **visual law**: monochrome canvas, color reserved for tags/active
  blocks, lit materials (edge specular/inner glow/grain — never flat hero fills), `strokeWidth={1.5}`
  icons, glass elevations, pill tappables.
- `05_SIGNATURE_MOTION.md` is **feel law**: nothing teleports; The Lift on every tappable; 1:1
  gestures with velocity hand-off; Cascade on mounts; motion **+ haptic** at key moments; ambient
  life where specified; big = soft/slow, small = tight/fast. Flat motion fails the prompt.
- `04_RN_CODE_RULES.md` is **code law**: every component is React Native. No exceptions.
  If you catch yourself writing `<div>`, `framer-motion`, `backdrop-filter CSS`, or
  `localStorage` — stop and use the RN equivalent from `04_RN_CODE_RULES.md`.
- **Animations = Reanimated 3.** Always. Every spring, every fade, every layout animation.
- **Blur = `<BlurView>`.** Always. From `expo-blur`.
- **Gradients = `<LinearGradient>`.** Always. From `expo-linear-gradient`.
- **Gestures = Gesture Handler.** Always. Never `PanResponder` or web drag events.
- **Navigation = Expo Router.** Always. Never `react-router` or `useNavigate` from web.
- **Mobile-first & thumb-first.** Real touch targets ≥44pt. Real gestures.
- **Semantic tokens only.** Missing a token? Add it and note it.
- **A11y, performance, tests are continuous** — bake into each slice.
- **Reuse before creating.** Extend existing components/hooks/types.
- When specs conflict or are silent → make the premium RN-native choice, build it, flag it.
