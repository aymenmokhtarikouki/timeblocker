# 05 · Signature Motion & Feel (The Feel Law)

> ⚠️ **Loaded for every prompt that builds anything interactive or animated** — which is
> almost all of them. `01_DESIGN_SYSTEM.md` governs how Lucent **looks**; this file governs
> how it **feels and moves**. When the two touch, both must be satisfied. Implementation is
> **Reanimated 3 + Gesture Handler only** — see `04_RN_CODE_RULES.md §5–6`.

**Feel is the product.** A time-blocking app lives or dies on the thousand tiny moments
between taps. Lucent is not "a UI with some animations bolted on" — it is a continuous,
living, physical surface where *nothing* snaps, jumps, or appears instantly. Every element
arrives, responds, and departs with intention. If an interaction has no motion design, it is
**unfinished**. The bar is: a reviewer should be able to tell it's Lucent from a 3-second
silent screen recording of a single tap.

---

## 0. The seven laws of feel

1. **Nothing teleports.** No element ever appears, disappears, or changes position without a
   transition. Opacity `0→1`, a slide, a scale, a fade-through — always *something*.
2. **Everything is interruptible.** Springs are re-targetable mid-flight. A user who taps,
   then taps again, never waits for the first animation to "finish." Motion serves the user,
   never blocks them.
3. **Touch is physical.** The finger is connected to the pixel 1:1 during a gesture. Release
   hands off to a spring that continues the finger's velocity — never a fresh animation from rest.
4. **Motion has a source.** Things grow from where they were summoned (a sheet from the FAB, a
   block from the create button), and collapse back toward it. Spatial continuity, never random.
5. **Calm by default, alive underneath.** The resting state breathes — faint ambient drift,
   the soft pulse of "now." Energy appears on interaction (a spring overshoot, a glow bloom),
   then settles back to calm. Never busy, never static.
6. **Choreography over simultaneity.** When many things move, they move in sequence — a gentle
   cascade, not a wall of motion. 30–50ms of stagger reads as craft; everything-at-once reads cheap.
7. **Feedback is multi-sensory.** The important moments pair motion + haptic (+ optional sound).
   A completion is a scale-pop **and** a success haptic **and** a soft chime. One sense is a draft.

---

## 1. The spring system (the foundation of all motion)

Springs, never duration-based easing, for anything a user causes or that responds to state.
Reanimated `withSpring(target, config)`. All presets live in `src/lib/motion.ts` and are the
**only** spring sources in the app — never inline raw numbers in a component.

| Preset | Config | Character | Use |
| --- | --- | --- | --- |
| `springSmooth` | `stiffness 300, damping 30` | settled, no overshoot | Sheets, layout shifts, route changes, reflow. |
| `springSnappy` | `stiffness 500, damping 25` | quick, crisp, tiny overshoot | Toggles, taps, segmented control, chips. |
| `springBouncy` | `stiffness 400, damping 20` | lively, visible overshoot | Block fly-in, celebrations, "added" confirmations. |
| `springDrag` | `stiffness 700, damping 40, mass 0.6` | tight follow + clean snap | Drag-follow and snap-to-grid release. |
| `springGentle` | `stiffness 180, damping 26` | slow, luxurious, weighty | Large/hero moves, onboarding, empty-state orbs. |
| `springMicro` | `stiffness 800, damping 32` | near-instant, no overshoot | Checkbox, radio, tiny state flips (≤8px travel). |
| `springWobble` | `stiffness 600, damping 12` | oscillates 2–3× then settles | Invalid input wobble, "can't go there" rejection. |
| `springLazy` | `stiffness 120, damping 22, mass 1.2` | heavy, deliberate float | The Zen empty state, ambient hero motion. |

```ts
// src/lib/motion.ts
export const springs = {
  smooth: { stiffness: 300, damping: 30 },
  snappy: { stiffness: 500, damping: 25 },
  bouncy: { stiffness: 400, damping: 20 },
  drag:   { stiffness: 700, damping: 40, mass: 0.6 },
  gentle: { stiffness: 180, damping: 26 },
  micro:  { stiffness: 800, damping: 32 },
  wobble: { stiffness: 600, damping: 12 },
  lazy:   { stiffness: 120, damping: 22, mass: 1.2 },
} as const;
```

**Choosing a spring (the rule):** the bigger and more important the element, the *softer and
slower* the spring (`gentle`/`lazy`). The smaller and more frequent the interaction, the
*tighter and faster* (`snappy`/`micro`). A full-screen sheet uses `smooth`; a checkbox uses
`micro`. Mismatch — a tiny chip bouncing like a beach ball, or a full sheet snapping
instantly — is the #1 tell of amateur motion.

---

## 2. Timed motion & easing (only where springs don't fit)

