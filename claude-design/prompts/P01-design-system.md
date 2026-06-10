# Phase 1 · Design System & Component Library

> Read `04_RN_CODE_RULES.md` before writing a single line.
> Persona: **Senior React Native UI/UX Engineer**.
> All components: `View`, `Text`, `Pressable`, `Animated.View` — no web primitives.
> Animations: **Reanimated 3 only** (`withSpring`, `useAnimatedStyle`). Blur: `BlurView`.
> Gradients: `LinearGradient`. Icons: `lucide-react-native`. Storage: MMKV. Nav: Expo Router.
> Token-driven, spring-animated, both themes, all states, accessible, exported and documented.
> Anything hardcoded here poisons the whole app.

---

### P1.1 — Typography engine
**Goal:** A dynamic, variable-font typography layer that enforces the scale in §3.
**Build:** Load Inter/Geist variable font; a `<Text variant="display|h1|h2|body|body-reg|label|mono-time">`
component that locks size/weight/tracking/line-height/case so devs can't drift. `tabular-nums` on
times. Respects OS font scaling (`rem`/`Dynamic Type`). Antialiased.
**Done when:** every variant matches §3; ticking time strings don't jitter; scaling up doesn't break layout.

### P1.2 — Color token layer (finalize)
**Goal:** Guarantee no component ever uses a raw color.
**Build:** Semantic color hooks/classes for all tokens incl. `success/warning/critical/glass-*`; a
lint rule or guard that flags raw hex in `/components` & `/features`. Document the alias names.
**Done when:** a sample screen uses only aliases and re-skins correctly by editing tokens alone.

### P1.3 — "Vibrant Orb" gradient library + `TagOrb`
**Goal:** The premium color system for tags/blocks.
**Build:** All gradient tokens from §2 (+ custom HEX/P3 support with sRGB fallback). `TagOrb` renders
in modes: `dot | stripe(4px) | wash(10%) | glow`. Accepts a `ColorValue` from the data model.
**Done when:** orbs render crisp on OLED; wash/stripe/glow all derive from one source.

### P1.4 — Button / pill / FAB
**Goal:** The canonical tappables.
**Build:** `rounded-full` Button with variants primary(accent) / ghost / glass / destructive, sizes
sm/md/lg, leading icon slot; springSnappy `whileTap` 0.97; loading + disabled states. A circular
glass FAB for Today.
**States:** default/pressed/loading/disabled. **Done when:** all variants/sizes correct both themes, ≥44pt targets.

### P1.5 — Glassmorphic bottom sheet
**Goal:** The base for every sheet in `03_SCREEN_MAP.md`.
**Build:** `Sheet` with `elevated` + `backdrop-blur`, top `3xl`, grab handle, spring slide-up, blurred
fading backdrop, drag-to-dismiss, keyboard-avoidance, safe-area aware, snap points (half/full).
**Done when:** opens/closes with spring, dismiss-by-drag works, backdrop blurs the live timeline behind.

### P1.6 — Bento card
**Goal:** The analytics/settings container.
**Build:** `BentoCard` `surface`+`rounded-3xl`+`elev-sm`, generous padding, size variants S/M/L/wide,
optional header slot; subtle press-lift (`elev-md`). Composable into a masonry grid helper.
**Done when:** a sample bento grid looks balanced, floating, and cohesive in both themes.

### P1.7 — Inputs (text, time-dial, slider, segmented, toggle)
**Goal:** The premium input kit (typing is a last resort).
**Build:** Oversized title `TextInput`; an analog-feeling **time-dial / wheel** for start/end; a
fluid `Slider`; `SegmentedControl`; `Toggle` (tactile, springy). All token-styled with springy
focus/selection and gentle invalid "wobble" instead of harsh red.
**States:** focus/selected/invalid/disabled. **Done when:** all feel tactile, accessible, both themes.

### P1.8 — Chips / tags / badges
**Goal:** Pill metadata elements.
**Build:** `Chip` (pill, label-type, optional `TagOrb`, selectable + removable), `Badge` (counts/status).
**Done when:** secondary-tag chips and status badges render cleanly; selectable state obvious.

### P1.9 — Icon system + base icon picker
**Goal:** Consistent iconography + the picker reused in tag creation (P5.3).
**Build:** `Icon` wrapper enforcing `strokeWidth={1.5}` and token color; a curated, searchable icon
set (grid, lazy). Expose `<IconPicker onSelect>`.
**Done when:** icons are visually uniform; picker searches and selects with springy feedback.

### P1.10 — Toast / banner + shared haptic patterns
**Goal:** Non-intrusive feedback layer + haptic vocabulary.
**Build:** Glass `Toast`/`Banner` at `z-60` (success/info/warn/critical), auto-dismiss + swipe-away,
queued. `useHaptics()` mapping `HapticPattern` → expo-haptics, gated by `settings.hapticsEnabled`.
**Done when:** toasts stack/dismiss smoothly; haptics fire on supported devices, silent when disabled.

### P1.11 — State primitives (empty / loading / skeleton / error)
**Goal:** Reusable state views so no screen ships happy-path-only.
**Build:** `EmptyState` (drifting gradient orbs + prompt + optional CTA), `Skeleton` shimmer set
(block, card, list — never a raw spinner), `ErrorState` (calm, retry), `OfflineBadge`.
**Done when:** primitives drop into any screen and satisfy the Definition-of-Done state checklist.
