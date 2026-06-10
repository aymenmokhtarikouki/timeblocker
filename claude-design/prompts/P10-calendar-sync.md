# Phase 10 · External Calendar Sync

> Read `04_RN_CODE_RULES.md` **and `05_SIGNATURE_MOTION.md`** first.
> Persona: **Principal React Native Engineer with an elite motion eye**.
> OAuth: `expo-auth-session`. Tokens: `expo-secure-store`. UI: `View`/`Pressable`/`FlatList`.
> Status animations: Reanimated 3. No web `fetch`-based OAuth flows, no browser localStorage.
> ⚠️ P10.2/10.6 need backend — confirm in `PROGRESS.md` first. Mock-first for UI prompts.
>
> 🎬 **Signature feel for this phase:** connection cards **Cascade** in and Lift; the live status dot
> **breathes** while syncing (`usePulse`) and cross-fades color on state change; connect/disconnect
> toggles flip with `soft` haptics; the global sync indicator pulses gently while working and settles
> when done. External blocks fade in distinct/translucent. Calm, ambient, never a nagging spinner.

---

### P10.1 — Connection hub UI
**Goal:** Where users link Google / Apple / Outlook.
**Build:** `/settings/sync`: a card per provider with a status dot/glow (active/syncing/error/paused),
last-sync time, and a tactile connect/disconnect switch. A "connecting" pulse animation on handshake.
**States:** none connected, connecting, active, error. **Done when:** the hub renders all states beautifully (mock data ok).

### P10.2 — OAuth2 auth flow  ⚠️ backend
**Goal:** Authorize a provider.
**Build:** OAuth2 (expo-auth-session) per provider, secure token storage, refresh handling; write a
`CalendarConnection`. Make the in-app return feel cohesive (no jarring browser bounce).
**Done when:** a real account connects and persists a connection (requires backend/credentials).

### P10.3 — Event-fetching service
**Goal:** Pull external events.
**Build:** Service fetching events for the visible window per connection, normalized into read-only
`TimeBlock`s with `externalRef` and `source:'external'`; pagination + incremental sync.
**Done when:** external events appear on the timeline window (mockable via MSW for now).

### P10.4 — External read-only block wrapper
**Goal:** Distinguish synced events.
**Build:** Style external blocks distinctly — softer/translucent, faint accent, a small "synced/read-only"
marker; not draggable/resizable.
**Done when:** external vs manual blocks are instantly distinguishable and external ones resist editing.

### P10.5 — Conflict detection + isolation toggle
**Goal:** Coexist with local blocks.
**Build:** Detect overlaps between external and local blocks; an `isolateConflicts` toggle per connection
choosing whether external events carve out/lock the timeline or just overlay transparently. Non-intrusive
conflict overlay (diagonal texture / soft border).
**Done when:** the toggle changes behavior correctly and conflicts read clearly without alarm.

### P10.6 — Bi-directional reconciliation  ⚠️ backend
**Goal:** Two-way sync.
**Build:** For `two_way` connections, push local edits out and reconcile incoming changes with a clear
last-write-wins (or merge) strategy and conflict surfacing; respect `direction`.
**Done when:** edits round-trip correctly without duplicates or loss (requires backend).

### P10.7 — Convert external event → time block
**Goal:** Adopt an external event.
**Build:** One tap converts a read-only external block into a full editable `TimeBlock` (add tags, notes,
checklist), keeping a reference to avoid re-import duplication.
**Done when:** converted events become first-class blocks and don't re-sync as duplicates.

### P10.8 — Sync-status global indicator
**Goal:** Ambient sync awareness.
**Build:** A subtle global indicator (in the date header / sync hub) showing syncing/synced/error, with a
tap-to-detail; uses `success/warning/critical` tokens sparingly.
**Done when:** status reflects real connection state and never nags.