Springs can't express a fixed-duration cross-fade, a looping ambient cycle, or a
reduced-motion fallback. For those, `withTiming(target, { duration, easing })` with these
curves — **never** the default linear easing, **never** `Easing.ease`.

| Curve | Definition | Use |
| --- | --- | --- |
| `easeStandard` | `Easing.bezier(0.2, 0, 0, 1)` | General cross-fades, color/opacity transitions. |
| `easeEntrance` | `Easing.out(Easing.cubic)` | Things arriving (fade/scale in). Fast then settle. |
| `easeExit` | `Easing.in(Easing.cubic)` | Things leaving. Slow then accelerate away. |
| `easeEmphasized` | `Easing.bezier(0.3, 0, 0, 1)` | Hero moments needing extra deceleration drama. |
| `easeLinear` | `Easing.linear` | **Only** for continuous loops (gradient drift, shimmer sweep, ring rotation). |

**Duration ladder** (timed motion only — springs have no duration):
`instant 120ms` · `quick 180ms` · `base 240ms` · `slow 360ms` · `ambient 600–4000ms` (loops).
Anything a user is *waiting on* stays ≤240ms. Anything ambient/decorative runs ≥600ms so it
reads as atmosphere, not a glitch.

---

## 3. Choreography & orchestration

When more than one element animates, **sequence** them.

- **Stagger:** siblings entering a list/grid offset by **30–50ms** each (`index * 40`). Cap the
  cumulative delay — after ~8 items, clamp so item 20 doesn't wait 800ms. Use `Easing`/spring with
  a per-item `delay`. This is the single most effective "expensive" feeling in the app.
- **Enter sequence:** container first (scale/fade), then its contents cascade in. Never the
  reverse. A sheet: backdrop blur+fade → sheet slides up → fields stagger in.
- **Exit sequence:** the reverse, faster (exits are ~0.7× the enter duration). Contents fade,
  then the container leaves. Users have already moved on — don't make them wait to leave.
- **Shared continuity:** when an element conceptually "becomes" another (tap a block → it
  expands to a detail; tap the FAB → it grows into the create sheet), animate the bridge — a
  `layout`/shared transition or a coordinated scale+translate from source bounds to target
  bounds. The new thing is born from the old, never a hard cut.
- **Parallax depth:** on scroll, background layers (ambient orbs, the date header's tint) move
  at **0.3–0.6×** the foreground's velocity (driven by `useAnimatedScrollHandler` →
  `interpolate`). Subtle. Depth you feel before you notice.

Reanimated tools: **Layout Animations** (`Layout`, `entering`, `exiting` with `FadeIn`,
`SlideInDown`, custom builders) for mount/unmount/reflow; `useAnimatedScrollHandler` +
`interpolate` for scroll-linked motion. See `04_RN_CODE_RULES.md §5`.

---

## 4. Signature transitions (named — build these once, reuse by name)

These are Lucent's house transitions. Prompts refer to them by name. Each is a small,
reusable, documented motion built on the presets above.

- **The Lift** — *every press.* On `pressIn`: scale `→0.97` (`springSnappy`) + a 1–2% brightness
  lift on the surface. On `pressOut`/release: spring back to `1.0`. Bigger surfaces (cards) lift
  less (`0.98`) and raise elevation slightly; the FAB lifts more (`0.94`) and deepens its shadow.
- **The Bloom** — *sheet / popover open.* Backdrop blur ramps `0→full` + dim `0→0.4` over 240ms
  while the sheet `translateY: height→0` on `springSmooth`. The summoning control (FAB) recedes
  (scale `→0.9`, fade) so the eye follows the new surface. Close reverses, ~0.7× duration.
- **The Fly** — *a new block joins the timeline.* On save, the sheet collapses (Bloom-out) and a
  ghost of the block travels from the sheet's title position to its computed timeline slot on
  `springBouncy`, scaling `0.8→1.0` and fading the stripe-gradient in last. Lands with a soft
  `success` haptic.
- **The Settle** — *drag release.* The dragged element keeps the finger's exit velocity
  (`withSpring` seeded via `gestureVelocity`), overshoots the snap target by a hair, and settles
  on `springDrag`. A `soft` haptic fires exactly at snap. Never a linear glide to position.
- **The Ripple** — *tag / orb / option select.* A soft radial glow blooms outward from the touch
  point in the selected gradient, the orb scales `1→1.15→1` (`springSnappy`), and the old
  selection's glow fades out as the new one's fades in (cross-fade, never a hard swap).
- **The Cascade** — *a list or grid mounts.* Items stagger in (FadeIn + 8px SlideInUp, `index*40`).
  Used on Analytics bento, template library, tag manager, agenda view.
- **The Dissolve** — *delete / remove.* The item scales `→0.92`, fades, and its row-height
  collapses (`Layout` spring) so neighbors flow up to fill the gap — all in one coordinated move.
  Paired with an undo toast. Never an instant disappearance + jump.
