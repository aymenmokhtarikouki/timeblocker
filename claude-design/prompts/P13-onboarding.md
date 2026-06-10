# Phase 13 · Onboarding & First-Run

> Read `04_RN_CODE_RULES.md` first.
> Persona: **Senior React Native Engineer**.
> Onboarding: Expo Router `/(onboarding)` group. Swipe pages: `FlatList` horizontal paginated or
> Reanimated-driven `Animated.View` carousel. Permission prompts: `expo-notifications` +
> `expo-calendar` request APIs. No web slide libraries (Swiper.js, etc.), no HTML carousels.

---

### P13.1 — Onboarding flow
**Goal:** Communicate the value beautifully.
**Build:** 3–4 swipeable screens with the Dynamic-Etherealism aesthetic (drifting orbs, hero type, spring
page transitions): the philosophy of time-blocking, tags, routines, insights. Progress dots, Skip, Get Started.
**States:** per-slide, last-slide CTA. **Done when:** the flow feels premium and ends at first setup.

### P13.2 — Permission-priming sequence
**Goal:** Earn permissions, don't demand them.
**Build:** Branded explainer cards before each OS prompt (notifications, then optionally calendar) explaining
the benefit; trigger the real prompt only on opt-in; gracefully handle decline (feature still usable).
**Done when:** OS prompts only appear after the in-app explainer; declines don't break the app.

### P13.3 — Sample data & starter templates
**Goal:** Never start on an empty void.
**Build:** Offer to seed a few example tags + a starter routine (e.g. "Morning Routine") and an example
day the user can keep or clear. Clearly marked as samples.
**Done when:** accepting seeds tasteful sample data; declining leaves a clean Zen empty state.

### P13.4 — Guided first-block creation
**Goal:** Teach by doing.
**Build:** A gentle coachmark/spotlight guiding the user to tap the timeline → create their first block via
the sheet (P3.1), celebrating completion with a subtle haptic + animation.
**Done when:** a first-time user creates one block guided end-to-end, then lands on a populated Today.
