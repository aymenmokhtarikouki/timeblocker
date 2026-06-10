# 03 · Screen Map & Information Architecture

The full navigation surface. Built with Expo Router (file-based). A persistent glass tab bar
holds the four primary destinations; everything else is a pushed screen, a bottom sheet, or a
modal. Tab bar hides on timeline scroll (decluttered canvas) and reappears on scroll-up.

## Primary tabs (glass bottom bar, `z-30`)
1. **Today** — the daily timeline canvas (default landing).
2. **Analytics** — bento insights dashboard.
3. **Templates** — routine library & builder.
4. **Settings** — preferences, data, security.

## Route tree
```
/(onboarding)            → first-run only (Phase 13)
  /welcome  /permissions  /sample-setup  /first-block

/(tabs)
  /today                 → Timeline canvas  [P2.*]
      ↳ sheet: create-block        [P3.1]
      ↳ sheet: edit-block          [P3.8]
      ↳ sheet: tag-picker          [P3.4]
      ↳ sheet: conflict-resolve    [P3.7]
      ↳ sheet: recurrence-editor   [P7.*]
      ↳ toggle: agenda view        [P2.8]
      ↳ toggle: live mode          [P2.3]
  /analytics             → Bento dashboard  [P9.1]
      ↳ /analytics/category/[id]   drill-down  [P9.4]
      ↳ /analytics/export          report builder  [P9.10]
  /templates             → Library  [P6.1]
      ↳ /templates/[id]            routine canvas  [P6.2]
      ↳ sheet: apply-template      [P6.4]
  /settings              → Dashboard  [P12.1]
      ↳ /settings/appearance       + live preview  [P12.2]
      ↳ /settings/general          time format, first day, defaults  [P12.3]
      ↳ /settings/notifications    [P8.7]
      ↳ /settings/tags             tag manager  [P5.1]
      ↳ /settings/sync             calendar connections  [P10.1]
      ↳ /settings/data             backup / export / E2EE  [P12.4-5]
      ↳ /settings/danger-zone      slide-to-confirm  [P12.6]
      ↳ /settings/activity-log     [P12.8]
```

## Global / system surfaces
- **FAB** on Today → opens create-block sheet.
- **Toast/banner** layer (`z-60`) for save/sync/conflict feedback.
- **Widgets** (home screen, lock screen) + **Live Activity / Dynamic Island** [P11.*].
- **Share extension** [P11.7].

## Screen-state checklist (apply per screen, part of Definition of Done)
Every screen must implement: **default · empty · loading (skeleton) · error · offline ·
long-content/overflow**. Timeline adds: **conflict** and **live** states. Sheets add a
**drag-to-dismiss** and a **keyboard-aware** state.

## Navigation rules
- Sheets stack over the current tab and keep it visible/blurred behind (context preserved).
- Drilldowns push with `springSmooth`; back-swipe enabled.
- Deep links: widgets/notifications open directly to `/today?date=…&block=…` or the relevant
  sheet. Cross-device hand-off (P11.8) resumes the last route.