- **The Morph** — *value / number changes.* Countdowns, durations, analytics figures don't hard-cut;
  digits roll or cross-fade (tabular-nums so width is stable). A duration label updating as a dial
  turns morphs continuously, never flickers.
- **The Pull** — *pull-to-refresh / over-scroll.* Rubber-band resistance past the edge; a custom
  gradient-orb indicator stretches and spins (not the OS spinner); release snaps back on
  `springSmooth` with a `soft` haptic at the threshold.

---

## 5. The living interface (ambient / idle motion)

The screen is never fully still. These run continuously at low energy and **must** honor
Reduce Motion (freeze to a tasteful static state).

- **The Now-pulse:** the current-time line's glow breathes — opacity `0.5↔1.0`, ~2.4s ease-in-out
  loop. The single most "alive" element; it signals the app is present and watching the clock.
- **Ambient orbs:** on empty states and onboarding, 2–4 large, heavily-blurred gradient orbs drift
  on independent slow paths (15–30s loops, `easeLinear`), scaling and shifting opacity gently.
  They are the only "imagery" in the app. Built with Reanimated or Skia; never video/GIF.
- **Time-of-day tint:** the canvas carries a near-imperceptible warmth that shifts across the day —
  cooler mid-day, warmer in the evening — transitioned over minutes, never a visible step.
- **Surface breathing:** the live/active block carries a barely-there scale breath (`1.0↔1.005`,
  ~4s) so the *current* moment feels warmer than the planned ones. Resting blocks are still.
- **Shimmer (loading):** skeletons sweep a soft diagonal gradient highlight (`easeLinear`, ~1.2s
  loop) — calm and slow, never a fast strobe. This is Lucent's only loading indicator.
- **Glow on focus:** the active text field / selected control carries a soft, slowly-breathing
  accent halo so focus is felt, not boxed in a hard ring.

---

## 6. Gesture physics (touch must feel real)

Every gesture is `react-native-gesture-handler` + Reanimated worklets. No `PanResponder`.

- **1:1 tracking:** during a drag, the element's transform follows the finger exactly — no lag,
  no smoothing-on-the-way (`translateY.value = e.translationY` in `onUpdate`, no spring *during* drag).
- **Velocity hand-off:** on release, seed the settle spring with the gesture's exit velocity so
  motion is continuous: `withSpring(target, { ...springs.drag, velocity: e.velocityY })`.
- **Magnetic snap:** as a dragged block nears a valid time slot, it's gently pulled to alignment
  (interpolate the last few px) and fires a `soft` haptic at the lock point. Snapping feels assisted,
  not rigid.
- **Rubber-band:** dragging past a boundary (top of timeline, edge of a list) meets exponential
  resistance (`translation * 0.3` past the limit), then springs back. Never a hard wall.
