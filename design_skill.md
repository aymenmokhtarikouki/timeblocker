## Global Design Philosophy & Architectural Vision

### The Ethos of "Dynamic Etherealism"

The overarching goal is to completely bypass the traditional, utilitarian aesthetics of legacy productivity applications. The interface must not feel like a rigid spreadsheet, a standard calendar, or a database. Instead, it must operate as a fluid, living canvas. The UI must achieve absolute "zero cognitive friction"—users should feel an immediate sense of calm and control just by glancing at their schedule. The design language relies heavily on spatial hierarchy, ambient depth, and extreme minimalism.

### Core UX & Structural Principles

* **Content as the Interface:** Strip away unnecessary wrappers, heavy card outlines, and horizontal dividers. Rely on dramatic shifts in typography weight, scale, and deliberate negative space to define boundaries between sections.
* **Asymmetrical Bento Architecture:** Complex data—such as time analytics, routine settings, and user dashboards—must be organized into neat, masonry-style "Bento-box" grids. Use generous padding inside these containers and large, sweeping border radii to maintain a soft, organic feel.
* **Frictionless Input Mapping:** Designing a schedule should feel like molding clay, not filling out tax forms. Enforce a strict "two-tap" creation rule. Typing is considered a last resort; rely heavily on drag-and-drop gestures, smart contextual defaults, and sliding parameter scales.
* **Ambient Depth over Flatness:** Do not use purely flat design. Utilize subtle, multi-layered depth where the background canvas sits furthest back, timeline items float slightly above it, and interactive bottom-sheets hover at the highest Z-index with frosted glass effects.

---

## AI Design Rendering Directives (Component Construction Guide)

This section serves as the strict, technical instruction set for AI code generation (e.g., when prompting Claude to build the React components). These rules must be applied globally to maintain the ultra-premium 2026 standard.

### Required Frameworks & Dependencies

* **Core Stack:** React (Functional Components) and Tailwind CSS for rapid, precise utility styling.
* **Motion Engine:** `framer-motion`. Never use standard CSS `transition: all 0.3s ease`. Every interactive element, route change, and state toggle must use physics-based spring animations (e.g., `type: "spring", stiffness: 400, damping: 30`).
* **Iconography:** `lucide-react`. Icons must be rendered with an ultra-clean, consistent weight, strictly using `strokeWidth={1.5}` to match the premium typography styling.

### Strict Visual Anti-Patterns (What to Avoid)

* **Banned Borders:** Never use hard `#000000` borders on light mode or bright `#FFFFFF` borders on dark mode. Structural lines must be practically invisible: use `border-black/5` or `border-white/10` to create hairline 0.5px separations.
* **Banned Shadows:** Do not use default Tailwind shadows like `shadow-md` which look harsh and cheap. Use custom, ultra-diffused, wide-spread shadows to simulate ambient light (e.g., `shadow-[0_20px_40px_rgba(0,0,0,0.03)]`).
* **Banned Sharp Corners:** Sharp 90-degree corners are strictly forbidden. The UI must feel safe and tactile.

### Component Shape Language & Layering

* **Glassmorphic Elevations:** When rendering bottom sheets, modals, sticky headers, or floating action bars, utilize `backdrop-blur-2xl` combined with a semi-transparent background color (e.g., `bg-white/60` for light mode, `bg-black/60` for dark mode). This ensures the user's colorful time blocks softly bleed through the UI layers.
* **Pill-Shaped Interactivity:** Buttons, tags, category chips, and secondary interaction triggers must utilize fully rounded corners (`rounded-full`). This creates a visual distinction between "things you tap" (pills) and "things you read" (cards).
* **Card and Container Radii:** Primary content blocks, bento grid items, and the main time blocks should utilize soft but defined corners. Default to `rounded-2xl` or `rounded-3xl` depending on the container size.
* **Z-Index Hierarchy:** * `z-0`: Base Monochromatic Canvas.
* `z-10`: Timeline Grid & Time Blocks.
* `z-30`: Sticky Headers & Floating Action Buttons.
* `z-50`: Context-Aware Bottom Sheets (with blurred backdrop overlays).
## The Ethereal Color System & Adaptive Theming

### Monochromatic Base Canvas & Vibrant Accents

To achieve an ultra-premium, zero-clutter environment, the structural skeleton of the application must remain completely monochromatic. Backgrounds, surfaces, structural text, and icons use strictly controlled scales of grey, black, and white. Color is treated as a highly scarce, premium resource. Vibrant hues and dynamic gradients are reserved exclusively for user-defined tags, active time blocks, and critical action buttons. This stark contrast automatically draws the eye to the most important element: the user's schedule.

