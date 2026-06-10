# 01 · Design System — "Dynamic Etherealism" (Visual Law)

> ⚠️ **React Native project.** Every design token and rule below must be implemented using
> React Native APIs. For the exact code, see `04_RN_CODE_RULES.md`. CSS properties that
> don't exist in RN are translated — the intent is preserved, the syntax is RN-native.

This is the complete, non-negotiable design standard. Every prompt builds against these
tokens and rules. The aesthetic target: **ultra-premium, modern, calm, edge-of-2026**.
Rivals the most refined productivity apps; never looks like a spreadsheet, form, or DB.

## 0. The five principles
1. **Content is the interface.** No heavy card outlines or dividers — define structure with
   typographic weight/scale shifts and negative space.
2. **Color is scarce & precious.** The skeleton is monochrome; vibrant color belongs only to
   user tags, active blocks, and critical actions. The eye goes straight to the schedule.
3. **Ambient depth, never flat, never harsh.** Layered Z with diffuse shadows and frosted
   glass. No `shadow-md`, no `#000` borders.
4. **Frictionless input.** Two-tap creation rule; gestures and smart defaults over typing.
5. **Everything springs.** No linear easing anywhere. Motion is physical and cohesive.

---

## 1. Color tokens (semantic — never hardcode raw hex in components)

| Token | Light (Pearl) | Dark (True OLED) | Use |
| --- | --- | --- | --- |
| `canvas` | `#FBFBFD` | `#000000` | Absolute base layer. |
| `surface` | `#FFFFFF` | `#0E0E11` | Default blocks, inactive bento. |
| `elevated` | `#F3F3F6` | `#1A1A1E` | Sheets, floating bars, modals. |
| `text-primary` | `#111113` | `#FFFFFF` | Titles, headers, active metrics. |
| `text-secondary` | `#86868B` | `#9898A0` | Timestamps, durations, captions. |
| `text-tertiary` | `#B0B0B6` | `#6A6A72` | Hints, disabled, placeholders. |
| `border-subtle` | `rgba(0,0,0,0.06)` | `rgba(255,255,255,0.08)` | 0.5px hairlines only. |
| `accent` | `#4F46E5` | `#6366F1` | Active states, current-time, primary CTAs. |
| `success` | `#34C759` | `#30D158` | Completed, positive deltas. |
| `warning` | `#FF9F0A` | `#FF9F0A` | Soft cautions. |
| `critical` | `#FF453A` | `#FF453A` | Destructive, overlap warning glow. |
| `glass-light` | `rgba(255,255,255,0.60)` | `rgba(20,20,24,0.55)` | Frosted layer fill. |

Rules: use aliases (`bg-surface`, `text-secondary`) everywhere. Re-skin = edit tokens only.
Light mode never uses pure `#FFFFFF` for the canvas; dark mode uses pure `#000` only for canvas.

**RN implementation:** Define these as a typed `colors` object in `src/lib/tokens.ts` and expose via
`useThemeColors()` hook. Pass to `StyleSheet.create()` or NativeWind via CSS variables in `global.css`.

## 2. The "Vibrant Orb" gradient library (tags / active blocks only)
135° linear gradients, two stops minimum, P3 where available with sRGB fallback.

| Token | Stops | Default meaning |
| --- | --- | --- |
| `grad-deep-work` | `#4F46E5 → #9333EA` | Deep work / focus |
| `grad-health` | `#10B981 → #0D9488` | Health / fitness |
| `grad-urgent` | `#F97316 → #E11D48` | Urgent / admin |
| `grad-social` | `#3B82F6 → #06B6D4` | Social / meetings |
| `grad-rest` | `#475569 → #1E293B` (dark: `#94A3B8 → #475569`) | Rest / evening |
| `grad-creative` | `#EC4899 → #8B5CF6` | Creative / personal |
| `grad-finance` | `#FACC15 → #F59E0B` | Money / errands |

Applied three ways: **4px leading accent stripe** on a block · **10%-opacity background
wash** of the block/chip · **glowing orb** icon. Users may also pick custom HEX/P3 (Phase 5).

**RN implementation:** Always `<LinearGradient colors={[from, to]} start={{x:0,y:0}} end={{x:1,y:1}}>` from
`expo-linear-gradient`. For the 10% wash use the first color with `opacity: 0.1` on a `View` background.
Never use CSS `background: linear-gradient(...)`. See `04_RN_CODE_RULES.md §4`.

