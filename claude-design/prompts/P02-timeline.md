# Phase 2 · Daily Timeline Canvas (the heart of the app)

> Read `04_RN_CODE_RULES.md` first.
> Persona: **Senior React Native Engineer**.
> Timeline is a `ScrollView` or virtualized `FlashList`. Blocks are `Animated.View` absolutely
> positioned. Gestures via `react-native-gesture-handler`. Animations via Reanimated 3.
> No `div`, no CSS positioning, no framer-motion. Compose from Phase 1 components. 120Hz-smooth.

---

### P2.1 — Timeline visual design spec
**Goal:** Lock the visual language for the timeline before building it.
**Build:** A concise design doc (in code comments + a `TIMELINE_DESIGN.md` in the feature folder):
hairline hour vs 15-min markers (watch-face subtlety, crisp on hi-DPI), block look in default vs
dragged vs ghost states, the current-time ambient glow, and the faint empty-slot interaction cue.
**Done when:** the spec unambiguously drives P2.2–P2.4 and matches `01_DESIGN_SYSTEM.md`.

### P2.2 — Base 24h timeline grid
**Goal:** The scrollable canvas.
**Build:** Vertical 24h grid; 0.5px hairline markers (hour bold-ish, 15-min faint) using `border-subtle`;
hour labels in `mono-time`; precise pixel-per-minute from `lib/date.ts`; buttery vertical scroll.
**States:** default, scrolled, theme-swapped. **Done when:** grid is sharp on hi-DPI, both themes, no jank.

### P2.3 — Current-time indicator + live auto-scroll
**Goal:** "Now" awareness.
**Build:** A horizontal line at the exact current minute with a soft pulsing accent glow; ticks each
minute; "Live mode" keeps it centered via gentle auto-scroll; tapping a "Now" pill re-centers.
**Done when:** position is minute-accurate; live mode auto-scrolls smoothly; toggling live mode works.

### P2.4 — Time-block component
**Goal:** The block itself, all states.
**Build:** Rounded (`2xl`) glass block with 4px leading gradient stripe (primary tag), title (`body`),
time range (`mono-time`), optional secondary-tag chips. Height = duration. States: default · in_progress
(subtle accent edge) · completed (muted + check) · skipped (faded) · active/dragging (elevates `elev-xl`,
scale 1.05) · ghost (translucent preview) · conflict (critical soft glow / diagonal hint) · external
(read-only translucent).
**Done when:** every state renders from `TimeBlock` data and matches the spec in both themes.

### P2.5 — Render blocks from store (layout & overlap math)
**Goal:** Place real blocks on the grid.
**Build:** Subscribe to the day's blocks; compute top/height from times; lay out overlapping blocks
side-by-side (column packing) when "allow overlap" is set; memoized so unrelated state changes don't re-render.
**States:** empty day → `EmptyState`; loading → skeleton; many overlapping blocks. **Done when:** blocks
appear at correct positions/sizes, overlaps pack cleanly, updates are instant.

### P2.6 — Infinite bi-directional date paging
**Goal:** Swipe between days with zero latency.
**Build:** Horizontal pager; prefetch/render prev & next day before the swipe completes; recycle off-screen
days; update `ui.selectedDate`; honor deep-link `?date=`.
**Done when:** swiping days is seamless and lag-free; memory stays bounded.

### P2.7 — Pinch-to-zoom timeline controller
**Goal:** Scale the timeline density.
**Build:** Pinch gesture (Gesture Handler) scaling pixel-per-hour from dense 24h to expanded ~4h
"deep-work" view, keeping the focal time anchored; smooth, spring-damped; persists `ui.zoomLevel`.
**Done when:** zoom is fluid, grid + blocks stay aligned, focal point holds.

### P2.8 — Compact agenda view
**Goal:** A list alternative to the grid.
**Build:** `AgendaView` that strips empty gaps and lists only scheduled blocks chronologically with
temporal section headers; toggled from the header; shares the block component styling.
**States:** empty, dense day. **Done when:** toggling grid↔agenda animates smoothly; both edit the same data.

### P2.9 — Sticky blurred date-header strip
**Goal:** Persistent date context.
**Build:** Top strip with `backdrop-blur`, current day/week, a quick day-jump selector, agenda/live toggles;
stays pinned during vertical scroll; `z-20`.
**Done when:** header stays glassy and legible over scrolling colorful blocks; jump-to-date works.

### P2.10 — Animated "Zen" empty state
**Goal:** An inviting empty day.
**Build:** Drifting, gently animated gradient orbs (Reanimated/Skia) + a calm "Start planning" prompt
that opens the create sheet. Honors reduced-motion.
**Done when:** empty days feel intentional and premium, not blank; CTA works.

### P2.11 — Inline block expand / collapse
**Goal:** Progressive disclosure on the timeline.
**Build:** Tap a block to expand inline (spring), pushing neighbors aside to reveal description,
checklist, secondary tags, completion toggle; tap again to collapse.
**Done when:** expansion is smooth, neighbors reflow with spring, no layout pop.

### P2.12 — Swipe to complete / skip
**Goal:** Turn the timeline into an accountability tool.
**Build:** Swipe-right → completed (success haptic + check animation), swipe-left → skipped (faded);
updates `status`; feeds adherence analytics. Undo via toast.
**Done when:** swipes are satisfying, reversible, and persist; status reflected on the block.
