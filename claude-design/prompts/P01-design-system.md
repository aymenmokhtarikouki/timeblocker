# Phase 1 · Design System & Component Library

> Read `04_RN_CODE_RULES.md` **and `05_SIGNATURE_MOTION.md`** before writing a single line.
> Persona: **Senior React Native UI/UX Engineer with an obsessive motion-design eye**.
> All components: `View`, `Text`, `Pressable`, `Animated.View` — no web primitives.
> Animations: **Reanimated 3 only** (`withSpring`, `useAnimatedStyle`). Blur: `BlurView`.
> Gradients: `LinearGradient`. Icons: `lucide-react-native`. Storage: MMKV. Nav: Expo Router.
> Token-driven, spring-animated, both themes, all states, accessible, exported and documented.
> Anything hardcoded here poisons the whole app.
>
> 🎬 **Elite-feel mandate:** these are the atoms every screen reuses — so their *feel* propagates
> everywhere. Each component ships its **micro-interaction floor from `05 §7`** (The Lift, the right
> spring for its size, the paired haptic). A component without its signature motion is **half-built**.
> Build the motion *into* the component so feature phases inherit it for free.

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
in modes: `dot | stripe(4px) | wash(10%) | glow`. Accepts a `ColorValue` from the data model. The
**glow** mode is a true **radial falloff** (bright core → transparent), not a flat disc — use Skia
`RadialGradient` or a stacked blurred `LinearGradient`.
**Feel:** when an orb is selected (in pickers, the create sheet), it performs **The Ripple** — a soft
radial bloom from the touch point in its gradient + a `1→1.15→1` scale-pop (`springSnappy`); selection
changes cross-fade glows, never hard-swap. Optionally a barely-there idle shimmer across the gradient.
**Done when:** orbs render crisp on OLED with a real radial glow; wash/stripe/glow all derive from one
source; selecting one Ripples and cross-fades.

### P1.4 — Button / pill / FAB
**Goal:** The canonical tappables.
**Build:** `rounded-full` Button with variants primary(accent) / ghost / glass / destructive, sizes
sm/md/lg, leading icon slot; loading + disabled states. The glass + primary variants carry a top-edge
specular. A circular glass FAB for Today.
**Feel:** **The Lift** on every press (`springSnappy` → 0.97; FAB lifts deeper to 0.94 + shadow
deepen). Loading = the label cross-fades to a row of three shimmering dots (never `ActivityIndicator`).
Disabled fades to 0.4 with no Lift. Primary press fires a `soft` haptic. The FAB's icon rotates/morphs
when it becomes the create sheet (it's The Bloom's source — coordinate with P3.1).
**States:** default/pressed/loading/disabled. **Done when:** all variants/sizes correct both themes,
≥44pt targets, The Lift feels physical, loading is shimmer-not-spinner.

### P1.5 — Glassmorphic bottom sheet (build **The Bloom** — `05 §4`)
**Goal:** The base for every sheet in `03_SCREEN_MAP.md`.
**Build:** `Sheet` with `elevated` + `BlurView`, top `3xl`, top-edge specular hairline, grab handle,
blurred fading backdrop, keyboard-avoidance, safe-area aware, snap points (half/full).
**Feel — The Bloom:** backdrop blur+dim ramp `0→full` over ~240ms while the sheet `translateY:
height→0` on `springSmooth`; the summoning control recedes. Drag-to-dismiss tracks the finger **1:1**
with rubber-band resistance at the top; on release, **velocity decides** dismiss vs settle (hand the
gesture velocity to the spring). Close reverses at ~0.7× duration. `soft` haptic at the dismiss threshold.
**Done when:** opens/closes with The Bloom, drag-dismiss is 1:1 with velocity hand-off, backdrop truly
blurs the live timeline behind, no jank over a full timeline.

### P1.6 — Bento card
**Goal:** The analytics/settings container.
**Build:** `BentoCard` `surface`+`rounded-3xl`+`elev-sm`, generous padding, size variants S/M/L/wide,
optional header slot. Composable into a masonry grid helper.
**Feel:** **The Lift** (gentle — scale 0.98 + elevation raise `elev-sm→elev-md` on press). When a grid
of cards first mounts, they **Cascade** in (stagger `index*40`, FadeIn + 8px rise). Content numbers
inside use **The Morph** when they change.
**Done when:** a sample bento grid Cascades in, looks balanced/floating/cohesive in both themes, and
lifts on press.

### P1.7 — Inputs (text, time-dial, slider, segmented, toggle)
**Goal:** The premium input kit (typing is a last resort).
**Build:** Oversized title `TextInput`; an analog-feeling **time-dial / wheel** for start/end; a
fluid `Slider`; `SegmentedControl`; `Toggle` (tactile). All token-styled.
**Feel:** focused field grows a soft, slowly-**breathing** accent halo (not a hard ring). The
**segmented control's selection pill _slides_** between segments (`springSnappy`) with label colors
cross-fading — it never blinks to the new spot. The **toggle** knob travels with a hair of overshoot +
`soft` haptic at the flip; track color cross-fades. The **time-dial** spins with inertia and a `soft`
**detent haptic per step**, its duration label **Morphing** live as it turns. Invalid input =
`springWobble` shake + `warning` haptic, never a harsh red border.
**States:** focus/selected/invalid/disabled. **Done when:** all feel tactile and physical, the
segmented pill slides, the dial detents haptically, invalid wobbles — accessible, both themes.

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
**Goal:** Non-intrusive feedback layer + the haptic vocabulary.
**Build:** Glass `Toast`/`Banner` at `z-60` (success/info/warn/critical) with a top-edge specular,
queued. `useHaptics()` mapping `HapticPattern` → expo-haptics per the table in `05 §8`, gated by
`settings.hapticsEnabled`.
**Feel:** slides + fades in from the top on `springSnappy`; auto-dismiss is shown as a **thin draining
gradient line**, not a countdown number; swipe-to-dismiss tracks the finger 1:1 and flings away with
velocity. Success toasts pair with the `success` haptic at entry.
**Done when:** toasts stack/dismiss/swipe smoothly with the draining line; haptics fire correctly per
the `05 §8` map, silent when disabled.

### P1.11 — State primitives (empty / loading / skeleton / error)
**Goal:** Reusable state views so no screen ships happy-path-only.
**Build:** `EmptyState` (drifting gradient orbs + prompt + optional CTA), `Skeleton` shimmer set
(block, card, list — never a raw spinner), `ErrorState` (calm, retry), `OfflineBadge`.
**Feel:** the empty-state **orbs drift** on slow independent paths (`springLazy`/`useDrift`, 15–30s)
and **freeze** to a beautiful still frame under Reduce Motion. Skeletons sweep a slow diagonal
**shimmer** (~1.2s, `easeLinear`) — calm, never a fast strobe. Content **cross-fades** in to replace
the skeleton (never a hard pop). Error/offline states fade in gently.
**Done when:** primitives drop into any screen, the orbs drift + freeze correctly, skeletons shimmer and
cross-fade to content, and they satisfy the Definition-of-Done state checklist.
