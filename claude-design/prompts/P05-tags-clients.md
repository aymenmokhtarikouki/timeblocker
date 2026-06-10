# Phase 5 · Tags, Categories & Clients

> Read `04_RN_CODE_RULES.md` first.
> Persona: **Senior React Native Engineer**.
> All screens: `View`/`Text`/`Pressable`/`FlatList`. Color picker: custom RN component (no web
> color-picker library). Icon picker: `FlatList` of `lucide-react-native` icons. Animations:
> Reanimated 3. Lives under Expo Router `/settings/tags`.

---

### P5.1 — Tag manager screen (CRUD)
**Goal:** Full tag lifecycle.
**Build:** `/settings/tags` listing all tags (orb + name + usage count), grouped by category; create,
rename, recolor, re-icon, archive/delete (with reassignment prompt if in use). Drag to reorder.
**States:** empty (no tags yet → starter suggestions), default, in-use-delete-warning.
**Done when:** tags CRUD persists to the store; deletion safely handles blocks that reference the tag.

### P5.2 — Color & gradient picker
**Goal:** Premium color assignment.
**Build:** Picker offering the curated gradient library (P1.3) as selectable orbs **plus** custom HEX/P3
input with a live gradient (from/to) preview and contrast check. Writes a `ColorValue`.
**Done when:** both gradient-token and custom colors save and render identically across the app.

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
