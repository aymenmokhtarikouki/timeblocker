# Phase 4 · Physics Gesture Engine

> Read `04_RN_CODE_RULES.md` first — especially §5 (Reanimated) and §6 (Gesture Handler).
> Persona: **Principal React Native Interaction Engineer**.
> All gestures: `react-native-gesture-handler` (`Gesture.Pan()`, `Gesture.LongPress()`).
> All animations: Reanimated 3 worklets running on the UI thread.
> Zero `PanResponder`, zero web drag events. Blocks feel weighted and physical — 60–120fps.

---

### P4.1 — Physics drag-to-move
**Goal:** Move a block by dragging.
**Build:** Long-press lifts a block (scale 1.05, `elev-xl`, soft shadow); drag follows finger with
`springDrag`; release snaps to the nearest snap interval and commits new times via `updateBlock`.
Auto-scroll the timeline when dragging near top/bottom edges.
**States:** idle/lifted/dragging/dropping/invalid. **Done when:** dragging feels weighted; drop snaps elastically and persists.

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

### P4.6 — Haptic / micro-interaction feedback
**Goal:** Tactile, ethereal physics.
**Build:** Via `useHaptics`: a `click` on each snap, a soft `thud` on invalid/boundary, a lingering pulse
on complete; subtle color/scale shifts during high-velocity drags. All gated by settings + reduced-motion.
**Done when:** gestures feel alive and premium; everything respects haptic/motion preferences.
