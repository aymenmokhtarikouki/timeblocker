# design.md — Lucent

> **Lucent** · *softly glowing, luminous, clear.* The luminous way to design your day.

> **North star:** Build the most beautiful time-blocking app on either store. Every screen
> should feel like a calm, living canvas — ultra-premium, modern, effortless, and quietly
> stunning. If a screen looks like a spreadsheet, a form, or a generic template, it is wrong.

This is a **standalone design brief**. It contains everything needed to design Lucent to
a flagship, 2026-grade standard — no other file required. Target: a **native mobile app**
(iOS + Android), portrait-first.

---

## 1. The product

Lucent lets people design their day as visual time blocks on a daily timeline — create,
drag, tag, and analyze how their time is actually spent. It is a premium lifestyle-productivity
app for focused professionals, freelancers, and anyone who wants their schedule to feel like
a serene personal space rather than a chore.

**The feeling we are selling:** calm, control, clarity, and a little bit of delight. Opening
the app should lower the user's heart rate, not raise it.

---

## 2. Expected result (the quality bar)

The output must read as **flagship, App-Store-feature-worthy** design. Concretely:

- **Ultra-premium** — the restraint and polish of Apple's own apps; nothing cheap, busy, or generic.
- **Modern** — 2026 aesthetics: glassmorphism, soft depth, fluid spring motion, big confident type.
- **Stunning** — at least one "wow" moment per screen (a gradient, a transition, a piece of data viz).
- **Minimal** — generous whitespace, almost no chrome, color used sparingly and intentionally.
- **Cohesive** — every screen unmistakably the same family; one design language, zero drift.
- **Tactile** — everything responds to touch with physical, spring-based motion and subtle haptics.

If a reviewer wouldn't screenshot it for a design gallery, raise the bar.

---

## 3. The aesthetic — "Dynamic Etherealism"

A fluid, living interface built on three ideas: **spatial depth**, **ambient calm**, and
**extreme minimalism**. The structural skeleton is monochrome and quiet; the user's schedule —
their colorful time blocks — is the only thing allowed to be vibrant. Surfaces float on soft,
diffuse light. Frosted glass lets color bleed gently between layers. Motion is physical and
unhurried, never mechanical.

**Mood words:** ethereal · serene · precise · weightless · confident · warm-minimal · OLED-deep.

---

## 4. Core principles

1. **Content is the interface.** Define structure with type weight, scale, and negative space —
   not boxes, borders, or dividers.
2. **Color is precious.** The frame is greyscale; vibrant gradient color is reserved for tags,
   the active block, and the single most important action on screen.
3. **Depth, never flat — and never harsh.** Layered Z, ultra-soft shadows, frosted glass.
   No hard black borders, no heavy drop shadows, no sharp 90° corners.
4. **Two-tap creation.** Designing a day should feel like molding clay: gestures and smart
   defaults first, typing as a last resort.
5. **Everything springs.** No linear, mechanical easing anywhere. Motion is physics-based and cohesive.

---

## 5. Platform & frames

Design mobile portrait frames first:
- **iPhone** 393 × 852 (and verify 430 × 932).
- **Android** 412 × 915.
- Respect safe areas, notches, the Dynamic Island, and home indicators.
- Also deliver: home-screen **widgets** (small/medium/large) and a **Lock-Screen / Live Activity**.

---

## 6. Color system

Monochrome skeleton + two full themes. Light mode never uses pure white for the canvas; dark
mode is **True OLED black** for battery and edge-to-edge depth.

| Token | Light (Pearl) | Dark (True OLED) | Use |
| --- | --- | --- | --- |
| Canvas | `#FBFBFD` | `#000000` | Base layer behind everything. |
| Surface | `#FFFFFF` | `#0E0E11` | Default blocks, resting cards. |
| Elevated | `#F3F3F6` | `#1A1A1E` | Sheets, floating bars, modals. |
| Text primary | `#111113` | `#FFFFFF` | Titles, key numbers. |
| Text secondary | `#86868B` | `#9898A0` | Times, captions, metadata. |
| Text tertiary | `#B0B0B6` | `#6A6A72` | Hints, placeholders, disabled. |
| Hairline | `rgba(0,0,0,0.06)` | `rgba(255,255,255,0.08)` | 0.5px separators only. |
| Accent | `#4F46E5` | `#6366F1` | Active states, current-time line, primary CTA. |
| Success | `#34C759` | `#30D158` | Completed, positive trend. |
| Critical | `#FF453A` | `#FF453A` | Destructive, conflict glow. |
| Glass fill | `rgba(255,255,255,0.6)` | `rgba(20,20,24,0.55)` | Frosted layer behind blur. |

---

## 7. The "Vibrant Orb" gradient library

Tags and active blocks use smooth two-stop gradients (135°), not flat colors. P3 on capable
displays, sRGB fallback. Applied as: a **4px leading accent stripe** on a block · a **10%
opacity background wash** · or a **glowing orb** icon. Users may also pick custom HEX/P3.

