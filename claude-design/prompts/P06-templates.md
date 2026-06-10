# Phase 6 · Templates & Routines

> Read `04_RN_CODE_RULES.md` **and `05_SIGNATURE_MOTION.md`** first.
> Persona: **Senior React Native Engineer with an elite motion eye**.
> Template canvas: `ScrollView` or custom `Animated.View` mini-timeline. Drag-to-add blocks:
> Gesture Handler + Reanimated. Template cards: `FlatList`. Expo Router `/templates/[id]`.
> No web canvas, no HTML drag API, no framer-motion.
>
> 🎬 **Signature feel for this phase:** building a routine should feel like *molding clay* — blocks drag
> in 1:1 from the palette and **Settle** into place; the library **Cascades** in; applying a template
> shows a translucent **ghost preview** that breathes faintly before commit, then the blocks **Fly** in
> staggered. The "update all instances?" prompt **Blooms** in, never jumps.

---

### P6.1 — Template library management
**Goal:** Browse and manage saved routines.
**Build:** `/templates` grid of template cards (name, icon, block count, mini-preview); create / duplicate /
rename / delete; search. Card tap → routine canvas (P6.2).
**States:** empty (suggest starter routines), default. **Done when:** library CRUD persists; previews reflect real template blocks.

### P6.2 — Routine construction canvas
**Goal:** Build a routine from scratch.
**Build:** `/templates/[id]` editor: a vertical mini-timeline of `TemplateBlock`s with a palette of
quick-add blocks; drag to add/reorder/resize; per block choose **fixed** time or **relative** offset+duration
(`02_DATA_MODEL.md`). Template blocks styled as "ghosts" (lower opacity / hollow) to read as future.
**Done when:** routines build tactilely; fixed & relative timings save and re-open correctly.

### P6.3 — Save a day as a template
**Goal:** Capture an existing day.
**Build:** From Today's overflow menu: "Save day as template" → choose all or a selected cluster of blocks →
name + icon → creates a `Template` (converting absolute times to the chosen timing mode).
**Done when:** a real day becomes a reusable template that re-applies faithfully.

### P6.4 — Apply template (one-tap / drag / ghost preview)
**Goal:** Deploy a routine onto a date — a "wow" moment.
**Build:** `apply-template` sheet: pick a template; a **semi-transparent ghost preview** shows placement on
the day before commit; one-tap deploy or drag from a drawer onto the timeline. Creates a `TemplateInstance`
linking generated blocks (`source: 'template'`).
**Feel:** the ghost preview **breathes faintly** (so it reads as "not yet real") and follows the finger 1:1
when drag-placing; on commit, the ghosts **solidify and Fly** into place **staggered** (Cascade, each block
`index*40`), gradients fading in last, with a single `success` haptic when the set lands. Conflict states
glow softly, never alarm.
**States:** preview (breathing), placing (1:1), conflict-on-apply (reuse P3.7). **Done when:** applying
populates the day with the staggered solidify-and-Fly, links instances, and handles conflict calmly.

### P6.5 — Master linking + global-update prompt + local override
**Goal:** Keep applied routines in sync as habits evolve.
**Build:** Blocks stay linked to their master `Template` (+version). Editing the master shows an animated
prompt: "Update all future instances?" Editing a single instanced block marks it an **override** (recorded
in `TemplateInstance.overrides`) without breaking the link. Surface a subtle "part of routine" badge on linked blocks.
**Done when:** global edits propagate to future instances; single-day overrides persist independently.

### P6.6 — Routine versioning & snapshots
**Goal:** Safe template evolution.
**Build:** Bump `Template.version` on edit; keep prior snapshots so existing instances can stay on their
applied version; allow viewing/restoring a previous version.
**Done when:** old instances are unaffected by new edits unless explicitly updated; restore works.

### P6.7 — Template analytics comparison
**Goal:** Show how a routine performs.
**Build:** Per-template widget: planned vs executed adherence, average completion, streaks for its blocks
(uses Phase 9 data). Compare two periods.
**Done when:** the widget reflects real adherence data for that template's instances.