- **Decay & inertia:** flings (timeline scroll, day paging) use natural deceleration (`withDecay`
  or the scroll component's native physics), not an abrupt stop.
- **Long-press arming:** entering drag/multi-select mode is announced — the target lifts (scale
  `1.05` + shadow) with a `medium` haptic *before* movement is accepted, so the user feels it "pick up."
- **Directional intent:** horizontal swipes (complete/skip, day paging) and vertical (scroll, drag)
  are disambiguated with an activation threshold + `Gesture.Simultaneous`/`.Exclusive` so gestures
  never fight.

---

## 7. Micro-interaction catalog (per component minimums)

Every component ships **at least** these. This is the floor, not the ceiling.

| Component | Required micro-motion |
| --- | --- |
| **Button / pill** | The Lift on press; spinner-free loading (label cross-fades to a shimmer dot row); disabled fades to 0.4 with no Lift. |
| **FAB** | Lift to `0.94` + shadow deepen; rotates/morphs its icon when it becomes the create sheet (The Bloom source). |
| **Toggle** | Knob travels on `springSnappy` with a hair of overshoot; track color cross-fades; `soft` haptic at the flip. |
| **Segmented control** | The selection "pill" *slides* between segments (`springSnappy`), it doesn't blink to the new spot; label colors cross-fade. |
| **Chip / tag** | The Ripple on select; removable chips Dissolve out. |
| **Checkbox / radio** | `springMicro` scale-pop + a draw-on checkmark (stroke dashoffset or Skia path), `soft` haptic. |
| **Bottom sheet** | The Bloom; drag-to-dismiss tracks 1:1 with rubber-band at the top; velocity hand-off decides dismiss vs settle. |
| **Bento card** | The Lift (gentle, `0.98` + elevation raise); contents Cascade on first mount. |
| **Time block** | Lift on tap; expand pushes neighbors via `Layout` spring; drag = The Settle; complete = scale-pop + check + `success` haptic; conflict = a soft red glow breath + a single `springWobble` nudge. |
| **Tab bar** | Active icon scale-pops + its label/indicator slides; bar translates away on scroll-down, returns on scroll-up (`springSmooth`). |
| **Time dial / wheel** | Inertial spin with detent haptics (`soft` per step); the duration label Morphs live as it turns. |
| **Toast / banner** | Slides+fades in from top (`springSnappy`), auto-dismiss progress is a thin draining gradient line, swipe-to-dismiss tracks the finger. |
| **Number / countdown** | The Morph — never a hard digit cut. |
| **List / grid** | The Cascade on mount; The Dissolve on row delete with neighbor reflow. |

---

## 8. Haptics as feel (motion's partner — never silent at the key moments)

Haptics are *part of* the animation, fired at the exact frame the motion lands. `expo-haptics`,
gated by `settings.hapticsEnabled`. Map (also in `04_RN_CODE_RULES.md §11`):

| Moment | Haptic | Fires when |
| --- | --- | --- |
| Snap to grid / detent | `soft` (selection) | the element locks to position. |
| Toggle / select | `soft` | the state visibly flips. |
| Pick up (long-press) | `medium` (impact) | drag/multi-select arms, before movement. |
| Complete / success | `success` (notification) | the check finishes drawing. |
| Invalid / rejected move | `warning` + `springWobble` | the element refuses and wobbles back. |
| Delete confirmed | `heavy` (impact) | the Dissolve begins. |
| Pull threshold crossed | `soft` | refresh/dismiss threshold is passed. |

**Rule:** if a moment matters enough to animate prominently, it gets a haptic. A celebratory
motion with no haptic feels hollow on device.

---

## 9. Optional micro-soundscape (off by default, gated by `settings.soundsEnabled`)

When enabled (P14.14), a *whisper-quiet* sound design layer: a soft "tick" on snap, a warm
"bloom" on completion, an airy "swoosh" on sheet open. Think Things 3 / iOS, not a game. Always
optional, always subtle, always synced to the motion's landing frame. Never plays during system
silent mode unless the OS allows it.

---

## 10. Reduced Motion (elegant, not stripped)

`useReducedMotion()` must be honored everywhere — but Reduce Motion means *calmer*, not *dead*.

- Large springs/slides → quick **cross-fades** (`withTiming`, 150ms, `easeStandard`).
- Overshoot/bounce → removed (settle straight to target).
- Ambient loops (orbs, pulse, breathing, shimmer-sweep) → **freeze** to their most beautiful
  single frame (a still, soft glow — not a blank).
- Parallax → disabled (layers move together).
- Haptics still fire (they're an accessibility *aid*); only visual motion is reduced.
- The Fly/Bloom/Cascade still *happen* as fades, so spatial logic survives — things still appear
  where they should, just without the travel.

---

## 11. Performance (elite feel is a frame budget)

Motion that drops frames is worse than no motion. Non-negotiable:

- **120fps target**, 60fps floor, on a mid-tier device. Every gesture/scroll stays on the UI
  thread via worklets — zero round-trips to JS during a drag.
- **Animate only `transform` + `opacity`** for anything continuous. Never animate `width/height/top/left`
  on a per-frame basis (relayout = jank); animate `scale`/`translate` and reconcile layout on settle,
  or use `Layout` springs which are optimized.
- **No JS-thread work mid-gesture.** Collision math, snapping, formatting — all in worklets or
  precomputed. Heavy work (recurrence expansion, analytics) runs via `InteractionManager` *after*
  the interaction, never during.
- **Blur is expensive.** Cap simultaneous `BlurView`s; don't animate `intensity` every frame
  (cross-fade two static blurs or fade an overlay instead).
- **Lists virtualize** (`FlashList`); list-item enter animations use `entering` props, not manual
  per-item state.
- **Verify with the perf monitor** (P14.11): no dropped frames on day-page swipe, timeline drag,
  sheet open over a full timeline, or analytics mount.

---

## 12. The elite-feel checklist (every interactive prompt must pass)

- ☐ Nothing appears, moves, or vanishes without a transition (Law 0).
- ☐ Every tappable has The Lift.
- ☐ Every gesture tracks 1:1 and hands velocity to a spring on release.
- ☐ Multi-element mounts Cascade (stagger), they don't pop in together.
- ☐ The key success/snap/error moments pair motion **+ haptic**.
- ☐ Spring weight matches element size (big = soft/slow, small = tight/fast).
- ☐ Springs are interruptible — rapid repeated input never queues or blocks.
- ☐ Ambient life is present where specified (pulse / drift / breath / shimmer) and freezes under
  Reduce Motion.
- ☐ Reduced-motion path implemented as graceful cross-fades, not removed feedback.
- ☐ Holds 120/60fps on the target device — verified, not assumed.
- ☐ A 3-second silent screen recording of one interaction looks unmistakably premium.