### True OLED Dark Mode & System Synchronization

The application must support instantaneous, flash-less switching between Light Mode and Dark Mode, respecting the user's system-level OS preferences.

* **Dark Mode** must utilize True OLED Black (`#000000`) for the absolute lowest layer (the base canvas) to maximize device battery life and create a seamless edge-to-edge hardware illusion on modern displays. Surfaces floating above the base canvas use deep carbon greys to establish Z-index depth.
* **Light Mode** avoids pure, blinding white (`#FFFFFF`) for the base canvas, utilizing an ultra-soft, diffused pearl or off-white (`#FBFBFD`) to reduce eye strain, reserving pure white solely for elevated interactive cards.

### Core Color Token Architecture

| Semantic Token | Light Mode Value | True Dark Mode Value | Context of Application |
| --- | --- | --- | --- |
| `bg-canvas` | `#FBFBFD` (Soft Pearl) | `#000000` (Pure OLED Black) | The absolute base layer. |
| `bg-surface` | `#FFFFFF` (Pure White) | `#0E0E11` (Deep Space Grey) | Default time blocks, inactive bento grids. |
| `bg-elevated` | `#F3F3F6` (Muted Grey) | `#1A1A1E` (Elevated Carbon) | Bottom sheets, floating action bars, modals. |
| `text-primary` | `#111113` (Near-Black) | `#FFFFFF` (Pure White) | Primary block titles, page headers, active metrics. |
| `text-secondary` | `#86868B` (Apple Muted) | `#9898A0` (Muted Silver) | Timestamps, durations, subtle descriptions. |
| `border-subtle` | `rgba(0, 0, 0, 0.06)` | `rgba(255, 255, 255, 0.08)` | Hairline dividers, card perimeters (0.5px thickness). |
| `action-critical` | `#FF453A` (Vibrant Red) | `#FF453A` (Vibrant Red) | Destructive actions, overlap warning glows. |

---

## Typography Engine & Scale Architecture

### The Typeface: Variable Geometric Sans-Serif

The application strictly utilizes a modern, variable-weight geometric sans-serif (such as *Inter Variable*, *SF Pro Display*, or *Geist*). The premium feel is generated not by adding decorative fonts, but by applying extreme contrast in font weights and utilizing precise tracking (letter-spacing) rules based on the optical size of the text.

### Strict Typographic Scaling Rules

When translating this design into front-end code, the following typographic metrics must be strictly adhered to:

* **Hero / Display Metrics (Live Timers & Dashboard Stats):**
* Size: `48px` to `64px`
* Weight: `300` (Light)
* Tracking/Letter-Spacing: `-0.03em` (Very tight to create a cohesive shape)
* Application: Used exclusively for the active ticking countdown or massive dashboard percentages.


* **Page & Section Headers:**
* Size: `28px`
* Weight: `700` (Bold)
* Tracking/Letter-Spacing: `-0.02em`
* Application: Top-level navigation titles (e.g., "Today", "Analytics", "Settings").


* **Core Time Block Titles:**
* Size: `16px`
* Weight: `600` (Semi-Bold)
* Tracking/Letter-Spacing: `0em` (Neutral)
* Line-Height: `1.2` (Tight)
* Application: The main descriptive title of a scheduled block.


* **Micro-Data & Tag Labels:**
* Size: `11px` to `12px`
* Weight: `600` (Semi-Bold)
* Text-Transform: `Uppercase`
* Tracking/Letter-Spacing: `+0.06em` (Wide, for maximum legibility at small sizes)
* Application: Category chips, duration labels (e.g., "45 MIN"), and secondary metadata.



---

## The "Vibrant Orb" Tag & Gradient Library

Instead of relying on flat, uninspired hexadecimal colors for user-created tags, the premium system utilizes smooth, high-fidelity gradients. When a tag is applied to a time block, this gradient dictates the block's visual identity—either through a 4px vertical accent line on the block's leading edge, a subtle `10%` opacity background wash, or a glowing "orb" icon.

### Code-Ready Gradient Tokens (Tailwind)

When Claude or the design AI is generating standard template tags or default user categories, it should pull from this premium gradient library:

* **Deep Work / Focus:** `bg-gradient-to-br from-indigo-500 to-purple-600`
* **Health / Fitness:** `bg-gradient-to-br from-emerald-400 to-teal-500`
* **Urgent / Administration:** `bg-gradient-to-br from-orange-400 to-rose-500`
* **Social / Meetings:** `bg-gradient-to-br from-blue-400 to-cyan-500`
* **Rest / Evening Routine:** `bg-gradient-to-br from-slate-600 to-slate-800` (Dark Mode: `from-slate-300 to-slate-500`)