## 3. Typography (variable geometric sans — Inter / Geist / SF)
Premium comes from weight contrast + precise tracking, not decorative fonts. Use `rem`-based
sizing so OS font scaling works. `font-variant-numeric: tabular-nums` for all times/numbers.

| Style | Size | Weight | Tracking | Use |
| --- | --- | --- | --- | --- |
| `display` | 48–64 | 300 | −0.03em | Live countdown, hero dashboard stats. |
| `h1` | 28 | 700 | −0.02em | Page titles (Today, Analytics…). |
| `h2` | 20 | 600 | −0.01em | Section headers, sheet titles. |
| `body` | 16 | 600 | 0 | Block titles. |
| `body-reg` | 15 | 400 | 0 | Descriptions, paragraphs. |
| `label` | 11–12 | 600 | +0.06em · UPPERCASE | Tag/duration micro-labels. |
| `mono-time` | 13 | 500 | 0 · tabular | Timestamps on the grid. |

`-webkit-font-smoothing: antialiased`; line-height 1.2 for titles, 1.45 for body.

**RN implementation:** Load via `expo-font`. Use `fontFamily`, `fontSize`, `fontWeight`,
`letterSpacing` (in px, not em — e.g. 28px at −0.02em = `letterSpacing: -0.56`), `lineHeight`
(absolute px). Set `fontVariant: ['tabular-nums']` on all time/number strings. No `text-transform` shorthand — use `textTransform: 'uppercase'` in StyleSheet. Use a `<Text variant="...">` wrapper component (P1.1).

## 4. Spacing scale (4pt base) & layout
`space: 0,2,4,8,12,16,20,24,32,40,48,64`. Screen gutters **20**. Bento gutter **12**.
Sheet padding **24**. Min touch target **44×44**. Generous whitespace is mandatory.

**RN implementation:** Use `padding`/`margin` numeric values matching this scale (React Native
uses dp, not px, but 1dp ≈ 1pt on most devices). NativeWind classes `p-5` = 20, `p-6` = 24, etc.
No `vh`/`vw` units — use `Dimensions.get('window')` or `useWindowDimensions()` hook for
percentage-based sizing. `flex: 1` is the RN equivalent of `height: 100%`.

## 5. Radii
`sm 12 · md 16 · lg 20 · xl 24 · 2xl 28 · 3xl 32 · full 9999`.
Blocks/cards → `2xl`/`3xl`. Sheets → top `3xl`. Tappables (buttons, chips) → `full`.
**Sharp 90° corners are forbidden.**

**RN implementation:** `borderRadius: 28` (2xl), `borderRadius: 32` (3xl), `borderRadius: 9999` (full).
For sheets with only top corners: `borderTopLeftRadius: 32, borderTopRightRadius: 32`.
Always pair with `overflow: 'hidden'` on the containing `View` for clipping to work on Android.

## 6. Elevation, shadow & glass (no default platform shadows)
| Token | Shadow | Use |
| --- | --- | --- |
| `elev-0` | none | Canvas. |
| `elev-sm` | `0 10px 20px rgba(0,0,0,0.03)` | Resting cards/blocks. |
| `elev-md` | `0 16px 32px rgba(0,0,0,0.05)` | Hover/pressed lift. |
| `elev-xl` | `0 24px 48px rgba(0,0,0,0.08)` | Sheets, dragged blocks. |

Glass: `backdrop-blur 24–40` + `glass-*` fill, on sheets/headers/FAB bars so colorful
blocks bleed softly through. Borders are always hairline `0.5px` with `border-subtle`.

**RN implementation:**
- Blur: `<BlurView intensity={40} tint={isDark ? 'systemMaterialDark' : 'systemMaterial'}>` (expo-blur).
  Android: BlurView has limited support — use a semi-transparent `View` with the `glass-*` token as fallback.
- Shadows (iOS): `shadowColor`, `shadowOffset: {width:0, height:N}`, `shadowOpacity`, `shadowRadius`.
- Shadows (Android): `elevation: N` (note: no spread/color control — accept the platform default look).
- Hairline borders: `borderWidth: 0.5`, `borderColor: 'rgba(0,0,0,0.06)'` (light) / `rgba(255,255,255,0.08)` (dark).
  Never use `StyleSheet.hairlineWidth` — it produces 0.33px on some devices, not 0.5px.

## 7. Z-index hierarchy
`z-0` canvas → `z-10` grid & blocks → `z-20` sticky header → `z-30` FAB / floating bars →
`z-50` bottom sheets & blurred backdrops → `z-60` toasts.

