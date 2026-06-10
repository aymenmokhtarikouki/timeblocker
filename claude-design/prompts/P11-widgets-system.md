# Phase 11 · Widgets, Live Activities & System Integration

> Read `04_RN_CODE_RULES.md` **and `05_SIGNATURE_MOTION.md`** first.
> Persona: **Principal React Native / Expo Native Module Engineer**.
> Widgets: iOS WidgetKit + Android Glance via Expo config plugins (dev build required — not Expo Go).
> Live Activities: `expo-live-activities` or a native module. Dynamic Island: native Swift extension.
> In-app code is still React Native (`View`/`Text`/Reanimated). ⚠️ P11.8 needs a backend.
>
> 🎬 **Signature feel for this phase:** the premium identity must survive *outside* the app. The widget's
> circular progress ring fills in the active tag's gradient; the countdown **Morphs** each minute; the
> Live Activity / Dynamic Island bar grows smoothly and shifts toward the tag color as the block nears
> end. Widget surfaces are lit (subtle gradient + depth), never flat — they're a tiny Lucent, not a
> stripped-down list. (Widget OSes constrain animation — honor their limits, but make every allowed frame count.)

---

### P11.1 — "Now & Next" home-screen widget
**Goal:** Glanceable current/next block.
**Build:** Small/medium widget: current block with a circular progress ring in its tag gradient + time
remaining (hero `display` numerals), and a secondary "Next" preview. iOS WidgetKit + Android Glance.
**States:** active block, between blocks, empty day. **Done when:** widget renders live data and matches the theme.

### P11.2 — Interactive timeline widget
**Goal:** A larger glanceable schedule.
**Build:** Medium/large widget showing a scrollable/compact slice of the day's timeline with blocks
color-coded to tags.
**Done when:** the day reads clearly at widget scale in both themes.

### P11.3 — Live Activity / Dynamic Island + Android media notification
**Goal:** Real-time active-block tracking.
**Build:** iOS Live Activity + Dynamic Island with a gradient progress bar + remaining minutes; Android
media-style high-priority ongoing notification with the same info. Shifts toward the tag color as the block nears end.
**Done when:** the active block tracks live on the lock screen / island without opening the app.

### P11.4 — Lock-screen complications
**Goal:** Minimal glance.
**Build:** Monochrome lock-screen widgets/complications: current category icon + compact countdown.
**Done when:** complications are legible and on-brand in monochrome.

### P11.5 — Widget quick actions
**Goal:** Act without opening the app.
**Build:** Interactive buttons on widgets/Live Activity: Complete current, Skip to next, Pause routine —
wired through App Intents / Glance actions to the store + deep links.
**Done when:** each action updates state and reflects immediately in-app.

### P11.6 — Focus-mode integration
**Goal:** Align with OS focus.
**Build:** Optionally drive/react to system Focus (iOS Focus filters / Android DND): a deep-work block can
suggest enabling Focus; surface a "Focus active" indicator in-app.
**Done when:** entering a focus block integrates with OS focus where supported, gracefully degrading elsewhere.

### P11.7 — Universal share extension
**Goal:** Bring content in / send out.
**Build:** A share-sheet extension to quickly create a block from shared text/links, and share a block/day
summary out.
**Done when:** sharing into the app creates a sensible draft block; sharing out produces clean output.

### P11.8 — Cross-device hand-off  ⚠️ backend
**Goal:** Resume across devices.
**Build:** Sync the last active route/state so the user can resume on another device (needs the account
backend). Until backend exists, stub the interface and flag it.
**Done when:** state resumes on a second device (requires backend), or the UI is ready and clearly gated.
