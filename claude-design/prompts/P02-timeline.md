# Phase 2 · Daily Timeline Canvas (the heart of the app)

> Read `04_RN_CODE_RULES.md` **and `05_SIGNATURE_MOTION.md`** first.
> Persona: **Senior React Native Engineer building the signature surface of the app**.
> Timeline is a `ScrollView` or virtualized `FlashList`. Blocks are `Animated.View` absolutely
> positioned. Gestures via `react-native-gesture-handler`. Animations via Reanimated 3.
> No `div`, no CSS positioning, no framer-motion. Compose from Phase 1 components. 120Hz-smooth.
>
> 🎬 **Elite-feel mandate:** the Today timeline is the screen reviewers will judge Lucent on — it must
> be the most beautiful, alive, tactile timeline on either store. The **now-line breathes**, the
> **active block breathes faintly**, blocks **Lift** on tap and **Settle** on drag, swipes are
> satisfying and reversible, the empty day **drifts** with ambient orbs. Whisper-faint watch-face
> markers — *never* a spreadsheet grid. If it looks like a calendar app, it's wrong.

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

### P2.3 — Current-time indicator + live auto-scroll (**The Now-pulse** — `05 §5`)
**Goal:** "Now" awareness — the single most *alive* element in the app.
**Build:** A horizontal line at the exact current minute with a soft accent glow and a small leading
node; ticks each minute (The Morph on the time label, no hard cut); "Live mode" keeps it centered via
gentle auto-scroll; tapping a "Now" pill re-centers.
**Feel:** the glow **breathes** — opacity `0.5↔1.0` on a ~2.4s ease-in-out loop (`usePulse`). Auto-scroll
in live mode glides on `springGentle` (never a linear scroll). Re-center fires a `soft` haptic. Under
Reduce Motion the pulse freezes to a soft steady glow.
**Done when:** position is minute-accurate; the now-line breathes (and freezes under Reduce Motion);
live mode auto-scrolls smoothly; the "Now" pill re-centers with a haptic.

### P2.4 — Time-block component (the hero object — all states, all lit)
**Goal:** The block itself, every state, as a lit material.
**Build:** Rounded (`2xl`) glass block with a **4px leading gradient stripe** (primary tag), title
(`body`), time range (`mono-time`), optional secondary-tag chips. Height = duration. Surface is lit
(faint inner glow + grain on large blocks), not a flat fill. States: default · in_progress (subtle
accent edge + a **barely-there scale breath** `1.0↔1.005`, the warmth of "now") · completed (muted +
drawn-on check) · skipped (faded) · active/dragging (elevates `elev-xl`, scale 1.05) · ghost
(translucent preview) · conflict (critical soft **glow breath** + diagonal hint) · external (read-only
translucent).
**Feel:** **The Lift** on tap (scale 0.98); completing draws the check on + scale-pops + `success`
haptic; the in-progress and conflict states carry their gentle breathing loops (frozen under Reduce
Motion). State changes cross-fade, never hard-swap.
**Done when:** every state renders from `TimeBlock` data, surfaces are lit (not flat), the active block
breathes, Lift + completion feel physical, correct in both themes.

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
**Goal:** An inviting empty day — the opposite of blank.
**Build:** 2–4 large, heavily-blurred **drifting gradient orbs** (Reanimated/Skia, `useDrift`,
independent 15–30s paths) over a faint grain, with a calm "Start planning" prompt that opens the create
sheet. A whisper of vignette frames it.
**Feel:** orbs drift, scale, and shift opacity slowly and independently; the CTA Lifts and Blooms the
create sheet. Under Reduce Motion the orbs **freeze** to their most beautiful composed frame (not gone).
**Done when:** empty days feel intentional, premium, and alive — never blank; orbs drift + freeze
correctly; CTA opens the sheet via The Bloom.

### P2.11 — Inline block expand / collapse (neighbor reflow)
**Goal:** Progressive disclosure on the timeline.
**Build:** Tap a block to expand inline, revealing description, checklist, secondary tags, completion
toggle; tap again to collapse.
**Feel:** expansion springs open (`springSmooth`) while neighbors **flow aside** via `Layout` springs —
one coordinated move, zero layout pop. Revealed contents **Cascade** in (stagger). Collapse reverses
faster. A `soft` haptic on expand.
**Done when:** expansion is smooth, neighbors reflow with spring (no pop), contents cascade in,
collapse is clean.

### P2.12 — Swipe to complete / skip
**Goal:** Turn the timeline into an accountability tool.
**Build:** Swipe-right → completed, swipe-left → skipped; updates `status`; feeds adherence analytics.
Undo via toast.
**Feel:** the block tracks the finger 1:1 with a color/icon reveal building under it as the swipe
crosses the threshold (rubber-band past it). Commit fires the matching haptic (`success` on complete,
`soft` on skip) at the exact landing frame; complete draws the check on and scale-pops; skip fades to
the skipped state. Released-before-threshold springs back. Undo toast slides in; undo **Dissolves** the
status change back.
**Done when:** swipes are 1:1 and satisfying, threshold reveal + haptics land correctly, reversible via
undo, and status persists on the block.
