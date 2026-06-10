# Phase 7 · Recurrence & Cycles

> Read `04_RN_CODE_RULES.md` **and `05_SIGNATURE_MOTION.md`** first.
> Persona: **Principal React Native Engineer with an elite motion eye**.
> Recurrence sheet: `Animated.View` slide-up (Reanimated) opened from Expo Router sheet route.
> Day toggles: row of `Pressable` circles. Mini-calendar: custom `View` grid. No web date
> pickers, no CSS grids. Logic: pure TypeScript in `src/lib/recurrence.ts`.
>
> 🎬 **Signature feel for this phase:** complex scheduling made *playful*. Day toggles **scale-pop** and
> fill with accent on tap (`springSnappy` + `soft` haptic); the mini-calendar preview **re-highlights with
> a gentle stagger** as the rule changes, so the user *sees* the engine think. The sheet **Blooms**;
> segmented end-conditions **slide**. Make a power-user feature feel effortless and alive.

---

### P7.1 — Recurrence rule engine + type
**Goal:** A correct, testable recurrence core.
**Build:** Implement `RecurrenceRule` expansion (RRULE-like): given a rule + date window, produce occurrence
dates for `daily/weekly/monthly/custom` incl. `interval`, `byWeekday`, `byMonthday`, and shift `cycle`
(N on / M off). Pure functions in `lib/recurrence.ts`. Generated blocks carry `source: 'recurrence'` + `recurrenceId`.
**Done when:** unit tests cover weekly, every-N-days, monthly 1st/15th, and 3-on/2-off cycles.

### P7.2 — Day-of-week repetition UI
**Goal:** The common case, beautifully.
**Build:** A horizontal row of circular day-initial toggles (M T W T F S S); honors `firstDayOfWeek`.
Writes `freq:'weekly'` + `byWeekday`.
**Feel:** tapping a day **scale-pops** it (`springSnappy`, slight overshoot) as its fill cross-fades to
the accent gradient and a `soft` haptic fires; deselect reverses. The selected set reads instantly.
**Done when:** selecting days updates the rule and the preview; the pop + haptic feel crisp and tactile.

### P7.3 — Custom cycle UI + preview mini-calendar
**Goal:** Make complex cycles understandable at a glance.
**Build:** Controls for "every N days / every other week / 1st & 15th / shift cycle". A mini-calendar
highlights the next month's computed occurrences live, validating the rule visually as the user edits.
**Feel:** when the rule changes, the highlighted occurrence cells **re-fill with a gentle stagger**
(Cascade across the month, `index*15`ms) rather than blinking all at once — the user watches the pattern
resolve. Stepper/segment changes animate their values (The Morph).
**Done when:** changing any parameter instantly updates the highlighted preview (with the staggered
re-highlight) to match the engine output.

### P7.4 — End conditions
**Goal:** Bound the repetition.
**Build:** Segmented choice: Never / Until a date (date picker) / After N occurrences (stepper). Writes `end`.
**Done when:** each end mode constrains generated occurrences correctly.

### P7.5 — Pause & resume / vacation mode
**Goal:** Suspend without deleting.
**Build:** Add `DateRange` pauses to a rule (e.g. Dec 20–Jan 2); paused ranges don't populate the timeline;
one-tap resume; a "paused" indicator on the rule. Manage from the block/series settings.
**Done when:** occurrences disappear inside pause ranges and reappear after, with no rule loss.

### P7.6 — Recurrence DST & timezone correctness
**Goal:** Times stay right across DST.
**Build:** Expand occurrences against `anchorTimezone` so an 8:00 AM block stays 8:00 local across DST shifts;
cover month-end edge cases. Add tests around DST boundaries.
**Done when:** DST-crossing recurrences render at the intended local time, verified by tests.

### P7.7 — Edit this instance vs whole series
**Goal:** Scope edits safely.
**Build:** Editing a recurring block prompts: "This instance only" (detaches/overrides that occurrence) vs
"This and future" (splits the rule) vs "All". Mirrors P6.5 semantics.
**Done when:** each scope produces the correct result without corrupting other occurrences.
