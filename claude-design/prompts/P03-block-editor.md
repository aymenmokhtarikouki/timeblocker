# Phase 3 · Block Creation & Editing

> Read `04_RN_CODE_RULES.md` **and `05_SIGNATURE_MOTION.md`** first.
> Persona: **Senior React Native Engineer with an elite motion eye**.
> Sheet = `Animated.View` slide-up with Reanimated + `BlurView`. Inputs = `TextInput`, custom
> wheel-picker, `Pressable` rows. No `<form>`, no `<input type="time">`, no web primitives.
> The two-tap creation rule: fast, fluid, typing minimal.
>
> 🎬 **Elite-feel mandate:** creating a block is the app's most-repeated delight moment — it must feel
> like magic. The sheet **Blooms** up over a blurred timeline; orbs **Ripple** on select; the dial
> **detents** haptically; on save the block **Flies** to its slot and lands with a `success` haptic.
> Reuse the Phase 1 component motion — don't reinvent it. Invalid never shouts; it **wobbles**.

---

### P3.1 — New-block quick-creation sheet
**Goal:** The core "add a block" experience.
**Build:** `CreateBlockSheet` (from `Sheet`): hero title input (`body`/large), start/end via the
**time-dial** (P1.7) with live duration label, a horizontal scroll row of **category orbs** (P3.2),
collapsible notes, Save/Cancel. Tapping empty timeline space pre-fills start time + default duration
(`settings.defaultBlockMinutes`). Glass background keeps the timeline in context.
**States:** new, editing, invalid range, conflict banner (P3.7), keyboard-open.
**Done when:** a block is creatable in ≤2 deliberate taps; opens with springSmooth; both themes perfect.

### P3.2 — Category-orb selector
**Goal:** One-tap color-coding.
**Build:** `CategoryOrbSelector` rendering the user's tags as gradient orbs; select updates the draft
block's `primaryTagId`; selected orb scales + gains a glow ring (springSnappy); "+" opens tag manager.
**Done when:** selection is instant with tactile feedback; reflects real tags from the store.

### P3.3 — Smart duration calculation
**Goal:** Keep start/end/duration consistent.
**Build:** `useDurationCalculator`: editing duration updates end; editing end updates duration; end can
never precede start (gentle wobble + disabled save if invalid). Uses `lib/date.ts`.
**Done when:** all three fields stay in sync; invalid ranges are softly blocked, never with harsh errors.

### P3.4 — Tag picker (primary / secondary / client, multi-tag)
**Goal:** Rich tagging without clutter.
**Build:** A `tag-picker` sheet: search bar, pick one **primary** (drives color/icon) + multiple
**secondary** tags (chips), and an optional **client** tag. Secondary tags shown as pills in the
block's expanded view only.
**Done when:** multi-tag selection persists to `primaryTagId/secondaryTagIds/clientId`; search is responsive.

### P3.5 — Notes & sub-checklist field
**Goal:** Optional depth per block.
**Build:** Collapsible notes (`body-reg`) + an add-able `ChecklistItem` list with check toggles; lives in
the create/edit sheet and the expanded block view.
**Done when:** notes + checklist persist and round-trip; checking items updates the block.

### P3.6 — Quick-save + fly-to-timeline animation (**The Fly** — `05 §4`)
**Goal:** A satisfying, magical commit — the signature moment of the app.
**Build:** On save: the sheet Bloom-collapses while a ghost of the new block **travels from the sheet's
title position to its computed timeline slot** on `springBouncy`, scaling `0.8→1.0` and fading its
tag-gradient stripe in **last**; persists immediately to local storage. No data loss on interruption.
**Feel:** the FAB re-emerges as the sheet leaves; the block lands with a soft `success` haptic at the
exact settle frame and a one-shot glow bloom on arrival. Under Reduce Motion, the block cross-fades into
its slot (spatial logic preserved, travel removed).
**Done when:** the Fly reads clearly as "this block came from there and landed here", lands in the
right slot with the haptic, and degrades gracefully under Reduce Motion.

### P3.7 — Collision detection & resolution
**Goal:** Handle overlaps elegantly.
**Build:** On create/move into an occupied slot, show a non-intrusive in-sheet/banner warning offering:
**Allow overlap** (side-by-side packing), **Auto-shift** (push subsequent blocks forward), **Trim**
(shorten the prior block). A `conflict` sheet for complex cases. Reuse for gesture moves (Phase 4).
**Done when:** all three resolutions work correctly and update the timeline; warnings are calm, not alarming.

### P3.8 — Edit & delete existing block
**Goal:** Modify what exists.
**Build:** Tapping a block (or its menu) opens `edit-block` (same UI as create, pre-filled); Save patches
via `updateBlock`; Delete asks for confirm (toast undo). If block is templated/recurring, surface the
"this instance vs series" choice (links to P6.5 / P7.7).
**Done when:** edits/deletes persist; recurring/templated edits route to the right scope choice.

### P3.9 — Per-block notification & pre-alarm settings
**Goal:** Granular alerts at creation time.
**Build:** A collapsible section in the sheet editing `BlockNotificationConfig`: notify start/end,
pre-alarm chips (5/10/15/custom), wrap-up toggle, sound + haptic pickers, fade-in. Defaults inherit
`settings.defaultNotifications` with a clear "overridden" indicator. (Scheduling engine = Phase 8.)
**Done when:** config persists on the block and visibly diverges from defaults when overridden.