| Name | Stops | Meaning |
| --- | --- | --- |
| Deep Work | `#4F46E5 → #9333EA` | Focus / deep work |
| Health | `#10B981 → #0D9488` | Fitness / wellbeing |
| Urgent | `#F97316 → #E11D48` | Admin / urgent |
| Social | `#3B82F6 → #06B6D4` | Meetings / social |
| Rest | `#475569 → #1E293B` | Evening / rest |
| Creative | `#EC4899 → #8B5CF6` | Personal / creative |
| Finance | `#FACC15 → #F59E0B` | Money / errands |

---

## 8. Typography

Variable geometric sans-serif — **Inter, Geist, or SF Pro**. Premium feeling comes from weight
contrast and precise tracking, not decorative fonts. Use tabular figures for all times so
numbers never jitter. Scales with OS text-size settings.

| Style | Size | Weight | Tracking | Use |
| --- | --- | --- | --- | --- |
| Display | 48–64 | 300 Light | −0.03em | Live countdown, hero dashboard numbers. |
| H1 | 28 | 700 Bold | −0.02em | Screen titles: Today, Analytics, Settings. |
| H2 | 20 | 600 | −0.01em | Section + sheet headers. |
| Body | 16 | 600 | 0 | Block titles. |
| Body-reg | 15 | 400 | 0 | Descriptions, paragraphs. |
| Label | 11–12 | 600 | +0.06em, UPPERCASE | Tag / duration micro-labels. |
| Mono-time | 13 | 500 | tabular | Timestamps on the grid. |

---

## 9. Space, grid & radii

- **4pt spacing scale:** 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.
- Screen gutters **20**. Bento gutters **12**. Sheet padding **24**. Whitespace is generous and intentional.
- **Radii:** cards/blocks 28–32 (`2xl`/`3xl`); sheets 32 on top corners only; buttons/chips fully
  rounded (pill). **Sharp corners are forbidden.**
- **Bento layout:** analytics and settings use an asymmetric, masonry "Bento-box" grid — mixed
  card sizes (large wide cards beside small squares), balanced and intentional.
- **Touch targets:** minimum 44 × 44.

---

## 10. Depth, glass & shadow

- **Glass:** sheets, sticky headers, the tab bar, and floating bars use a heavy frosted blur
  (24–40) over a translucent fill, so colorful blocks softly bleed through the chrome.
- **Shadows:** ultra-diffuse and wide, simulating ambient light — e.g. `0 20px 40px rgba(0,0,0,0.05)`.
  Never the harsh default drop-shadow look.
- **Borders:** only 0.5px hairlines in the subtle token. No hard `#000`/`#FFF` lines.
- **Z-order:** canvas → timeline & blocks → sticky header → floating bars/FAB → bottom sheets (with
  blurred backdrop) → toasts.

---

## 11. Motion & micro-interactions

Physics-based spring motion only. Suggested feel:
- **Smooth** (sheets, layout, navigation): gentle, settled.
- **Snappy** (toggles, taps, segments): quick, crisp.
- **Bouncy** (a new block flying to the timeline, a celebration): lively, with a little overshoot.
- **Press:** every tappable scales to ~0.97 with a spring.
- **Sheets:** rise from the bottom; the backdrop blurs and fades in together.
- **Haptics:** a soft click on snap, a gentle thud on an invalid move, a warm pulse on completion.
- Respect **Reduce Motion**: replace large springs with quick, tasteful fades.

---

## 12. Iconography & imagery

- Line icons, consistent **1.5px stroke**, monochrome (primary/secondary text colors) — except a
  tag's own gradient orb.
- No stock photography. The only "imagery" is **ambient gradient orbs** that drift slowly behind
  empty states and onboarding, and a subtle time-of-day ambient background (warmer in the evening).

---

## 13. Component language

- **Buttons / pills** — fully rounded, springy press. Primary = accent fill; secondary = ghost;
  tertiary = glass; destructive = critical. Clear loading and disabled states.
- **Bottom sheets** — frosted glass, rounded top, a small grab handle, drag-to-dismiss, blurred backdrop.
- **Bento cards** — soft surface, big radius, ultra-soft shadow, lots of padding; lift slightly on press.
- **Time block** — rounded glass block with a 4px gradient stripe (its tag), bold title, mono time,
  optional secondary-tag chips. States: default · in-progress (accent edge) · completed (muted + check)
  · skipped (faded) · dragging (lifted, scaled, shadowed) · conflict (soft red glow) · external (translucent, read-only).
- **Chips / badges** — pill, uppercase label, optional orb; selectable and removable variants.
- **Inputs** — oversized title field; an analog-feeling time dial/wheel for start/end; fluid sliders;
  tactile toggles and segmented controls. Invalid input = a gentle wobble, never a harsh red error.
