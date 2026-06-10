# Phase 9 · Analytics & Insights (Time Auditing)

> Read `04_RN_CODE_RULES.md` **and `05_SIGNATURE_MOTION.md`** first.
> Persona: **Senior React Native Data-Viz Engineer with an elite motion eye**.
> Charts: `@shopify/react-native-skia` (Canvas API — not SVG, not web chart libs like recharts).
> Layout: `View` bento grid with `ScrollView`. Animations: Reanimated 3. No `<svg>`, no D3,
> no recharts, no chart.js. Stats computed via pure TS functions in `src/lib/analytics.ts`.
>
> 🎬 **Signature feel for this phase:** this dashboard must look like an *award-winning* data story, not
> a business report. Cards **Cascade** in on mount; every chart **draws itself on** (arcs sweep, bars
> grow from baseline, lines trace, `springBouncy`); numbers **Morph/roll** to their value (never appear
> instantly); switching timeframe **cross-fades and re-animates** the data. Big confident Display
> numbers, thin elegant gradient-colored charts. Make people *want* to check their stats.

---

### P9.1 — Analytics bento dashboard
**Goal:** The insights hub — an award-winning data story.
**Build:** `/analytics` masonry of `BentoCard`s (varied sizes): total focus time, top categories, adherence,
streaks, trend. Cohesive gutters/radii; lit card surfaces (not flat).
**Feel:** cards **Cascade** in on mount (stagger `index*40`, FadeIn + 8px rise); each Lifts on press;
the hero figures **Morph/roll** to value. Scrolling carries gentle parallax on any ambient layer.
**States:** empty (not enough data → friendly prompt with drifting orbs), loading shimmer skeleton,
populated. **Done when:** the dashboard Cascades in beautifully, feels intentional and premium in both themes.

### P9.2 — Data-viz widgets (animated pie / bar)
**Goal:** Elegant charts that *perform*.
**Build:** Reusable Skia pie/donut + horizontal bar components, thin-lined, color-coded to tag gradients,
with tabular-num value labels.
**Feel:** charts **draw themselves on** — donut arcs **sweep** from 12 o'clock, bars **grow** from the
baseline, lines **trace** left-to-right, all on `springBouncy` with a slight per-segment stagger; value
labels **Morph** up to their number as the shape draws. Re-data (timeframe change) animates from the old
shape to the new (interpolated), never a hard redraw. Touch a segment → it lifts/highlights with a `soft` haptic.
**Done when:** charts draw-on smoothly, morph between datasets, map to tag colors, and read cleanly at a glance.

### P9.3 — Timeframe toggle (daily → yearly)
**Goal:** Fluid range switching.
**Build:** Swipe/segmented toggle Daily/Weekly/Monthly/Yearly; recomputes `TagStat[]` and redraws with zero
lag; a non-spinner "refreshing" state.
**Done when:** switching ranges instantly updates all widgets without jank.

### P9.4 — Category breakdown drill-down
**Goal:** High-level → detail.
**Build:** Tap a category to `/analytics/category/[id]`: rolls up category total then expands into per-tag
breakdown (e.g. Work 40h → Deep Work 25h, Meetings 15h). Uses category nesting (P5.4).
**Done when:** drill-down totals reconcile with the parent and animate in.

### P9.5 — Adherence score (completed vs missed)
**Goal:** Plan vs reality.
**Build:** Compute `AdherenceStat` (planned vs executed minutes → %); a daily/weekly score widget with a
gauge; lists completed vs skipped vs missed. Uses `status` from swipe check-offs (P2.12).
**Done when:** the score matches the underlying completion data and updates as blocks are checked off.

### P9.6 — Streak & habit tracking
**Goal:** Gentle gamification.
**Build:** Track per-tag `Streak` (current/best) for repeating blocks; a tasteful streak widget that
celebrates milestones (subtle, premium — no garish badges).
**Done when:** streaks increment/break correctly and the widget celebrates without clutter.

### P9.7 — Time-spent heatmap
**Goal:** Pattern visualization.
**Build:** A calendar/hour heatmap (Skia) showing intensity of time spent per day/hour, color-mapped to a
single accent ramp; tap a cell to see that day's breakdown.
**Done when:** the heatmap reflects real data and is readable in both themes.

### P9.8 — Monthly trends comparison
**Goal:** Progress over time.
**Build:** A wide trend card comparing this period vs last (focus time, adherence) with delta indicators
(`success`/`critical` tinting) and a sparkline.
**Done when:** deltas compute correctly and the trend reads instantly.

### P9.9 — Insight feed
**Goal:** Narrative takeaways.
**Build:** An auto-generated feed of plain-language insights ("You spent 30% more on Deep Work this week",
"Mornings are your most adhered-to blocks"), each as a small card.
**Done when:** insights are accurate, non-repetitive, and tasteful.

### P9.10 — Client filter + PDF/CSV export + custom data points
**Goal:** Billing-ready reports.
**Build:** `/analytics/export`: filter the whole dashboard by a client tag; generate clean PDF/CSV with
selectable fields (hide notes/secondary tags if desired), billable totals from client `hourlyRate`; share
via the OS share sheet.
**Done when:** filtered exports produce accurate, well-formatted PDF/CSV with correct billable math.
