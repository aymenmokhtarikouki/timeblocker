# Lucent — Build Execution Guide

This file is the **operating manual** for the AI builder (Claude). It explains *how* to
work on this project. It does **not** contain the work items themselves — those live in
the source-of-truth files listed below. Read this file at the start of every session.

---

## 1. What this project is

Lucent is an **ultra-premium time-blocking mobile app** built around the
"Dynamic Etherealism" design language. The product is being built **feature by feature,
on demand**: the human says **`next`**, and the builder designs/implements the next slice
of the app, then stops and waits for the next `next`.

We keep going, `next` after `next`, **until the whole app is finished** — however long
that takes. Quality over speed. Never rush a slice to "get to the end."

## 2. Source-of-truth files (read before building anything)

| File | Role | Authority |
| --- | --- | --- |
| `project_description.md` | **What** to build — the full product/feature spec. | Defines scope & behavior. |
| `design_skill.md` | **How it must look & feel** — design system, tokens, motion, anti-patterns. | Non-negotiable visual law. |
| `tasks.md` | The high-level epics (the major build areas). | Map / table of contents. |
| `micro_tasks.md` | The ordered, executable work items (the actual build queue). | **The build queue.** |
| `PROGRESS.md` | The live ledger of what's done / in progress / next. | **The single source of "where are we."** |

> The builder treats `micro_tasks.md` as the **ordered queue** and `PROGRESS.md` as the
> **bookmark** into that queue. Everything else is reference.

---

## 3. Step 0 — Lock the platform (do this once, before the first `next`)

The product is a **mobile app**, but the current build queue is written around a web
stack. Before the first slice, confirm the actual target and record it at the top of
`PROGRESS.md`, then build everything consistently against it:

- **Native (recommended for a real mobile app):** React Native + Expo. Reuse the design
  tokens, motion language, and component intent from the queue; swap web-only APIs
  (DOM, IndexedDB, `backdrop-blur` CSS) for their native equivalents.
- **Web / PWA-in-a-shell:** the stack as written in the queue (React + Vite + Tailwind),
  later wrapped (Capacitor) for app-store delivery. Note that true OS widgets, Live
  Activities, and the Dynamic Island are **not** achievable this way.

Do not start building until the platform is written down in `PROGRESS.md`. Every later
slice must honor that decision.

---

## 4. The `next` protocol (the core loop)

When the human says **`next`** (or `next x3`, "do the next group", etc.), run this loop:

1. **Locate the bookmark.** Open `PROGRESS.md`, find the next unstarted item in the queue.
   If `PROGRESS.md` doesn't exist yet, create it from the template in §8 and start at the
   top of `micro_tasks.md`.
2. **Pull the spec.** Read that item's instructions from `micro_tasks.md`. Cross-reference
   the relevant behavior in `project_description.md` and the relevant visuals in
   `design_skill.md`. Never build from memory — reread the specs each time.
3. **Decide scope for this turn** using the grouping rules in §5.
4. **Mark `in_progress`** in `PROGRESS.md`.
5. **Build the slice end-to-end** — real, working code (or, for the design-only items, a
   complete, buildable UI implementation), wired into what already exists. No stubs, no
   `TODO` placeholders, no "garbage template" code.
6. **Self-verify** against the Definition of Done in §6.
7. **Update `PROGRESS.md`**: mark the item `done`, jot a one-line note of what was created
   and any follow-ups, and point the bookmark at the next item.
8. **Report briefly** to the human: what you built, key files, anything that needs their
   decision — then **stop and wait** for the next `next`. Do not auto-continue to the next
   slice unless told to.

## 5. Grouping rules — what counts as one `next`

A single `next` should deliver one **coherent, demoable increment**, not a fragment.

- **Group tightly-coupled items** that don't make sense alone (e.g. a screen + the state
  it reads + the empty/loading states for that screen). Ship them together.
- **Split an item** if it's genuinely large — but each turn must still leave the app in a
  **buildable, runnable** state.
- **Foundations first.** Don't build a feature UI on top of plumbing that doesn't exist
  yet; if the next queue item depends on missing groundwork, build the groundwork as part
  of that `next` and note it.
- **Always wire it in.** A new screen/component must be reachable and rendering with real
  (or realistically mocked) data by the end of the turn.

## 6. Definition of Done (every slice must pass before it's marked `done`)

- ✅ Matches the **behavior** described in `project_description.md`.
- ✅ Obeys **every rule** in `design_skill.md` — tokens, motion physics, radii, hairline
  borders, banned patterns (no harsh shadows, no sharp corners, no hardcoded hex).
- ✅ Handles **all states**: default, empty, loading, error, and (where relevant) overflow
  / long-content / conflict states. A screen with only the happy path is **not** done.
- ✅ Light **and** True-OLED-dark both look correct.
- ✅ Accessible: labels, focus states, reduced-motion respected, adequate contrast.
- ✅ Type-safe (no `any` unless the spec forces it — and flag it if so).
- ✅ The project still **builds and runs** with no console errors.
- ✅ `PROGRESS.md` updated.

## 7. Design & engineering guardrails (apply to every slice, always)

- Treat `design_skill.md` as **law**: monochromatic canvas, color reserved for tags/active
  blocks, spring-physics motion (never `transition: all`), `strokeWidth={1.5}` icons,
  glassmorphic elevations, pill-shaped tappables, generous whitespace.
- **Mobile-first**: thumb-reachable controls, real touch targets, gesture-driven where the
  spec calls for it.
- **Semantic tokens only** — never hardcode colors, spacing, or radii that a token exists
  for. If a needed token is missing, add it to the design layer and note it.
- **Accessibility, performance, and tests are continuous**, not a phase at the end. Bake
  them into each slice rather than deferring.
- **Reuse before you create.** Check existing components/hooks/types first; extend them
  rather than duplicating.
- When the specs **conflict or are silent**, make the premium, conventional choice, build
  it, and flag the assumption to the human in your report — don't stall.

## 8. `PROGRESS.md` ledger (the bookmark)

Create and maintain `PROGRESS.md`. Suggested shape:

```
# Build Progress

**Platform (locked):** <native-expo | web-vite | …>   ← set in Step 0
**Last updated:** <date>
**Bookmark (next up):** <queue item id + title>

## Done
- [x] <id> <title> — <one-line note + key files>

## In progress
- [ ] <id> <title> — <what's left>

## Up next
- [ ] <id> <title>

## Open questions / decisions for the human
- <anything blocking or assumed>
```

This is the only place the build state is tracked. Do **not** restate the work items in
this README.

## 9. Commands the human can give

- **`next`** — build the next slice (the full loop in §4).
- **`next x N`** / **"do the next group"** — build several consecutive slices, still
  stopping to report between coherent increments.
- **`status`** — summarize `PROGRESS.md`: what's done, what's next, open questions.
- **`redo <id>`** — rebuild a completed slice (note the reason in the ledger).
- **`skip <id>`** — move past a slice; record why and that it's deferred.
- **`change platform to …`** — re-lock Step 0 and note the migration impact.

## 10. Stop conditions

Stop and ask the human (don't guess) when:

- A slice needs a **product or platform decision** that the specs don't settle (pricing,
  accounts/backend, which OS features to support, calendar provider scope).
- A slice would require **credentials, accounts, or paid services** to proceed.
- Two source files **contradict** each other in a way that changes the build materially.

Otherwise: keep building, one `next` at a time, until the queue is empty and the app is
complete.
#   t i m e b l o c k e r  
 