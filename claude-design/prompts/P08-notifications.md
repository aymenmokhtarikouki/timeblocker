# Phase 8 · Notifications & Alarms

> Read `04_RN_CODE_RULES.md` **and `05_SIGNATURE_MOTION.md`** first — especially `04 §11–12`
> (expo-notifications / expo-haptics) and `05 §8` (haptics-as-feel map).
> Persona: **Principal React Native Mobile Engineer**.
> Notifications: `expo-notifications` only. Audio: `expo-av`. Haptics: `expo-haptics`.
> Settings UI: `View`/`Pressable`/`Switch` with Reanimated. No web Notification API.
> No browser audio APIs. All config stored in `BlockNotificationConfig` type.
>
> 🎬 **Signature feel for this phase:** even config is tactile. Pre-alarm chips **Ripple** on select;
> toggles flip with overshoot + `soft` haptic; the **sound picker previews play with a live animated
> waveform/level meter** and the fade-in is visualized as a rising bar; the persistent ongoing
> notification's progress animates. The permission primer **Blooms** in warmly. Nothing here is a plain list.

---

### P8.1 — Permission priming + scheduling service
**Goal:** Get permission gracefully and schedule reliably.
**Build:** A branded pre-permission explainer (don't trigger the OS prompt cold), then request. A
`lib/notifications.ts` service that schedules/cancels OS notifications for a block's start/end/pre-alarms,
reschedules on edit/move/delete, and rebuilds the schedule for upcoming recurrence occurrences. Handle
denied/limited permission states gracefully.
**Done when:** scheduling/cancelling works on device; editing a block updates its pending notifications.

### P8.2 — Start / end alerts (global + per-block)
**Goal:** Fire at block boundaries.
**Build:** Honor `notifyStart`/`notifyEnd`, inheriting `settings.defaultNotifications` unless overridden.
Notification deep-links to `/today?block=…`.
**Done when:** start/end alerts arrive on time and open the right block.

### P8.3 — Pre-alarms (stacked + wrap-up)
**Goal:** Help users context-switch.
**Build:** Schedule each entry in `preAlarmsMin` (e.g. 15 + 2 min before); a `wrapUpMin` "ending soon" alert
before block end. Copy is calm and specific.
**Done when:** multiple pre-alarms + wrap-up fire at the correct offsets.

### P8.4 — Rich media alarms, sound picker, fade-in
**Goal:** Premium sensory alerts.
**Build:** A curated soundscape library (minimalist chimes, singing bowls, urgent pulses) bundled in assets;
a sound picker with preview; progressive fade-in volume (`fadeInSec`); "silent push" option. Respect
`settings.soundsEnabled` + OS silent mode.
**Done when:** sounds preview and play on alarms; fade-in is smooth; silent option is truly silent.

### P8.5 — Haptic patterns per tag / block
**Goal:** Discreet tactile alerts.
**Build:** Map `HapticPattern` to vibration sequences; allow per-tag/per-block assignment; fire alongside
or instead of sound. Gated by `settings.hapticsEnabled`.
**Done when:** assigned patterns fire correctly and differ perceptibly.

### P8.6 — Persistent ongoing notification + progress
**Goal:** Glanceable current-block status.
**Build:** Optional non-dismissible ongoing notification (Android) / equivalent showing current block title,
remaining time, and a progress bar; updates as time passes; toggled by `persistentOngoing`.
**Done when:** the ongoing notification reflects the live block and clears when it ends.

### P8.7 — Notification settings screen
**Goal:** Central control.
**Build:** `/settings/notifications`: global defaults (`settings.defaultNotifications`), per-state toggles,
default sound/haptic, quiet hours, and permission status with a fix-it shortcut.
**Done when:** changing defaults affects new blocks; quiet hours suppress alerts; permission state is accurate.
