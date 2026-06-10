# Phase 14 · Polish — Accessibility · Performance · Motion · Zen

> Read `04_RN_CODE_RULES.md` first.
> Persona: rotating — **Principal React Native Accessibility / Performance / Creative Engineer**.
> A11y: `accessibilityLabel`, `accessibilityRole`, `accessibilityState` on all RN components.
> Performance: `FlashList`, `React.memo`, Reanimated worklets, `InteractionManager`.
> Motion: Reanimated `useReducedMotion()` hook — no framer-motion reduced-motion.
> Shaders: `@shopify/react-native-skia` Canvas. No web APIs anywhere in this phase.

---

### P14.1 — Semantic accessibility roles & labels
**Goal:** Everything is understandable to assistive tech.
**Build:** Audit all components (timeline blocks, bento cards, sheets, gestures) for correct roles, states,
and descriptive labels announcing changes ("Block moved to 3 PM", "Task completed").
**Done when:** a screen reader narrates every interactive element meaningfully.

### P14.2 — Keyboard / switch-control navigation
**Goal:** Operable without touch.
**Build:** Full focus order, visible on-brand focus rings, and key/switch equivalents for select, move
(arrow-shift blocks), and sheet actions.
**Done when:** the timeline + dashboards are fully operable via keyboard/switch control.

### P14.3 — High-contrast + colorblind patterns
**Goal:** Inclusive color.
**Build:** A high-contrast theme variant keeping the glass aesthetic at ≥4.5:1; add shape/pattern as a
secondary identifier on tag orbs so categories aren't color-only. Driven by `settings.highContrast`.
**Done when:** high-contrast mode passes contrast checks and categories are distinguishable without color.

### P14.4 — Dynamic font scaling
**Goal:** Respect OS text size.
**Build:** Verify all type uses scalable units and layouts (bento, timeline) reflow without overlap/clipping
at the largest accessibility text sizes.
**Done when:** max font scale never breaks a screen.

### P14.5 — Screen-reader live regions
**Goal:** Announce async changes.
**Build:** Live regions for non-visual events (block saved, sync status, conflict warning) that inform
without hijacking focus.
**Done when:** key async outcomes are announced politely.

### P14.6 — Reduced-motion mode
**Goal:** Comfort over flourish.
**Build:** Global `prefers-reduced-motion` + `settings.reduceMotion`: replace high-velocity springs (fly-in,
snap-away, drifting orbs, shaders) with short fades; keep functionality identical.
**Done when:** with reduced motion on, the app is calm and fully functional.

### P14.7 — Timeline virtualization
**Goal:** Scale to many blocks.
**Build:** Windowing so only the visible timeline slice renders; recycle nodes; keep scroll/drag at 120Hz
with hundreds of blocks.
**Done when:** performance stays smooth with 500+ blocks.

### P14.8 — Memoization strategy
**Goal:** Eliminate wasted renders.
**Build:** `memo`/`useMemo`/selector tuning across blocks, grid cells, bento widgets so unrelated state
changes (e.g. theme) don't re-render the timeline.
**Done when:** profiling shows minimal re-renders on common interactions.

### P14.9 — Heavy calc on background thread
**Goal:** Keep the UI thread free.
**Build:** Move recurrence expansion, analytics aggregation, and large sorts to a worker/worklet/`InteractionManager`
so dragging/scrolling never stutters.
**Done when:** computing month-long recurrences/analytics doesn't drop frames.

### P14.10 — Lazy loading / code splitting
**Goal:** Fast startup.
**Build:** Lazy-load heavy routes (Analytics, Settings, Template canvas) and defer non-critical assets to
reduce time-to-interactive.
**Done when:** cold start is fast; heavy screens load on demand without jank.

### P14.11 — Runtime performance monitoring
**Goal:** Catch regressions.
**Build:** Lightweight perf tracking (frame drops, interaction latency, startup) in dev, with thresholds
that warn on regressions.
**Done when:** a perf regression surfaces during development.

### P14.12 — Zen ambient shader engine
**Goal:** The living-canvas backdrop.
**Build:** A Skia/WebGL ambient gradient-flow behind glass layers that responds to time-of-day (warmer in
the evening) and activity (more vibrant in focus). Extremely subtle; off under reduced-motion/low-power.
**Done when:** the backdrop subtly breathes without distracting or hurting performance.

### P14.13 — Haptic engine refinement
**Goal:** A cohesive tactile language.
**Build:** Finalize the haptic library (snap click, invalid thud, complete pulse) with consistent intensity;
ensure all gestures/alerts use it via `useHaptics`; respect settings.
**Done when:** haptics feel intentional and consistent across the app.

### P14.14 — Micro-soundscape system
**Goal:** Optional aesthetic audio.
**Build:** Subtle UI sounds (soft chimes/resonance) for key actions via expo-av; fully toggleable; respects
silent mode and `settings.soundsEnabled`.
**Done when:** sounds enhance without intruding and obey settings/OS.

### P14.15 — Glassmorphism & depth calibration
**Goal:** Consistent premium glass.
**Build:** Global calibration of blur intensity, surface opacity, border-light, and shadow per theme/hardware
so the floating-layer effect is consistent everywhere.
**Done when:** glass looks uniformly premium across screens and devices.

### P14.16 — Work-mode / Flow-mode transitions
**Goal:** Mood-shifting states.
**Build:** Toggle `ui.appMode` between Work (high-contrast, precise) and Flow (soft, blurred, fluid) with a
seamless morphing transition that helps the user shift mindset.
**Done when:** switching modes is a delightful, coherent transformation that persists.
