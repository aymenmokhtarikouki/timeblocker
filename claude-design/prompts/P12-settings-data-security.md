# Phase 12 · Settings, Data, Backup & Security

> Read `04_RN_CODE_RULES.md` **and `05_SIGNATURE_MOTION.md`** first.
> Persona: **Senior React Native + Security-minded Engineer with an elite motion eye**.
> Settings screens: Expo Router file-based routes under `/settings/*`. Lists: `SectionList` or `FlatList`.
> Secure storage: `expo-secure-store`. File export/share: `expo-sharing` + `expo-file-system`.
> Encryption: `expo-crypto`. No web `localStorage`, no `Blob` API, no browser file pickers.
>
> 🎬 **Signature feel for this phase:** settings should feel *prestigious and calm*, never utilitarian.
> Rows **Cascade** in and Lift; nested routes slide with spatial continuity (push/pop, The Bloom-class);
> the appearance **live preview mini-timeline recolors in real time** as options change; the security
> **shield badge glows/breathes** when E2EE is on; the Danger Zone "slide to confirm" track fills under
> the thumb 1:1 with mounting haptic intensity and a final `heavy` thud at commit. Toggles flip with `soft` haptics.

---

### P12.1 — Settings dashboard
**Goal:** The settings home.
**Build:** A bento/nested menu grouped Appearance · General · Notifications · Tags · Sync · Data · Account;
slide-in transitions keep the user grounded; each row has icon + value preview.
**Done when:** all groups navigate with springSmooth; layout is premium in both themes.

### P12.2 — Appearance settings + live preview
**Goal:** Deep theming without overwhelm.
**Build:** `/settings/appearance`: theme (system/light/dark), accent color, optional muted background; a
**live mini-timeline preview** updates instantly as the user changes options (WYSIWYG).
**Done when:** changes apply app-wide instantly and the preview mirrors them exactly.

### P12.3 — Time format / first-day / default behaviors
**Goal:** Core preferences.
**Build:** `/settings/general`: 12h/24h, first day of week, default block duration, snap minutes, default
notification behavior. Writes to `Settings`; everything reacts live.
**Done when:** changing each setting visibly affects the timeline/create flow.

### P12.4 — Backup (cloud) + manual JSON/CSV export  ⚠️ cloud needs backend
**Goal:** Don't lose data.
**Build:** Manual export/import of full data as JSON + CSV (share sheet / file). Scheduled cloud backup to
Drive/iCloud behind the account/backend (gate cleanly until available). Show last-backup time.
**Done when:** local JSON/CSV export+import round-trips perfectly; cloud path is built/gated.

### P12.5 — End-to-end encryption + security badge
**Goal:** Visible data safety.
**Build:** Optional E2EE for backups/synced data (`e2eeEnabled`); a subtly glowing shield badge when active;
explain in plain language. Key handling documented.
**Done when:** enabling E2EE encrypts the relevant data and the badge reflects status.

### P12.6 — Danger zone (slide-to-confirm destruction)
**Goal:** Safe destructive actions.
**Build:** `/settings/danger-zone`: wipe all data / delete account, presented calmly with an embossed
"slide to confirm" gesture (not a one-tap button) and a final summary of what's removed. Calls `resetAll`.
**Done when:** destruction requires the intentional slide and is irreversible-with-warning; nothing deletes by accident.

### P12.7 — Privacy-first telemetry (opt-in)
**Goal:** Respectful analytics.
**Build:** Opt-in only (`telemetryOptIn` default off); a minimal, local-first event wrapper with a clear
toggle and plain explanation of what's collected (and what never is).
**Done when:** telemetry is off by default and fully disabled when off.

### P12.8 — Audit / activity log
**Goal:** Transparency.
**Build:** `/settings/activity-log`: a chronological log of meaningful actions (created/edited/deleted/synced),
searchable, stored locally.
**Done when:** actions appear in the log with timestamps; search works.

### P12.9 — Secure-offline-mode indicator
**Goal:** Reassure when offline.
**Build:** A subtle indicator showing the app is fully functional offline and data is local + safe; appears
when network is unavailable.
**Done when:** the indicator shows/hides with connectivity and reads calm, not alarming.
