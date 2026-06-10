# Phase 15 · QA & Release

> Read `04_RN_CODE_RULES.md` first.
> Persona: **Principal React Native DevOps / QA Engineer**.
> Unit tests: Jest + `@testing-library/react-native`. E2E: Maestro or Detox (not Playwright/Cypress —
> those are web). CI: GitHub Actions with EAS Build. Visual regression: Storybook RN or Percy.
> Release: EAS Build + EAS Submit for App Store / Google Play.

---

### P15.1 — Unit tests (logic)
**Goal:** Prove the core math.
**Build:** Vitest/Jest for time calc, recurrence expansion, collision detection, adherence/analytics
aggregation, and store reducers. Target >90% on business-logic utilities.
**Done when:** logic suites pass and cover the engines from Phases 0/4/7/9.

### P15.2 — Component tests
**Goal:** Verify high-value UI behavior.
**Build:** React Native Testing Library tests for TimelineGrid, TimeBlock, CreateBlockSheet, BentoCard, tag
picker — interactions + expected updates, not implementation details.
**Done when:** component suites pass and catch interaction regressions.

### P15.3 — End-to-end flow tests
**Goal:** Validate critical journeys.
**Build:** Maestro/Detox flows: create a block, drag/resize across the timeline, apply a template, set a
recurrence, receive a notification (mocked), connect a calendar (mocked), wipe via Danger Zone. Include
latency simulation.
**Done when:** all critical paths pass on iOS + Android.

### P15.4 — Mock service layer
**Goal:** Deterministic external behavior.
**Build:** Mock calendar providers (Google/Outlook) for sync, conflict, and error scenarios so tests run
fast and offline.
**Done when:** sync tests run without real network and cover error states.

### P15.5 — CI pipeline
**Goal:** Quality gates on every change.
**Build:** GitHub Actions running lint, typecheck, unit + component tests on each PR; require green before
merge; cache for speed.
**Done when:** the pipeline blocks merges on any failure.

### P15.6 — Visual regression
**Goal:** Protect the aesthetic.
**Build:** Snapshot/visual diffing on core screens in both themes so CSS/layout changes can't silently break
the Dynamic-Etherealism look.
**Done when:** unintended visual changes are flagged in review.

### P15.7 — Release prep & store assets
**Goal:** Ship-ready build.
**Build:** App icons (adaptive + OLED), splash, store screenshots in-theme, EAS build profiles
(dev/preview/prod), versioning, privacy manifest, and a release checklist.
**Done when:** a production build is generatable with complete, on-brand store assets.
```

---

## 🎉 End of queue
When every box in `PROGRESS.md` is checked, Lucent is feature-complete to the
ultra-premium production bar. Do a final pass against `01_DESIGN_SYSTEM.md` §12 (production bar)
and the Definition of Done in `00_START_HERE.md`, then prepare the release (P15.7).