## 8. Motion (Reanimated 3 only — never framer-motion, never CSS transition)
| Preset | Spring config | Use |
| --- | --- | --- |
| `springSmooth` | stiffness 300, damping 30 | Sheets, layout, route change. |
| `springSnappy` | stiffness 500, damping 25 | Toggles, taps, segmented. |
| `springBouncy` | stiffness 400, damping 20 | Block "fly-in", celebratory. |
| `springDrag` | stiffness 700, damping 40, mass 0.6 | Drag follow / snap. |

Press → scale `0.97`. Sheets enter `translateY: screenHeight → 0`. Backdrop fades opacity `0→1`.
Honor `useReducedMotion()` → swap springs for `withTiming(val, { duration: 150 })`.

**RN implementation:**
```tsx
import { withSpring, withTiming, useReducedMotion } from 'react-native-reanimated';
// Spring presets exported from src/lib/motion.ts:
export const springs = {
  smooth: { stiffness: 300, damping: 30 },
  snappy: { stiffness: 500, damping: 25 },
  bouncy: { stiffness: 400, damping: 20 },
  drag:   { stiffness: 700, damping: 40, mass: 0.6 },
};
// Usage: translateY.value = withSpring(0, springs.smooth);
```
See `04_RN_CODE_RULES.md §5` for the full press-animation pattern.

## 9. Iconography
`lucide-react-native` (NOT `lucide-react`), `strokeWidth={1.5}`, sized 18/20/24.
Monochrome (`text-primary` / `text-secondary`) except a tag orb's own gradient.
Curated set lives in the icon picker (P5.3).

**RN implementation:**
```tsx
import { Timer, Tag, ChevronRight } from 'lucide-react-native'; // ← react-native package
<Timer size={20} strokeWidth={1.5} color={colors.textSecondary} />
```
Never import from `lucide-react` — it produces SVG web components that don't render in RN.

## 10. Component contracts (build these once, reuse everywhere)
- **Button / Pill** — `rounded-full`, springSnappy tap, variants: primary (accent), ghost,
  glass, destructive (critical). Loading + disabled states.
- **Sheet** — bottom sheet, `elevated` fill + glass, top `3xl`, drag-to-dismiss handle,
  spring entrance, blurred backdrop, safe-area aware.
- **BentoCard** — `surface`, `rounded-3xl`, `elev-sm`, generous padding; size variants S/M/L/wide.
- **TagOrb** — accepts a gradient token or custom color; renders dot / stripe / wash / glow.
- **Inputs** — text (oversized title style), time-dial, slider, segmented control, toggle —
  all token-styled with springy focus/selection feedback.
- **Chip / Badge** — pill, label type, optional orb; selectable + removable variants.
- **State views** — Empty (drifting orbs + prompt), Loading (shimmer skeletons, never a raw
  spinner), Error (calm, recoverable), Toast/Banner (glass, `z-60`).

**RN implementation for all components above:**
- `rounded-full` → `borderRadius: 9999`
- `rounded-3xl` → `borderRadius: 32`
- Glass sheet → `BlurView intensity={40}` wrapping `View` with `elevated` bg color
- `TagOrb` gradient → `LinearGradient` from `expo-linear-gradient`
- Animations → Reanimated 3 (`withSpring`, `useAnimatedStyle`, `useSharedValue`)
- Loading shimmer → `Animated.View` with looping `LinearGradient` (no raw `ActivityIndicator`)
- Toast z-index → `position: 'absolute', zIndex: 60, top: insets.top` with Reanimated entrance

## 11. Banned (instant fail)
✗ `#000`/`#FFF` hard borders ✗ default shadow classes ✗ sharp corners ✗ `transition: all`
✗ hardcoded hex in components ✗ `ActivityIndicator` spinners ✗ icon stroke ≠ 1.5
✗ happy-path-only screens ✗ pure-white light canvas ✗ cramped/low-whitespace layouts
✗ `framer-motion` ✗ `lucide-react` (web) ✗ `backdrop-filter` CSS ✗ `div`/`span`/`button`
✗ `localStorage` ✗ `window.*` ✗ `document.*` ✗ `display:grid` ✗ `vh`/`vw` units.

## 12. Production bar
120Hz-smooth, zero jank on drag/scroll · no layout shift on theme switch · respects safe
areas & notches · supports OS text scaling · full light+dark+high-contrast · every
interactive element has an `accessibilityLabel` and an obvious pressed/selected state.
Builds and runs on both iOS and Android with no console errors or warnings.
