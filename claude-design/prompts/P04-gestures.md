# Phase 4 · Physics Gesture Engine

> Read `04_RN_CODE_RULES.md` **and `05_SIGNATURE_MOTION.md §6` (gesture physics)** first —
> especially `04 §5` (Reanimated) and `§6` (Gesture Handler).
> Persona: **Principal React Native Interaction Engineer**.
> All gestures: `react-native-gesture-handler` (`Gesture.Pan()`, `Gesture.LongPress()`).
> All animations: Reanimated 3 worklets running on the UI thread.
> Zero `PanResponder`, zero web drag events. Blocks feel weighted and physical — 60–120fps.
>
> 🎬 **Elite-feel mandate:** this phase is *pure feel* — it is where Lucent earns "tactile." Every law
> in `05 §6` applies: **1:1 finger tracking** (no spring during drag), **velocity hand-off** on release
> (The Settle — never animate-from-rest), **magnetic snap** with a `soft` haptic at the lock point,
> **rubber-band** at boundaries, and **long-press arming** (lift + `medium` haptic before movement).
> Zero JS-thread work mid-gesture — all worklets. If a drag stutters even once, it fails.

---

### P4.1 — Physics drag-to-move (**arming → 1:1 → The Settle**)
**Goal:** Move a block by dragging — weighted, physical, alive.
**Build:** **Long-press arms** the drag: the block lifts (scale 1.05, `elev-xl`, soft shadow) with a
`medium` haptic **before** movement is accepted, so the user feels it "pick up." During drag the block
follows the finger **1:1** (`translateY = e.translationY` in the worklet — *no* spring while dragging).
On release, **The Settle**: seed the spring with the gesture's exit velocity (`withSpring(target,
{ ...springs.drag, velocity: e.velocityY })`) so motion is continuous, overshoots the snap slot by a
hair, and settles — committing new times via `updateBlock`. Auto-scroll the timeline (with decay) when
dragging near top/bottom edges.
**Feel:** `soft` haptic at the snap lock; rubber-band resistance if dragged past the timeline bounds.
**States:** idle/armed/dragging/settling/invalid. **Done when:** pick-up is felt, drag is glued 1:1 to
the finger, release Settles with velocity (not a fresh glide), snap haptic lands, persists.

### P4.2 — Dynamic resize handles
**Goal:** Adjust duration by dragging edges.
**Build:** Subtle top/bottom handles; dragging resizes height in real time; start/end + duration labels
recalc live and snap to grid; min-duration floor.
**Done when:** resizing is smooth and accurate; times update live and persist on release.

### P4.3 — Magnetic snap-grid logic
**Goal:** Effortless alignment.
**Build:** Utility computing magnetic attraction toward `settings.snapMinutes` gridlines as a block
approaches — a gentle pull, not a hard jump. Shared by move + resize.
**Done when:** blocks "click" into alignment naturally; snap interval respects settings.

### P4.4 — Multi-select & batch drag
**Goal:** Move clusters together.
**Build:** Long-press enters multi-select; tap to add/remove; a floating action bar shows count + actions
(move, delete, tag). Dragging the group preserves relative offsets and runs collision checks as a set.
**States:** none/selecting/dragging-group. **Done when:** multiple blocks move as one, offsets preserved, batch actions work.

### P4.5 — Ghost previews + conflict feedback
**Goal:** Show the outcome before committing.
**Build:** During move/resize render a translucent ghost at the target slot; tint it valid vs conflicting
(critical glow) in real time, reusing P3.7 logic; on conflicting drop, offer the resolution options.
**Done when:** users always see where a block will land and whether it conflicts, before release.

### P4.6 — Haptic / micro-interaction feedback (the `05 §8` map, applied)
**Goal:** Tactile, ethereal physics — motion and haptic fused.
**Build:** Via `useHaptics`, fire at the exact landing frame of each motion: `soft` on every snap/detent,
`medium` on pick-up (arming), `warning` + `springWobble` on an invalid/boundary move, `success` on
complete. Add subtle high-velocity drag flourishes — a faint scale/brightness lift and a hair of motion
blur or trailing glow during fast drags that settles on release. All gated by `settings.hapticsEnabled`
and Reduce Motion (haptics still fire under Reduce Motion — they're an accessibility aid; only the
visual flourish is dropped).
**Done when:** every gesture moment pairs motion + the correct haptic from the `05 §8` table, feels
alive and premium, and respects haptic/motion preferences.
