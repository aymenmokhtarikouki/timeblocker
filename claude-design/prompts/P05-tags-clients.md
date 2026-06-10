# Phase 5 · Tags, Categories & Clients

> Read `04_RN_CODE_RULES.md` **and `05_SIGNATURE_MOTION.md`** first.
> Persona: **Senior React Native Engineer with an elite motion eye**.
> All screens: `View`/`Text`/`Pressable`/`FlatList`. Color picker: custom RN component (no web
> color-picker library). Icon picker: `FlatList` of `lucide-react-native` icons. Animations:
> Reanimated 3. Lives under Expo Router `/settings/tags`.
>
> 🎬 **Signature feel for this phase:** the gradient picker is a *delight object*, not a form — the
> live preview orb **morphs continuously** as values change and **Ripples** on selection. Tag lists
> **Cascade** in; reorder drags are 1:1 with The Settle; deleting a tag **Dissolves** it with neighbor
> reflow. Every orb, chip, and row has The Lift. Color is the star here — let it glow.

---

### P5.1 — Tag manager screen (CRUD)
**Goal:** Full tag lifecycle.
**Build:** `/settings/tags` listing all tags (orb + name + usage count), grouped by category; create,
rename, recolor, re-icon, archive/delete (with reassignment prompt if in use). Drag to reorder.
**States:** empty (no tags yet → starter suggestions), default, in-use-delete-warning.
**Done when:** tags CRUD persists to the store; deletion safely handles blocks that reference the tag.

### P5.2 — Color & gradient picker
**Goal:** Premium color assignment — the most delightful picker on either store.
**Build:** Picker offering the curated gradient library (P1.3) as selectable orbs **plus** custom HEX/P3
input with a live gradient (from/to) preview and contrast check. Writes a `ColorValue`.
**Feel:** a **large hero preview orb** sits above the palette and **morphs its gradient continuously**
as the from/to handles move (no flicker, real-time). Selecting a library orb performs **The Ripple** and
cross-fades the hero orb to the new gradient. Custom-color sliders/handles track 1:1 with `soft` detent
haptics at notable stops. The whole palette **Cascades** in on open.
**Done when:** both gradient-token and custom colors save and render identically across the app; the hero
orb morphs live and Ripples on selection.

### P5.3 — Icon library picker
**Goal:** Hundreds of consistent icons.
**Build:** Reuse `<IconPicker>` (P1.9): searchable, categorized lucide grid, lazy-loaded; selected icon
previews inside the tag orb live.
**Done when:** icon search/select is fast; chosen icon shows on the tag and on blocks using it.

### P5.4 — Categories (nesting tags)
**Goal:** Organize tags for power users.
**Build:** Create categories; assign/move tags into them (drag or multi-select); collapse/expand groups;
order persists. Analytics later rolls up by category.
**Done when:** tags nest under categories cleanly; uncategorized tags still work.

### P5.5 — Client tags + billable tracking
**Goal:** Freelancer/agency support.
**Build:** Mark a tag as a **client** (`isClientTag`) with optional `hourlyRate` + currency (`Client`).
Client tags get a distinct treatment in pickers. Foundation for billable totals (P9.10).
**Done when:** client tags save with rate/currency and are selectable as a block's `clientId`.

### P5.6 — Tag search & filter
**Goal:** Find/apply tags instantly even with dozens.
**Build:** A responsive search used in the tag picker and manager; filter by category/client; recent &
most-used surfaced first.
**Done when:** search is instant and ranks sensibly; filters combine correctly.