- **Tab bar** — frosted glass, four destinations (Today · Analytics · Templates · Settings), springy
  active state; hides on timeline scroll-down, returns on scroll-up.

---

## 14. Screen-by-screen art direction

**Today (the hero).** A clean 24-hour vertical timeline. Hour and 15-min markers are whisper-faint
hairlines — like a luxury watch face, never a grid of a spreadsheet. A glowing accent "now" line
pulses softly and stays in view in live mode. Blocks float just above the canvas with their tag
gradient. A frosted date header floats on top; a glass FAB sits bottom-right. Empty days are not
blank — slow-drifting gradient orbs and a calm "Start planning" invitation fill the space.

**Create / Edit block sheet.** Rises from the bottom over a blurred timeline. The title field is the
hero — large and light. Start/end via a tactile dial with a live duration label. A horizontal row of
glowing category orbs to color-code in one tap. On save, the sheet collapses while the new block
**flies** to its slot on the timeline.

**Analytics.** A stunning Bento dashboard. Mixed card sizes: a big weekly-trend card beside small
streak squares, an adherence gauge, a category breakdown. Charts are thin-lined, elegant, color-coded
to tag gradients, and animate in. Big confident numbers in Display weight. Never looks like a business dashboard.

**Templates.** A creative workshop, not a settings list. A library of routine cards with mini-previews;
a builder canvas where blocks are dragged in like clay. Template blocks read as "ghosts" of future days
(lower opacity, hollow fill).

**Tags & clients.** A delightful manager: gradient orbs, a premium color/gradient picker with live
preview, a searchable icon library, nesting into categories, and special client tags for billable time.

**Settings.** Prestigious and calm. Grouped, with a live theme preview that recolors a mini-timeline as
you change options. The Danger Zone is handled with care — a "slide to confirm" gesture, never an
accidental tap. A softly glowing shield badge signals encryption is on.

**Onboarding.** 3–4 swipeable screens with drifting orbs and big hero type, setting the premium tone in
the first 10 seconds. Permissions are explained beautifully before the OS prompt appears.

**Widgets & Live Activity.** A "Now & Next" widget with a circular progress ring in the active tag's
gradient and a live countdown. A Live Activity / Dynamic Island showing a gradient progress bar and
remaining minutes — the premium identity reaching the lock screen.

**Every screen ships its full set of states:** default · empty · loading (elegant shimmer skeletons,
never a raw spinner) · error (calm, recoverable) · offline.

---

## 15. Accessibility & inclusivity

- Full **light + True-OLED-dark + high-contrast** themes.
- Minimum 4.5:1 text contrast; add a shape/pattern as a second identifier so tags aren't color-only.
- Scales cleanly with system text size; honors Reduce Motion.
- Everything has a clear, descriptive label for assistive tech.

---

## 16. Do & don't

**Do:** vast whitespace · faint hairlines · soft diffuse shadows · frosted glass · gradient color only
on tags/active/CTA · spring motion · big confident type · tabular numbers · rounded everything.

**Don't:** hard black/white borders · heavy default drop shadows · sharp corners · pure-white light
canvas · dense, cramped layouts · color everywhere · flat mechanical motion · raw loading spinners ·
stock photos · anything that reads as a spreadsheet, a form, or a generic UI-kit template.

---

## 17. Master prompt (paste into your design tool)

> Design a flagship, ultra-premium 2026 mobile app called **Lucent** — a time-blocking app
> where users plan their day as colorful blocks on a serene 24-hour timeline. Aesthetic:
> "Dynamic Etherealism" — extreme minimalism, frosted glassmorphism, soft ambient depth, and
> fluid spring motion. Monochrome skeleton (Pearl `#FBFBFD` light / True-OLED `#000000` dark) with
> color reserved exclusively for tag gradients, the active block, and the primary action. Faint
> 0.5px hairlines, ultra-soft diffuse shadows, rounded 28–32px cards, fully-pill buttons, generous
> whitespace, and confident variable geometric type (Inter/SF Pro) with tabular numbers. Tags use
> two-stop 135° gradients shown as a 4px stripe, a 10% wash, or a glowing orb. Design these mobile
> screens with full light + dark variants and empty/loading states: the Today timeline (faint
> watch-face markers, a glowing pulsing "now" line, floating glass blocks, a frosted date header, a
> glass FAB, drifting-orb empty state); a bottom-sheet block creator (hero title, tactile time dial,
> a row of glowing category orbs); a Bento-grid analytics dashboard (mixed card sizes, thin elegant
> charts, big display numbers); a template/routine builder; a tag manager with a gradient picker;
> and a calm settings screen with a live theme preview. It must look serene, weightless, and
> screenshot-worthy — never like a spreadsheet, form, or generic template.

Per-screen build specs (for implementation) live alongside this file in `prompts/`.
