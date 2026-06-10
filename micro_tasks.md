## Task 1.1: Repository Initialization & Modern React Framework Architecture

```text
Act as a Principal Frontend Engineer and UI/UX Architect specializing in ultra-premium, high-performance web applications. Your task is to initialize the core project repository and configure the structural framework architecture for our next-generation time-blocking application, adhering strictly to the "Dynamic Etherealism" 2026 design language.

#### 1. Tech Stack Requirements
- Core Framework: React 19 (Functional Components) with Vite as the build tool.
- Styling: Tailwind CSS v4 (utilizing CSS-based configuration).
- Language: TypeScript (Strict mode enabled, zero 'any' types allowed).
- Animation Core: framer-motion (latest stable version).
- Iconography: lucide-react (configured globally to enforce a baseline aesthetic).

#### 2. Directory Structure Blueprint
Create a highly scalable, clean architecture. Generate the following folder structure:
/src
  /assets        # Global premium soundscapes and fonts
  /components    # Reusable atom/molecule UI components (Buttons, Sheets, Blurs)
  /context       # Global providers (Theme, Localization, UI state)
  /hooks         # Custom react hooks (useHaptics, useTimelineScale)
  /lib           # Utility configurations (Zustand store, Date-fns/Dayjs setups)
  /styles        # Global CSS entry files, custom utility components
  /types         # Strict TypeScript interface declarations
  App.tsx        # Base core canvas element
  main.tsx       # Entry point

#### 3. Configuration Implementations Required
Provide the full, production-ready code for the following:

- `tsconfig.json`: Enforce strict type checking, path aliases (`@/*` mapping to `/src/*`), isolated modules, and optimization parameters.
- `vite.config.ts`: Set up the build engine with compression plugins, asset splitting, and the path alias resolver.
- `tailwind.config.ts`: Define custom responsive breakpoints, extend the native font family to support variable geometric typography (e.g., Geist or Inter), and configure theme variables for "Dynamic Etherealism".


#### 4. Architecture Requirements
- The repository must be configured to support a 120Hz smooth render loop with absolute minimal re-renders.
- Ensure the entry layout config is clean, modular, and does not contain any placeholder template garbage code.

Generate all structural files, code frameworks, and basic type entry points cleanly so that the repo is ready for development.

```


## Task 1.2: Premium Global Design System & Component Library (2026 Theme Tokens)

```text
Act as a Senior UI/UX Designer and Frontend Engineer. Your task is to define the Global Design System and Component Library for the project, adhering strictly to the "Dynamic Etherealism" 2026 design language.

#### 1. Color Token Architecture (Tailwind Implementation)
Define the core theme tokens in the Tailwind CSS configuration. These must support real-time switching between Light and True OLED Dark modes.

- Use CSS Variables for runtime injection.
- Configure `colors` in `tailwind.config.ts` to include:
  - `canvas`: { light: '#FBFBFD', dark: '#000000' }
  - `surface`: { light: '#FFFFFF', dark: '#0E0E11' }
  - `elevated`: { light: '#F3F3F6', dark: '#1A1A1E' }
  - `text-primary`: { light: '#111113', dark: '#FFFFFF' }
  - `text-secondary`: { light: '#86868B', dark: '#9898A0' }
  - `accent-premium`: (A primary Indigo variable that can be injected).

#### 2. Advanced Utility Extensions
- Define custom shadows as CSS utilities for "ambient depth": 
  - `ambient-sm`: `0 10px 20px rgba(0,0,0,0.02)`
  - `ambient-xl`: `0 20px 40px rgba(0,0,0,0.05)`
- Define border utilities for the strict hairline `0.5px` requirement:
  - `border-hairline`: `border-[0.5px] border-black/5 dark:border-white/8`

#### 3. Component Library Foundations
Provide the template React code for the following fundamental components using Tailwind and Framer Motion:

- `Button.tsx`: A pill-shaped, `rounded-full` button component with custom `whileTap={{ scale: 0.97 }}` spring animation.
- `Sheet.tsx`: An overlapping bottom-sheet component using `backdrop-blur-2xl` and a fixed `z-50` layer, with `initial={{ y: '100%' }}` and `animate={{ y: 0 }}` spring entrance.
- `BentoCard.tsx`: A container component with `rounded-3xl` and conditional opacity/shadow tokens to define grid zones.
- `TagOrb.tsx`: A pill component that accepts a `gradient` prop, utilizing `bg-gradient-to-br` classes for the vibrant color system.

#### 4. Design Guidelines
- All animations must use `transition={{ type: 'spring', stiffness: 400, damping: 30 }}`.
- Every interactive surface must implement `backdrop-blur-md` or `xl` to support the glassmorphic aesthetic.
- Ensure all components are type-safe and exportable for clean usage across the application.

Generate the code for these foundation components and the Tailwind configuration files.

```

## Task 1.3: Framer Motion Provider & Global Animation Physics Constants

```text
Act as a Principal Frontend Engineer. Your task is to implement a centralized motion system using Framer Motion that ensures all micro-interactions across the app (gestures, route transitions, bottom sheet slides) share identical spring physics, creating a cohesive, "ultra-premium" feel.

#### 1. Global Motion Configuration
Create a `src/lib/motion.ts` file that exports a centralized object containing our 2026 spring physics presets:
- `springSmooth`: { type: 'spring', stiffness: 300, damping: 30 }
- `springSnappy`: { type: 'spring', stiffness: 500, damping: 25 }
- `springBouncy`: { type: 'spring', stiffness: 400, damping: 20 }
- `fadeIn`: { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }

#### 2. Motion Provider Component
- Develop a `MotionProvider` component that wraps the root `App.tsx`.
- Utilize `framer-motion`'s `LazyMotion` and `domAnimation` features to ensure that animation code is only loaded when needed, keeping the initial bundle size minimal for a "completely free, high-performance" app.

#### 3. Interaction Presets (Reusable Variants)
Define `framer-motion` variants to be reused across the UI:
- `pressVariant`: A scale-down effect for buttons and tags (scale: 0.97).
- `slideUpVariant`: A vertical entrance variant for Bottom Sheets (y: '100%' to y: '0').
- `blurOverlayVariant`: An animation that handles the opacity fade-in of the backdrop-blur layer when a modal/sheet is triggered.

#### 4. Implementation Guidelines
- Ensure all animation variants are type-defined via TypeScript.
- Integrate the `framer-motion` `AnimatePresence` wrapper into the main `App` layout to handle exit animations for sheets and modals.
- Create a custom hook `useMotion()` that returns these presets for consistent usage in any component.

Generate the code for `motion.ts` and the `MotionProvider` setup.

```

## Task 1.4: Establish Global State Management Store (Zustand)

```text
Act as a Principal Frontend Engineer. Your task is to implement a global state management system using Zustand. The goal is to provide a highly efficient, boilerplate-free state container that handles our complex schedule data, UI themes, and persistent user preferences.

#### 1. Store Architecture
Define a modular store structure in `src/lib/store.ts` using Zustand. The store must be split into slices to prevent unnecessary re-renders:
- `useAppStore`: The main hook that combines the following slices:
  - `uiSlice`: Handles current theme, bottom-sheet visibility, and active navigation state.
  - `scheduleSlice`: Stores the array of time blocks, template templates, and active recurrence rules.
  - `userSlice`: Manages custom tag definitions, user settings, and client metadata.

#### 2. Persistence Layer
- Integrate `persist` middleware from Zustand to automatically sync the store to `localStorage` or `IndexedDB`.
- Configure the storage to only persist essential data (e.g., tags, settings) while keeping volatile UI states (like current sheet opening animation status) as transient memory.

#### 3. Data Flow & Actions
- Implement specific "actions" within the store to update state:
  - `addBlock(block: TimeBlock)`: Logic to insert a block and trigger collision checks.
  - `updateBlock(id: string, updates: Partial<TimeBlock>)`: Efficient patch updates.
  - `setTheme(theme: 'light' | 'dark')`: Toggle and persist UI mode.
  - `syncFromExternal(data: any)`: A bridge action for the external calendar sync controller.

#### 4. Performance Optimization
- Use the `shallow` comparison approach when selecting state in components to ensure that timeline re-renders only occur when the specific block data changes, not just because the theme changed.
- Include a "reset" action for the "Danger Zone" (settings page) to purge all local data.

Generate the code for the modular Zustand store configuration and the custom hook pattern.

```

## Task 1.5: Implement Offline-First Local Storage Wrapper (IndexedDB Integration)

```text
Act as a Principal Frontend Engineer. Your task is to implement an offline-first data persistence layer using IndexedDB (via the 'idb' library or similar wrapper). This ensures the application remains ultra-fast and functional even when the user has no network connection, which is vital for a premium, reliable time-blocking experience.

#### 1. Database Architecture
Create `src/lib/db.ts` to manage the IndexedDB instance.
- Database Name: `PremiumTimeAppDB`.
- Versioning: Implement a robust migration strategy to handle future schema updates.
- Stores:
  - `blocks`: Keyed by `id` (stores individual time block objects).
  - `templates`: Keyed by `id` (stores routine template structures).
  - `tags`: Keyed by `id` (stores tag definitions, colors, and gradients).
  - `settings`: Keyed by `key` (stores user preferences like theme, first day of week).

#### 2. Service Layer Implementation
Build a clean service wrapper to handle asynchronous CRUD operations:
- `db.getBlocks()`: Retrieve all blocks for the timeline cache.
- `db.putBlock(block)`: Atomic write operation.
- `db.deleteBlock(id)`: Atomic delete operation.
- `db.clearAll()`: For the "Danger Zone" functionality.

#### 3. Integration with Zustand
- Implement a "Sync Manager" that connects the Zustand store to this IndexedDB layer.
- Ensure that every mutation in the store (e.g., `addBlock`, `updateBlock`) triggers a background `async` write to IndexedDB to ensure the state is always mirrored, preventing data loss on browser refresh.

#### 4. Performance & Reliability
- Implement a basic transaction queue to prevent write conflicts if the user performs rapid drag-and-drop actions.
- Use `requestIdleCallback` or `setTimeout(..., 0)` to defer non-critical storage writes, ensuring the main UI thread remains butter-smooth at 120Hz.
- Add error handling for `QuotaExceededError` (e.g., if the user stores thousands of blocks) to provide a graceful fallback or cleanup prompt.

Generate the code for the `db.ts` IndexedDB service wrapper and the middleware bridge that connects it to the Zustand store.

```

## Task 1.6: Build Dynamic Theme Provider (True OLED Dark / Light Mode System Sync)

```text
Act as a Principal Frontend Engineer. Your task is to implement the "Dynamic Etherealism" theme engine. This system must handle the switch between Light and True OLED Dark modes seamlessly, reacting both to system preferences and manual user overrides.

#### 1. Theme Context & Provider
Create `src/context/ThemeContext.tsx` to manage the application's visual state.
- Implement a `ThemeProvider` that uses `matchMedia('(prefers-color-scheme: dark)')` to detect user OS settings on initial load.
- Expose `theme`, `setTheme`, and `toggleTheme` to the rest of the application via a custom `useTheme` hook.

#### 2. DOM/Tailwind Synchronization
- The theme must apply the `dark` class to the `document.documentElement` to trigger Tailwind's `dark:` utility classes.
- Implement a logic that automatically adds/removes the `dark` class based on the state in the context.
- Ensure the `canvas` background (`#000000` for OLED, `#FBFBFD` for Light) is applied to the `body` tag to prevent "white flashing" during initial load.

#### 3. State Persistence
- Sync the theme preference with the Zustand `uiSlice` (which in turn persists to IndexedDB). 
- Priority Logic: User manual setting > System preference.

#### 4. Transition Logic
- Use a `transition` effect on the CSS `background-color` and `color` properties across the application to ensure that theme switching isn't jarring.
- Implement a small "fade-through" effect using a temporary overlay if the component tree requires a heavy re-render during the theme change (though standard CSS variable updates should suffice).

Generate the code for the `ThemeContext.tsx`, the `useTheme` hook, and the necessary logic for the root entry point to prevent flash-of-unstyled-content (FOUC).

```


## Task 1.7: Define Core TypeScript Interfaces & Data Models

```text
Act as a Principal Frontend Engineer. Your task is to define the foundational data models for the application. These interfaces must be strictly typed, highly scalable, and act as the "source of truth" for the entire codebase to prevent runtime errors and ensure IDE autocomplete intelligence.

#### 1. Core Model Definitions (`src/types/index.ts`)
Create a central types file. Define the following interfaces:

- `TimeBlock`:
  - `id`: string (UUID)
  - `title`: string
  - `startTime`: Date or ISO String
  - `endTime`: Date or ISO String
  - `tagId`: string
  - `description`: string (Optional)
  - `metadata`: { [key: string]: any } (For custom client billing or energy labels)
  - `isExternal`: boolean (For synced calendar events)

- `Tag`:
  - `id`: string
  - `name`: string
  - `gradient`: { from: string, to: string } (For the "Vibrant Orb" system)
  - `icon`: string (Key for Lucide-react component)

- `Template`:
  - `id`: string
  - `name`: string
  - `blocks`: TimeBlock[]
  - `frequency`: 'daily' | 'weekly' | 'custom'

#### 2. Utility & State Types
- Define `AppUIState` for the `uiSlice` (e.g., current active sheet, theme).
- Define `AppStore` that combines the state slices and action methods.

#### 3. Strict Constraint Logic
- Implement Type Guards to validate incoming data from external calendars (e.g., `isTimeBlock(data: any): data is TimeBlock`).
- Export these interfaces with `export type` to ensure clean tree-shaking during the build process.

#### 4. Design-Friendly Metadata
- Ensure that the `TimeBlock` model contains fields that map directly to our design tokens (e.g., `tagId` mapped to gradient tokens), allowing the UI to react instantly when the data changes.

Generate the `types/index.ts` file, ensuring complete interface definitions that will support the entire feature set from timeline rendering to analytic dashboards.

```

## Task 1.8: Create Global Error Boundaries & Fallback UI Components

```text
Act as a Principal Frontend Engineer. Your task is to build a robust Error Boundary system. In an ultra-premium application, the user experience must never "break" or show a blank screen. If a specific component fails (e.g., a chart in the analytics dashboard or a drag-and-drop handler), the app must gracefully recover while logging the error for debugging.

#### 1. Error Boundary Component
Create `src/components/error/ErrorBoundary.tsx` using React's `componentDidCatch` and `getDerivedStateFromError`.
- Logic: The component should catch JavaScript errors in the child component tree.
- State: Manage an `hasError` boolean state.
- Lifecycle: Log the error to a service (e.g., Sentry or a local `console.error` wrapper) and render a beautiful, minimal fallback UI instead of the crashed component.

#### 2. Fallback UI Strategy
Design a "Zero-Friction" fallback UI for different contexts:
- Timeline Fallback: If the timeline fails to render, show a minimal "Offline Mode" prompt with a link to "Retry" or "Refresh Canvas."
- Dashboard Fallback: If a widget (Bento grid item) fails, render a tiny, rounded-2xl "Ghost Card" with a "Recover" button, maintaining the grid layout integrity.
- Design: The fallback UI must adhere to the 2026 "Dynamic Etherealism" language: soft greys, centered text, and the same premium typography as the rest of the app.

#### 3. Integration Strategy
- Wrap the core application shell in the main `ErrorBoundary`.
- Optionally, provide a `ComponentErrorBoundary` wrapper that can be wrapped around individual Bento grid widgets, ensuring one failing widget doesn't crash the entire user dashboard.

#### 4. Recovery Mechanisms
- Implement a `resetErrorBoundary` function that clears the specific error state and attempts a re-mount.
- Ensure that the error boundary does not interfere with the `Zustand` state store, allowing the app to "re-render" the timeline cleanly once the error is cleared.

Generate the code for the `ErrorBoundary.tsx` and a set of `FallbackView` components that maintain the app's ultra-premium aesthetic during failure states.

```

## Task 1.9: Set Up Date/Time Utility Library & Timezone Wrapper

```text
Act as a Principal Frontend Engineer. Your task is to implement the core time-processing engine. Because this is a time-blocking application, handling timezones, daylight savings transitions, and precise scheduling is critical. Do not rely on native JS Date objects alone; use a robust utility library like `date-fns` (for modularity) or `dayjs` (for performance and size).

#### 1. Core Engine Setup (`src/lib/time.ts`)
- Initialize the date library. If choosing `date-fns`, configure the localizations and helper functions. If `dayjs`, configure the necessary plugins:
  - `utc` and `timezone` plugins: Essential for supporting users who travel or live in varying regions.
  - `duration` and `relativeTime` plugins: Needed for our countdown timers and UI display strings.

#### 2. Timezone Management
- Create a `timezone-aware` wrapper: The application must store all event times in UTC in the database, only converting to the user's local browser timezone for rendering.
- Implement helper functions for the UI:
  - `formatBlockTime(date: Date)`: Formats time based on user settings (12h/24h).
  - `getDuration(start: Date, end: Date)`: Calculates duration in minutes for timeline positioning.
  - `isTimeValid(start: Date, end: Date)`: Returns a boolean to check for logic errors (e.g., end before start).

#### 3. Integration with Application Logic
- The `scheduleSlice` in Zustand should always reference UTC strings or timestamps, while the "View" components (Timeline/Widgets) use our time-engine helpers to display the local time.
- Ensure that Daylight Savings Time (DST) edge cases are handled by the library, preventing blocks from shifting unexpectedly on the calendar when the clock changes.

#### 4. Design-Friendly Utilities
- Add a helper to calculate the Y-offset on the timeline grid: `getYOffset(time: Date, startOfDay: Date, pixelsPerHour: number)`. This is essential for the drag-and-drop mechanics in Task 5.

Generate the code for `src/lib/time.ts` containing the wrapper logic and essential helper functions for timeline manipulation.

```


## Task 1.10: Establish Base Canvas Layout Component & Responsive Navigation Shell

```text
Act as a Principal Frontend Engineer. Your task is to construct the "Root Shell" of the application. This is the master layout component that governs how the application responds to different screen sizes—from mobile devices to desktop monitors—while maintaining the "Dynamic Etherealism" 2026 design language.

#### 1. The Base Canvas Shell (`src/App.tsx`)
- Implement a responsive "Grid-Container" layout that ensures the application always fills the viewport (`h-screen w-full overflow-hidden`).
- Configure a `Z-Index` management system for the layout:
  - Base layer (`z-0`): The background canvas (Pearl or OLED Black).
  - Mid-layer (`z-10`): The main timeline grid.
  - Top-layer (`z-50`): The persistent Bottom Navigation bar (mobile) or Side-Rail (desktop).

#### 2. Responsive Navigation System
- Create a `NavigationShell` component that dynamically adjusts based on the container width:
  - Mobile: A glassmorphic bottom navigation bar with 4-5 core icons (Home, Analytics, Templates, Settings). Use `backdrop-blur-xl`.
  - Desktop: A vertical left-hand rail (64px width) that expands on hover, providing a more professional, "Pro" application feel.
- Ensure active states are visually communicated with a subtle accent glow (derived from the `accent-premium` token).

#### 3. Layout Persistence
- The Shell must utilize `framer-motion` to ensure that when a user navigates between "Pages" (Dashboard, Timeline, Settings), the layout remains persistent—only the central content area should animate with a smooth opacity fade or gentle scale shift.
- Prevent layout "jank" by using `grid-template-areas` or `flex-grow` logic that ensures the Timeline never gets pushed off-screen by the header or footer.

#### 4. Design Guidelines
- The entire layout must feel "Floating." Use a 24px global padding around the main canvas edge for a frame-like effect.
- Incorporate a "safe-area" utility for mobile devices to handle notches and home-bars (use `constant(safe-area-inset-bottom)` or `env()` CSS variables).

Generate the code for the main `App.tsx` layout shell and the responsive `NavigationShell` component, ensuring the structural foundation is clean, modular, and performance-optimized.

```


## Task 2.1: Implement Global Typography Engine

```text
Act as a Senior UI/UX Designer and Frontend Engineer. Your task is to implement the Global Typography Engine. To achieve an ultra-premium "2026" feel, typography is the most significant differentiator. We must go beyond standard CSS font-family declarations to create a dynamic, variable-font-driven engine.

#### 1. Variable Font Strategy
- Integrate a high-end variable sans-serif font (e.g., *Geist Variable* or *Inter Variable*). 
- Configure the font in `tailwind.config.ts` to allow fine-grained control over weight, optical size, and slant.
- Define a strict utility set that enforces the design system's hierarchy:
  - `font-hero`: 48-64px, weight 300, tracking -0.03em.
  - `font-h1`: 28px, weight 700, tracking -0.02em.
  - `font-body`: 16px, weight 600, tracking 0em.
  - `font-label`: 11-12px, weight 600, tracking 0.06em, uppercase.

#### 2. CSS-Variable-Driven Scaling
- Instead of static pixel sizes, implement `clamp()` functions in a global CSS file (`src/styles/typography.css`).
- This allows for fluid typography that scales gracefully between mobile and desktop resolutions without media query break-points.
- Example: `font-size: clamp(1rem, 2vw + 0.5rem, 4rem);`

#### 3. Component-Level Typography Components
- Create a `Typography` wrapper component in React:
  - Usage: `<Text variant="hero">Your Schedule</Text>`
  - This ensures that developers cannot accidentally override the tracking or line-height settings, maintaining strict design consistency across all 15 tasks.

#### 4. Design-Friendly Features
- Implement "Ligature support" for number rendering (e.g., `font-variant-numeric: tabular-nums`) to ensure that time strings (12:00, 12:05) don't jitter when the numbers change.
- Configure `font-smoothing` and `text-rendering` properties (`-webkit-font-smoothing: antialiased`) to ensure sharp rendering on both OLED and retina displays.

Generate the `typography.css` file and the React `Text` component wrapper, ensuring they are fully integrated with the Tailwind configuration.

```

## Task 2.2: Define and Export Tailwind Color Tokens (OLED/Pearl System)

```text
Act as a Senior Frontend Engineer. Your task is to implement the core color palette in Tailwind CSS v4. This system must prioritize accessibility, contrast, and the specific "Dynamic Etherealism" theme requirements. We are using CSS variables to ensure the app can update themes instantly without refreshing.

#### 1. Color Token Definitions (`src/styles/theme.css`)
Define the base CSS variables. These tokens are designed to work in conjunction with Tailwind’s color utility classes.

:root {
  /* Light Mode Palette */
  --color-canvas: #FBFBFD;
  --color-surface: #FFFFFF;
  --color-elevated: #F3F3F6;
  --color-text-primary: #111113;
  --color-text-secondary: #86868B;
  --color-border-subtle: rgba(0, 0, 0, 0.06);
  --color-accent: #4F46E5; /* Indigo 600 */
}

.dark {
  /* True OLED Dark Mode Palette */
  --color-canvas: #000000;
  --color-surface: #0E0E11;
  --color-elevated: #1A1A1E;
  --color-text-primary: #FFFFFF;
  --color-text-secondary: #9898A0;
  --color-border-subtle: rgba(255, 255, 255, 0.08);
  --color-accent: #6366F1; /* Indigo 500 */
}

#### 2. Tailwind Configuration Integration
Update the `tailwind.config.ts` (or CSS `@theme` block in Tailwind v4) to map these variables to semantic class names:

module.exports = {
  theme: {
    extend: {
      colors: {
        canvas: 'var(--color-canvas)',
        surface: 'var(--color-surface)',
        elevated: 'var(--color-elevated)',
        'text-primary': 'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        border: 'var(--color-border-subtle)',
        accent: 'var(--color-accent)',
      }
    }
  }
}

#### 3. Semantic Mapping Guidelines
- Never hardcode colors like `#000000` or `#FFFFFF` in components. 
- Always use the semantic aliases defined above (e.g., `bg-surface`, `text-primary`). 
- This ensures that if the Design System evolves, we only need to update the CSS variables in one file to re-skin the entire application.

#### 4. Design-Friendly Implementation
- Use the `accent` color specifically for "Active" states (e.g., current time marker, primary buttons, selected tabs).
- The `border` token is specifically designed for 0.5px hairline dividers; use it alongside `border-[0.5px]` utilities to maintain the ultra-refined look.

Generate the `theme.css` file and the Tailwind theme extension configuration.

```

## Task 2.3: Build "Vibrant Orb" Gradient Library

```text
Act as a Senior UI/UX Designer and Frontend Engineer. Your task is to implement the "Vibrant Orb" gradient system. These gradients replace flat colors for Tags, Categories, and active Time Blocks, providing the visual "pop" that defines our 2026 ultra-premium aesthetic.

#### 1. Gradient Token Definitions (`src/styles/gradients.css`)
Define high-fidelity CSS gradient tokens using a mix of modern color gamuts (P3 color space support) for maximum visual impact on high-end displays.

:root {
  /* Vibrant Orb Gradient Variables */
  --gradient-deep-work: linear-gradient(135deg, #4f46e5 0%, #9333ea 100%);
  --gradient-health: linear-gradient(135deg, #10b981 0%, #0d9488 100%);
  --gradient-urgent: linear-gradient(135deg, #f97316 0%, #e11d48 100%);
  --gradient-social: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%);
  --gradient-rest: linear-gradient(135deg, #475569 0%, #1e293b 100%);
}

#### 2. Tailwind Configuration Extension
Extend Tailwind’s utility set to recognize these gradients as first-class citizens, allowing them to be applied to any block or tag with a single class name (e.g., `bg-gradient-work`).

module.exports = {
  theme: {
    extend: {
      backgroundImage: {
        'gradient-work': 'var(--gradient-deep-work)',
        'gradient-health': 'var(--gradient-health)',
        'gradient-urgent': 'var(--gradient-urgent)',
        'gradient-social': 'var(--gradient-social)',
        'gradient-rest': 'var(--gradient-rest)',
      }
    }
  }
}

#### 3. React "Vibrant Orb" Component (`src/components/ui/TagOrb.tsx`)
Create a reusable component that standardizes how these gradients are rendered. The component must handle the "10% opacity wash" logic for the block background, while maintaining the full gradient for the accent indicator.

interface TagOrbProps {
  type: 'work' | 'health' | 'urgent' | 'social' | 'rest';
  className?: string;
}

export const TagOrb = ({ type, className }: TagOrbProps) => {
  return (
    <div className={`w-3 h-3 rounded-full bg-gradient-${type} shadow-lg ${className}`} />
  );
};

#### 4. Design Guidelines
- Use the gradient primarily for: 
  - The leading 4px accent stripe on time blocks.
  - The background of category pill-labels at 10% opacity.
  - The active visual "glow" effect in the dashboard widgets.
- Ensure all gradients are generated using at least two color stops to provide depth and avoiding "flat" color looks.

Generate the CSS definitions and the React component to ensure these premium gradients are consistently applied across the app.

```

## Task 2.4: Design the "Dynamic Etherealism" Timeline Grid UI

```text
Act as a Senior UI/UX Designer. Your task is to conceptualize the visual design for the main daily timeline grid. This interface is the heart of the application and must embody "Dynamic Etherealism"—a blend of high-end glassmorphism, precise structural minimalism, and fluid, intuitive hierarchy.

#### 1. Visual Aesthetics & Grid Structure
- Describe the visual style of the 24-hour vertical timeline. 
- Focus on how to render the "hairline" markers (hourly vs. 15-minute segments) so they feel subtle, like a premium watch face, rather than a cluttered spreadsheet.
- Specify how the background canvas should behave as the user scrolls, incorporating a soft "ambient" shadow for the current time marker.

#### 2. Time-Block Design Language
- Define the look and feel of individual time blocks. 
- How should they look in their default state versus their active (being dragged) state? 
- Focus on the use of rounded corners, semi-transparent backgrounds (glass effect), and the subtle color-coded accent stripe that identifies the block's category.

#### 3. Interaction Design (Visuals Only)
- Describe the visual feedback for the user. When a block is grabbed, how does it physically elevate? 
- What should the "Ghost" version of the block look like while the user is resizing it? 
- Define the visual "snap" animation: how does the block settle back into the grid after a drop?

#### 4. The "Zen" Empty State
- Describe the visual treatment for empty time slots. 
- How do we keep the interface from looking empty while encouraging the user to fill the space? 
- Suggest a very faint, elegant visual cue (e.g., a "dotted" guide or subtle background texture) that indicates potential interaction without cluttering the view.

Provide a comprehensive design description that captures the "Dynamic Etherealism" aesthetic for this core view.

```

## Task 2.5: Design the "Bento Grid" Analytics Dashboard UI

```text
Act as a Senior UI/UX Designer. Your task is to design the "Bento Grid" Analytics Dashboard, the central hub for user insights. The goal is to move away from traditional, dense data tables and toward a high-end, modular, and visually satisfying "Bento-style" layout that feels like a premium lifestyle app.

#### 1. Layout & Composition
- Define the structure of the Bento grid. How should the varying card sizes (e.g., a large horizontal card for the weekly trend, smaller square cards for specific habit streaks) be balanced?
- Describe the spacing (the "gutters") and corner radius (the "squircle" feel) to ensure the grid looks cohesive and intentional.

#### 2. Visual Hierarchy & "Glass" Depth
- Detail the visual styling of each widget/card. How do we apply the "Dynamic Etherealism" glassmorphic effect?
- Describe how to balance the white/black surface of the cards against the background canvas to create a sense of floating layers.
- Specify the treatment for data visualizations (charts/graphs)—they should look clean, thin-lined, and elegant, avoiding the "heavy" look of typical business dashboards.

#### 3. Interaction & Micro-Animations
- Describe the visual interaction when a user hovers over a widget. Does it lift? Does the border highlight subtly?
- How should the transition look when the user toggles between different time ranges (e.g., Daily to Monthly)?
- Define the visual "refresh" state for data—instead of a standard loading spinner, how can we make the data-fetching feel fluid and non-intrusive?

#### 4. The Data Aesthetic
- How do we display numbers (e.g., billable hours, focus minutes) to make them look sophisticated?
- Suggest a typography and color treatment for the data points that emphasizes readability without sacrificing the high-end, minimal aesthetic.
- Define how color-coded gradients (from the "Vibrant Orb" library) should be used within the charts and progress gauges to link back to the main calendar view.

Provide a comprehensive design description for this dashboard that transforms raw data into a beautiful, premium visual experience.

```

## Task 2.6: Design the "New Block" Quick-Action Sheet UI

```text
Act as a Senior UI/UX Designer. Your task is to design the "New Block" Quick-Action Sheet, the primary interface for inputting daily tasks. This sheet needs to feel like a natural extension of the calendar—fast, fluid, and visually "light"—while maintaining the ultra-premium aesthetic of the overall application.

#### 1. Sheet Surface & Motion
- Describe the visual entrance of the sheet. Since it is a "Quick-Action" interface, it should feel like it is emerging from the bottom of the screen with a smooth, elastic motion.
- Specify the "glass" treatment: how does the background blur behind the sheet create a sense of depth? How should the corner radii feel compared to the main timeline cards?

#### 2. Input Hierarchy & Focus
- Design the input field layout. Focus on how the "Title" field should be the hero element—large, bold, and minimal.
- How do we design the time-selection inputs? Instead of standard dropdowns, suggest a visual, touch-friendly alternative that feels more like an analog dial or a fluid slider.
- Describe the placement of the "Category/Tag" selector. It should feel like a collection of floating "Orbs" that the user can pick from to quickly color-code their block.

#### 3. Visual Feedback for Validation
- How should the UI communicate when a user has entered conflicting information (e.g., end time before start time)? 
- Instead of harsh red error messages, suggest a sophisticated visual cue—perhaps a gentle pulse or a subtle color shift in the "Save" button.

#### 4. The "Quick-Save" Experience
- Design the final action buttons (Save/Cancel). They should be easily accessible with a thumb but feel distinctly secondary to the main content.
- Describe the animation when the block is successfully created: how does the sheet collapse while the new task "flies" into its correct spot on the timeline, reinforcing the spatial relationship between the input and the output?

Provide a comprehensive design description for this input experience, ensuring it feels as satisfying to use as it is to look at.

```

## Task 2.7: Design the "Template Canvas" & Routine Editor UI

```text
Act as a Senior UI/UX Designer. Your task is to design the "Template Canvas," a dedicated space for users to build and manage recurring daily routines. This interface must feel more like a creative workshop than a standard calendar settings page, emphasizing the "construction" of a perfect day.

#### 1. Canvas Layout & Interaction
- Describe the visual layout of the Template Editor. Should it be a side-by-side view (showing the routine on the left and a library of available blocks on the right)?
- Design the "Drag-and-Drop" experience for adding blocks to a routine. How do we make the act of "building" a day feel tactile? Suggest a visual style for the "palette" of recurring blocks.

#### 2. Visual "Ghosting" & Layering
- Since templates are essentially "ghosts" of future days, how can we visually represent this? Suggest a styling for template blocks that differentiates them from actual, dated calendar events (e.g., lower opacity, subtle dashed borders, or a specific "hollow" fill style).
- How should the UI communicate that a routine is currently "active" or "pushed" to the main calendar?

#### 3. Routine Cycle Visualization
- Design a visual representation for recurrence (e.g., "Mondays & Wednesdays" or "Every 2 days"). 
- Avoid dense text-based checklists. Instead, suggest a visual "rhythm" bar or a circular, watch-face-style selector that makes the recurring nature of the routine instantly understandable at a glance.

#### 4. The "Routine Override" Experience
- If a user deviates from a template for a single day, how should the UI visually treat that exception? 
- Suggest a gentle visual indicator on the main timeline that shows a block is part of a routine, and design the interaction that happens when a user clicks it—allowing them to either "Edit this instance only" or "Update the entire series."

Provide a comprehensive design description that captures the essence of "building" a routine, ensuring the Template Canvas feels powerful yet delightfully easy to use.

```


## Task 2.8: Design the "External Sync" & Calendar Integration UI

```text
Act as a Senior UI/UX Designer. Your task is to design the "External Calendar Integration" interface. This is where users connect their Google, Apple, or Outlook calendars. The design must overcome the typical "boring" and "technical" feel of account connection screens by making the process feel secure, seamless, and visually premium.

#### 1. The Connection Hub (The "Bridge")
- Describe the visual layout of the integration dashboard. How do we visually represent different calendar sources (Google, Apple, etc.) without just using standard logos? 
- Suggest a "card-based" system where each calendar source is a floating card with a subtle indicator (e.g., a color-coded dot or brand-aligned glow) showing its current sync status (Active, Syncing, Error).

#### 2. Conflict & Merge Visualization
- When external events are imported into the "Dynamic Etherealism" grid, they need to coexist with local tasks. How do we style these external blocks to make it clear they are "Read-Only" or "Synced"? 
- Suggest a distinct visual treatment—perhaps a softer, translucent "ghost" appearance with a faint accent line to distinguish them from the user’s primary, high-priority manual blocks.

#### 3. Bi-Directional Control
- Design the toggle/switch interface for enabling/disabling syncs. Instead of standard checkboxes, suggest a more tactile, "premium-feeling" switch or a slider that feels like it’s physically unlocking a data stream.
- How do we handle collisions visually? If an external meeting overlaps with a personal deep-work session, describe a "Conflict Overlay" UI that is non-intrusive but clear, perhaps using a subtle diagonal texture or a soft border highlight.

#### 4. The "Security" Aesthetic
- Connection flows are often plagued by browser pop-ups. How can we make the "Authorize Access" phase feel like a cohesive part of the app? 
- Design the transition state: when a user clicks "Connect," how does the UI visually confirm the handshake? Maybe a "pulsing connection orb" that grows and then snaps into the card, providing a satisfying, haptic-feeling digital response.

Provide a comprehensive design description for this integration suite that emphasizes ease-of-use and visual clarity, ensuring that bringing in outside data feels like an upgrade to the user's workflow rather than a configuration chore.

```

## Task 2.9: Design the "Settings & Danger Zone" Dashboard UI

```text
Act as a Senior UI/UX Designer. Your task is to design the Settings and "Danger Zone" module. This area needs to balance extreme functionality with a sense of "prestige." Users should feel in total control of their data, and even the most destructive actions (like wiping a database) should be presented with a sense of clarity, safety, and visual elegance.

#### 1. Hierarchical Navigation
- Describe the visual structure of the Settings dashboard. Instead of a single long page, propose a "bento-menu" or a "nested sheet" navigation style where settings are categorized (Appearance, Sync, Data, Account).
- How do we handle the transition between these sections? Suggest a smooth slide-in animation that keeps the user grounded within the Settings context.

#### 2. The "Danger Zone" Presentation
- The "Danger Zone" (where data export and account deletion live) requires a unique design treatment. How do we make these high-stakes actions feel secure rather than frightening?
- Suggest a sophisticated visual treatment for these buttons—perhaps an "embossed" effect that changes color intensity on hover, and a "confirmation slider" (like Apple’s Slide to Power Off) that requires an intentional physical gesture to execute, preventing accidental clicks.

#### 3. Visualizing Data Privacy & Encryption
- Create a visual language for the "End-to-End Encryption" status. How do we show the user that their data is safe? 
- Propose a "Security Badge" or a "Shield Icon" that subtly glows in the corner of the settings page when E2EE is active, providing a comforting, high-tech visual confirmation.

#### 4. Customization & Personality
- How can we design the "Appearance" settings to allow for a deep level of personalization (like color theme toggles) without overwhelming the user? 
- Suggest a "Live Preview" window: as the user toggles a theme or changes a gradient, they should see a miniature version of their timeline change color instantly. This "what-you-see-is-what-you-get" feel is essential to the premium experience.

Provide a comprehensive design description that turns the utility of settings into a refined, tactile experience, ensuring the "Danger Zone" feels intentional and the customization feels like a creative playground.

```


## Task 2.10: Design the "Active Block" Live Activity & Widget UI

```text
Act as a Senior UI/UX Designer. Your task is to design the UI for "Live Activities" (Dynamic Island for iOS/Lock Screen widgets) and the Home Screen Widgets. This interface is the user's primary "glanceable" experience when they aren't inside the main app. It must provide immediate value and carry the "Dynamic Etherealism" aesthetic out into the system UI.

#### 1. The "Now & Next" Glance
- Design the small Home Screen widget. How do we compress the complex timeline into a 2x2 or 2x4 grid square?
- Suggest a visual hierarchy: Focus heavily on the "Time Remaining" in the current block, using a circular progress ring that maps to the block's category gradient. Keep the "Next" task title secondary but clearly legible.

#### 2. Live Activity (Dynamic Island / Lock Screen)
- For the "Active Timer," design an interface that feels like it’s pulsing. How can we use the screen's edge or the dynamic island area to show progress without needing the user to unlock their phone?
- Suggest a "Minimalist Wave" or "Gradient Progress Bar" that shifts colors as the block nears completion, moving from a neutral state to the "Vibrant Orb" color of the active task.

#### 3. Interactive Quick-Actions
- Design the touch-targets for the widget. They should be large, easy to hit, and provide satisfying feedback. 
- How should the widget change state when a user taps "Complete"? Describe a visual "Snap-Away" or "Fade-to-Done" animation that makes the interaction feel like a physical task being cleared from a desk.

#### 4. System-Wide Consistency
- Ensure that the widget’s typography and color palette are locked to the app’s internal theme (OLED dark/Pearl light). 
- How do we handle the "Empty State" widget? Instead of showing "No tasks," design an inviting "Focus Prompt" that encourages the user to jump back into the app and plan their day.

Provide a comprehensive design description for these external UI elements, ensuring that the app’s premium identity extends beyond the app icon and into the user’s daily operating system experience.

```
## Task 3.1: Build Base Timeline Grid Component

```text
Act as a Principal Frontend Engineer. Create a React component for the `TimelineGrid`. It must feature a 24-hour vertical layout with high-precision hairline markers for every hour and 15-minute segments. Use a clean, minimal aesthetic: 0.5px subtle grey lines that remain sharp on high-DPI screens. The container should support perfect vertical scrolling and act as the primary canvas for time-blocking.

```

## Task 3.2: Implement "Current Time" Indicator

```text
Act as a Principal Frontend Engineer. Create a `CurrentTimeIndicator` component that renders a horizontal line across the `TimelineGrid`. This line must pulsate with an accent-colored glow. Implement logic to calculate the exact pixel position based on the current system time and ensure the grid auto-scrolls to keep this line in view if the user is in the "Live" mode.

```

## Task 3.3: Develop Infinite Scroll / Bi-directional Date Paging

```text
Act as a Principal Frontend Engineer. Build a `DatePagingEngine` that enables smooth, horizontal swipe-to-navigate functionality between days. Implement an infinite scroll logic where the application pre-fetches and renders the "Previous" and "Next" day DOM nodes before the user finishes the swipe transition, ensuring zero-latency navigation.

```

## Task 3.4: Create Dynamic Zoom Level Controller

```text
Act as a Principal Frontend Engineer. Develop a `TimelineZoomController` that allows the user to pinch-to-zoom on the timeline. The logic must dynamically scale the pixel-height of each hour, transitioning smoothly from a dense 24-hour view to an expanded 4-hour "Deep Work" view, maintaining the grid's vertical alignment throughout the gesture.

```

## Task 3.5: Build Compact "Agenda View" Layout

```text
Act as a Principal Frontend Engineer. Create an `AgendaView` component that provides a high-density, list-based alternative to the timeline. This view should strip out all empty time gaps, displaying only scheduled blocks in a sequential, vertical list with clear temporal headers, optimized for quick scanning and editing.

```

## Task 3.6: Integrate Sticky Date Header Strip

```text
Act as a Principal Frontend Engineer. Build a `StickyHeaderStrip` for the top of the timeline. It must display the current week/day and feature a soft `backdrop-blur-xl` effect. Include responsive selection toggles that allow users to jump to any date while keeping the header persistent during vertical timeline scrolling.

```

## Task 3.7: Implement Animated Empty State UI

```text
Act as a Principal Frontend Engineer. Create an `EmptyStateCanvas` component for days with no scheduled blocks. Use `framer-motion` to render elegant, minimalist gradient orbs that drift gently across the background. Include a subtle, high-aesthetic prompt that encourages the user to "Start Planning" their day.

```

## Task 4.1: Develop "New Block" Quick-Creation Bottom Sheet

```text
Act as a Principal Frontend Engineer. Create a mobile-first `CreateBlockSheet` component. It should emerge from the bottom of the screen with a smooth spring animation, featuring a high-precision input for the title, circular touch-friendly dial selectors for start/end times, and a horizontal scrollable row of Category Orbs. Use backdrop-blur-xl for the sheet background to maintain context with the timeline.

```

## Task 4.2: Build Category Orb Selection Logic

```text
Act as a Principal Frontend Engineer. Develop a `CategoryOrbSelector` component that renders the "Vibrant Orb" gradient set. Implement state management so that clicking an orb immediately updates the `uiSlice` with the selected category metadata. Add an elegant transition where the selected orb scales slightly and gains a glowing border, providing clear haptic-style visual feedback.

```

## Task 4.3: Implement Smart Duration Calculation Engine

```text
Act as a Principal Frontend Engineer. Create a reactive hook `useDurationCalculator` that monitors the Start and End time inputs in the `CreateBlockSheet`. It should automatically update the visual duration label and ensure that the end time can never be earlier than the start time, providing a subtle "wobble" animation if an invalid range is selected.

```

## Task 4.4: Build "Quick-Save" Persistence Flow

```text
Act as a Principal Frontend Engineer. Implement the "Save" action for the `CreateBlockSheet`. Upon submission, trigger a smooth exit animation where the sheet collapses, and the new block "flies" to its calculated coordinates on the `TimelineGrid`. Ensure the state is persisted to the local IndexedDB immediately to prevent any potential data loss.

```

## Task 4.5: Design Collision Detection & Resolution UI

```text
Act as a Principal Frontend Engineer. Develop a visual conflict-resolution UI for the `CreateBlockSheet`. If a user attempts to create a block that overlaps with an existing appointment, display a non-intrusive "Conflict Warning" banner within the sheet, allowing the user to either "Merge" or "Schedule Anyway" with a simple tap.

```

## Task 4.6: Create "Template Quick-Fill" Integration

```text
Act as a Principal Frontend Engineer. Add a "Template" trigger inside the `CreateBlockSheet`. When opened, it should present a list of saved `Template` objects. Selecting a template should instantly populate the title, category, and duration fields, allowing the user to rapidly "stamp" a predefined routine onto their calendar.

```

## Task 5.1: Implement Physics-Based Drag-and-Drop Engine

```text
Act as a Principal Frontend Engineer. Create a gesture-based drag-and-drop system for the timeline using a high-performance library like @dnd-kit. The blocks must feel "weighted"; implement spring-based physics so that as a user grabs a block, it elevates, casts a soft shadow, and scales slightly (1.05x). When dropped, the block should snap to the nearest 15-minute grid interval with a smooth, elastic animation.

```

## Task 5.2: Build Dynamic Resize Handles

```text
Act as a Principal Frontend Engineer. Implement interactive resize handles at the bottom of every time block. The user must be able to drag the handle to adjust duration; the block's height should update in real-time, and the temporal UI indicators (start/end time) must dynamically recalculate and snap to the nearest grid step during the drag.

```

## Task 5.3: Develop "Magnetic" Snap Grid Logic

```text
Act as a Principal Frontend Engineer. Write a utility function that calculates the "magnetic" snapping points for block movement. The logic must ensure that as a block approaches the 15-minute grid lines, it experiences a subtle "attraction" force, making it feel intuitive and easy for the user to align tasks perfectly without precise manual input.

```

## Task 5.4: Implement Multi-Block Selection & Batch Dragging

```text
Act as a Principal Frontend Engineer. Build a multi-select mode where holding a "Shift" key or long-pressing a block allows the user to lasso or tap-select multiple blocks. Once grouped, implement the logic to move the entire cluster simultaneously while maintaining the relative time offset between the selected blocks.

```

## Task 5.5: Create "Ghosting" Previews for Movement

```text
Act as a Principal Frontend Engineer. When a user drags a block, render a translucent "Ghost" version of the block at the target destination in real-time. This preview should indicate if the new position is valid or if it will trigger a conflict with an existing event, providing immediate visual feedback before the user commits the drop.

```

## Task 5.6: Implement Haptic/Micro-Interaction Feedback

```text
Act as a Principal Frontend Engineer. Integrate `framer-motion` to handle subtle micro-interactions for all gesture-based movements. This includes "thud" animations when a block hits a boundary, and subtle color-shifting during high-velocity dragging to emphasize the "fluid" and "ethereal" nature of the application's physics.

```

## Task 6.1: Develop the Bento Grid Analytics Engine

```text
Act as a Principal Frontend Engineer. Create a modular `BentoGrid` dashboard component. Each widget must be an isolated, draggable grid item with a glassmorphic aesthetic. Implement responsive reordering logic so that cards fluidly fill gaps when moved or resized, maintaining a perfect "squircle" alignment across the dashboard.

```

## Task 6.2: Build High-Fidelity Data Visualization Widgets

```text
Act as a Principal Frontend Engineer. Implement a set of lightweight, elegant chart components (Focus Time, Task Completion, Energy Levels). Use a library like `recharts` or `visx` to render thin-lined, gradient-filled graphs that adhere to the 2026 design language, ensuring they scale perfectly within the compact Bento grid cells.

```

## Task 6.3: Create Real-Time "Focus Streak" Tracker

```text
Act as a Principal Frontend Engineer. Build a `StreakCounter` widget that dynamically updates based on the user's daily habits. Implement a satisfying, animated circular progress bar that fills up as the user completes tasks, incorporating a "fire" or "glow" particle effect using `framer-motion` when a streak milestone is reached.

```

## Task 6.4: Design Interactive "Time-Spent" Heatmap

```text
Act as a Principal Frontend Engineer. Develop a `HabitHeatmap` widget that visualizes the last 30 days of productivity. Use a color-mapping logic that shifts intensity based on the number of "Deep Work" hours recorded, creating a visual "contribution graph" that feels native to the application's premium aesthetic.

```

## Task 6.5: Implement "Monthly Trends" Comparison View

```text
Act as a Principal Frontend Engineer. Create a `TrendComparison` widget that allows users to toggle between monthly or weekly views. Implement fluid, state-driven transitions for the chart data, ensuring the axes and bars morph smoothly into new positions using `framer-motion` layout animations.

```

## Task 6.6: Build "Insight Feed" Widget

```text
Act as a Principal Frontend Engineer. Develop a `SmartInsight` feed that displays AI-generated productivity summaries. The UI should be a vertically scrolling list of minimal cards. Each card must feature a distinct icon and a "Quick-Action" button (e.g., "Schedule this habit," "Review details") to bridge the gap between analytics and action.

```

---

## Task 7.1: Build "Template Library" Management Interface

```text
Act as a Principal Frontend Engineer. Create a `TemplateManager` interface that lists all user-saved daily routines. Each template card must display a "rhythm bar" (a visual representation of the blocks within the template) and a set of "Quick-Apply" buttons. Use a glassmorphic card design that allows for hover-to-preview functionality, showing the full schedule before it is applied to the live calendar.

```

## Task 7.2: Implement "Routine Construction" Canvas

```text
Act as a Principal Frontend Engineer. Build a dedicated "Construction Canvas" where users can drag and drop blocks from a library into a clean 24-hour template grid. Ensure this canvas is separate from the "Live" timeline to avoid accidental data overwrites. Include a "Save as Template" button that serializes the current grid layout into a JSON object stored in the `templates` slice of the state.

```

## Task 7.3: Build Recurrence Logic Engine

```text
Act as a Principal Frontend Engineer. Develop a `RecurrenceEngine` that calculates the scheduling of a template based on custom rules (e.g., "Every 2nd Tuesday," "Weekdays only"). Create a visual "Calendar Picker" where users can toggle active days, and implement a utility function to validate these rules against the current system date.

```

## Task 7.4: Implement "Template-to-Live" Syncing

```text
Act as a Principal Frontend Engineer. Create a synchronization service that "flattens" a selected template into concrete `TimeBlock` instances on the active calendar. Include a conflict-detection layer that prompts the user to either "Append" the template blocks around existing tasks or "Overwrite" the day entirely with the new routine.

```

## Task 7.5: Build Routine Versioning & Snapshotting

```text
Act as a Principal Frontend Engineer. Implement a "Version History" system for templates. Every time a template is updated, store a snapshot of its previous state in IndexedDB. Add a "Restore" button to the template menu, allowing users to revert to a previous iteration of their routine if their new configuration isn't working for their energy levels.

```

## Task 7.6: Create "Template Analytics" Comparison Widget

```text
Act as a Principal Frontend Engineer. Build a comparison tool that overlays a selected template against the user’s actual performance data from the previous week. Visually highlight discrepancies (e.g., "Template scheduled 4 hours of Deep Work, but you only achieved 2") to help users iteratively improve their routine design.

```

---



## Task 8.1: Build OAuth2 Authentication Flow for External Calendars

```text
Act as a Principal Frontend Engineer. Implement a secure OAuth2 authentication flow for Google and Apple calendars. Create a "Connect Account" interface that handles the token exchange securely and stores encrypted refresh tokens in the local database. Ensure the UI provides a clear, high-trust visual state during the handshake process.

```

## Task 8.2: Implement Calendar Event Fetching Service

```text
Act as a Principal Frontend Engineer. Develop an asynchronous service to pull calendar events from external providers. Create a normalization layer that maps incoming heterogeneous data (Google's structure vs. Apple's) into our internal `TimeBlock` interface. Ensure the service handles batching and rate limiting to maintain app performance.

```

## Task 8.3: Build Real-Time Conflict Detection Engine

```text
Act as a Principal Frontend Engineer. Create a reactive collision detection system that monitors both local and synced external events. Implement an algorithm that detects overlaps in real-time and updates the UI to visually flag these conflicts using a soft border highlight or a "Conflict" badge on the affected time blocks.

```

## Task 8.4: Create External Event "Read-Only" UI Wrapper

```text
Act as a Principal Frontend Engineer. Build a specialized component wrapper for synced events. These blocks must be visually distinct—using lower opacity or a "ghosted" aesthetic—and must be non-editable by the user. Ensure the UI clearly communicates that these events are managed externally and provide a "Manage in Source" link.

```

## Task 8.5: Implement Bi-Directional Sync Reconciliation

```text
Act as a Principal Frontend Engineer. Develop a synchronization reconciliation utility that resolves changes between the local state and external calendars. When a user modifies an external event's metadata locally, the engine must queue an update request to the external API and handle optimistic UI updates to ensure the application feels responsive.

```

## Task 8.6: Design "Sync-Status" Global Indicator

```text
Act as a Principal Frontend Engineer. Create a persistent "Sync Status" component in the navigation shell. It should indicate the health of all connected accounts using a subtle, minimalist indicator (e.g., a small dot that pulses green when active, or turns a muted amber if a sync error occurs), providing immediate peace of mind regarding data integrity.

```

## Task 9.1: Build End-to-End Encryption (E2EE) Layer

```text
Act as a Principal Frontend Engineer. Implement a client-side encryption layer using Web Crypto API. All user-sensitive data (calendar events, tasks, notes) must be encrypted before persistence in IndexedDB. Create a key management system that generates a unique user-specific master key, ensuring the application remains zero-knowledge.

```

## Task 9.2: Implement Local-First Data Sync Engine

```text
Act as a Principal Frontend Engineer. Develop a "Local-First" synchronization engine that prioritizes local IndexedDB access for instant load times. Implement a background synchronization process that detects network connectivity changes, resolves state conflicts using a Last-Write-Wins (LWW) strategy, and keeps the remote state in parity without blocking the main UI thread.

```

## Task 9.3: Build "Danger Zone" Destruction Protocol

```text
Act as a Principal Frontend Engineer. Create a "Nuclear Option" UI for total account and data destruction. Implement a multi-step confirmation flow requiring a deliberate, physical-feeling gesture (e.g., a "Slide to Delete" slider). Ensure the service wipes both the IndexedDB store and triggers a cascaded request to invalidate remote server tokens and cached data.

```

## Task 9.4: Develop Privacy-Focused Telemetry Wrapper

```text
Act as a Principal Frontend Engineer. Build a custom analytics wrapper that strips PII (Personally Identifiable Information) before sending logs to telemetry services. Implement a "Do Not Track" toggle in the settings that, when enabled, completely disables all network-bound event logging, ensuring the user's workflow remains strictly private.

```

## Task 9.5: Create Audit & Activity Log Dashboard

```text
Act as a Principal Frontend Engineer. Build a high-transparency "Activity Audit" view. This should display a chronological, read-only list of every major data event—syncs, manual edits, and account changes. Use a minimalist, list-based UI that allows users to verify the integrity and provenance of their data over time.

```

## Task 9.6: Implement "Secure Offline Mode" Visual Indicator

```text
Act as a Principal Frontend Engineer. Design a global "Offline/Secure" status indicator that appears when the app is running in a disconnected state. Ensure the UI clearly distinguishes between "Synced" (End-to-End Encrypted) and "Pending Sync," providing users with absolute certainty about the security and state of their information.

```

## Task 10.1: Develop "Live Activity" System (iOS/Android)

```text
Act as a Principal Frontend Engineer. Create a bridge between the application state and the OS-level "Live Activity" (e.g., Dynamic Island or Lock Screen widgets). The engine must push high-priority updates (e.g., "Time remaining in current focus block") to the system-level widget, ensuring the user stays informed without needing to unlock their device.

```

## Task 10.2: Build Desktop "Menu Bar" Companion

```text
Act as a Principal Frontend Engineer. Develop a lightweight desktop companion (using Tauri or Electron) that resides in the system tray. The UI should be a hyper-minimalist "popover" that mirrors the "Now & Next" state of the calendar, allowing for one-click status updates or task completion without switching windows.

```

## Task 10.3: Create "Cross-Device" Hand-off Logic

```text
Act as a Principal Frontend Engineer. Implement a synchronization protocol that enables seamless hand-off between mobile and desktop instances. If a user is actively editing a block on one device, the other instance must receive a "State Locked" signal to prevent race conditions, using WebSockets for near-instant cross-device state awareness.

```

## Task 10.4: Develop Context-Aware "Adaptive" UI

```text
Act as a Principal Frontend Engineer. Build an orchestration layer that detects the user's environment (e.g., "Workplace Network," "Traveling," "Home"). Automatically adjust the interface—such as muting notifications when in "Deep Work" zones or surfacing "External Sync" status when the user is moving between timezones—to provide a truly personalized, ambient experience.

```

## Task 10.5: Implement "Focus Mode" System-Wide Integration

```text
Act as a Principal Frontend Engineer. Integrate with system-level focus modes (e.g., Apple Focus or Windows Focus Assist). When the user enters a "Deep Work" block in the app, the engine should send a trigger to the OS to silence non-essential notifications, creating a hardware-software bridge that protects the user's time.

```

## Task 10.6: Build "Universal Share" Action Extension

```text
Act as a Principal Frontend Engineer. Create a system-wide Share Extension that allows users to send content (e.g., emails, URLs, documents) from any app directly into the "New Block" creation flow. The logic should automatically parse the shared content and suggest a time block duration and category, turning system-wide input into an actionable calendar item.

```


## Task 11.1: Develop "Energy-Aware" Intelligent Scheduling

```text
Act as a Principal AI Engineer. Create an algorithmic layer that analyzes the user's "Productivity Rhythm." By correlating completed tasks with completion timestamps, the engine should suggest optimal time slots for "Deep Work" versus "Admin Work," automatically proposing these slots when a user initiates the "New Block" flow.

```

## Task 11.2: Build "Adaptive Buffer" Auto-Padding

```text
Act as a Principal AI Engineer. Implement an intelligent padding engine. Instead of fixed breaks, analyze task-completion trends to automatically insert "buffer" blocks (e.g., 5-15 minutes) before high-intensity meetings or complex tasks to account for cognitive fatigue and transit time.

```

## Task 11.3: Create "Task Decomposition" AI Assistant

```text
Act as a Principal AI Engineer. Build an AI-driven tool that breaks down large, abstract tasks (e.g., "Write Project Proposal") into actionable, granular sub-tasks. The UI should present these as a checklist within the block, allowing the user to track progress iteratively throughout the duration of the time block.

```

## Task 11.4: Implement "Context Switching" Analysis

```text
Act as a Principal AI Engineer. Develop an analytical tool that tracks the frequency of context switches within the calendar. Identify "fragmented days" where too many short, unrelated tasks are scheduled. The UI should surface an "Efficiency Score" and suggest consolidation strategies to group similar tasks together.

```

## Task 11.5: Build "Energy-Trend" Visualization Widget

```text
Act as a Principal AI Engineer. Design a widget that maps energy levels against task categories. Use a sophisticated radar chart or line graph that visualizes the relationship between the user’s peak performance hours and the types of work they are performing, enabling data-driven schedule optimization.

```

## Task 11.6: Create "Smart Rescheduling" Recovery Logic

```text
Act as a Principal AI Engineer. Develop a "Rescue Mode" logic. If a user misses a significant portion of their daily tasks, the AI should propose a "Recovery Plan"—a streamlined version of the day that re-prioritizes essential items and shifts secondary tasks, ensuring the user feels empowered rather than overwhelmed.

```


## Task 12: Performance Optimization & Rendering Engine

* **Task 12.1: Virtualize Timeline Rendering**
```text
Act as a Senior Performance Engineer. Implement windowing for the timeline component using `tanstack-virtual` to ensure only the currently visible 24-hour window (or specific viewport slice) is rendered to the DOM, preventing performance degradation with high block counts.

```


* **Task 12.2: Implement Memoization Strategy**
```text
Act as a Senior Performance Engineer. Apply `React.memo` and `useMemo` hooks across the component tree to prevent unnecessary re-renders during state updates, specifically focusing on individual time blocks and grid cells.

```


* **Task 12.3: Offload Data Transformation to Web Workers**
```text
Act as a Senior Performance Engineer. Move heavy logic, such as sorting thousands of time blocks or calculating complex recurring routine patterns, into a dedicated Web Worker to ensure the main UI thread remains completely responsive at 60fps.

```


* **Task 12.4: Asset Loading & Code Splitting**
```text
Act as a Senior Performance Engineer. Configure route-based code splitting and lazy-loading for heavy modules (like the Analytics Dashboard or Settings) to reduce the initial bundle size and speed up the "Time to Interactive" (TTI).

```


* **Task 12.5: Optimize Image & Icon Delivery**
```text
Act as a Senior Performance Engineer. Replace heavy iconography and assets with an optimized SVG sprite sheet or inline code, ensuring zero-latency rendering of UI elements without external network dependencies.

```


* **Task 12.6: Monitor Runtime Performance Metrics**
```text
Act as a Senior Performance Engineer. Integrate performance tracking using the Web Vitals library to monitor LCP (Largest Contentful Paint) and INP (Interaction to Next Paint), setting up alerts to catch regressions during development.

```


## Task 13: Accessibility (A11y) & Inclusive Design Suite

* **Task 13.1: Semantic ARIA Implementation**
```text
Act as a Principal Accessibility Engineer. Audit and refactor all custom UI components (the Bento grid, timeline blocks, and bottom sheets) to use appropriate ARIA roles, states, and properties. Ensure that every interactive element has a clear, descriptive aria-label that communicates state changes (e.g., "Block moved," "Task completed").

```


* **Task 13.2: Robust Keyboard Navigation System**
```text
Act as a Principal Accessibility Engineer. Implement a complete keyboard-accessible interaction model. Users must be able to navigate the entire timeline and dashboard using only the keyboard (Tab for focus, Enter to select, Arrow keys to shift time blocks). Ensure all focus states are visible and clearly adhere to the "Dynamic Etherealism" aesthetic.

```


* **Task 13.3: High-Contrast & Colorblind Support Mode**
```text
Act as a Principal Accessibility Engineer. Develop a high-contrast theme variant that maintains the glassmorphic aesthetic while ensuring a minimum 4.5:1 contrast ratio for all text and UI elements. Add support for "Patterns" or "Shapes" as a secondary visual identifier for the color-coded Category Orbs to aid colorblind users.

```


* **Task 13.4: Dynamic Font Scaling & Text Resizing**
```text
Act as a Principal Accessibility Engineer. Ensure the entire layout is responsive to system-level text-size preferences. Use `rem` and `em` units exclusively for typography and spacing, allowing the application to scale cleanly without breaking the Bento grid or overlapping timeline blocks.

```


* **Task 13.5: Screen Reader Optimization (A11y Live Regions)**
```text
Act as a Principal Accessibility Engineer. Configure `aria-live` regions for critical system feedback. Ensure that users relying on screen readers are notified of non-visual changes, such as the successful scheduling of a new block, synchronization status updates, or collision warnings, without interrupting their current workflow.

```


* **Task 13.6: Inclusive Motion & Reduced Motion Preferences**
```text
Act as a Principal Accessibility Engineer. Implement a global `prefers-reduced-motion` hook. Respect system-level accessibility settings by disabling or simplifying high-velocity physics-based animations (like the "New Block" spring entrance or "Snap-Away" exit) if the user has requested motion reduction.

```

## Task 14: Automated Testing & Continuous Integration (CI)

* **Task 14.1: Unit Testing with Vitest**
```text
Act as a Principal DevOps Engineer. Set up Vitest to test the core logic functions: time calculations, recurrence rule validation, collision detection algorithms, and state management reducers. Aim for >90% code coverage on all business-logic utilities.

```


* **Task 14.2: End-to-End (E2E) Flow Testing**
```text
Act as a Principal DevOps Engineer. Implement Playwright test suites to simulate critical user paths: "Create a New Block," "Drag and Drop across the timeline," "Sync external calendar," and "Delete account via Danger Zone." Ensure the UI handles network latency simulations correctly.

```


* **Task 14.3: Mock Service Worker (MSW) Implementation**
```text
Act as a Principal DevOps Engineer. Use MSW to mock API responses for external calendar providers (Google/Outlook). This allows for reliable testing of sync, conflict scenarios, and error states without making real network requests, ensuring tests remain fast and deterministic.

```


* **Task 14.4: Component Testing with Testing Library**
```text
Act as a Principal DevOps Engineer. Develop a suite of integration tests for high-value components (TimelineGrid, BentoGrid, CreateBlockSheet) using React Testing Library to verify user interactions and expected DOM updates without relying on implementation details.

```


* **Task 14.5: Automated CI/CD Pipeline Configuration**
```text
Act as a Principal DevOps Engineer. Create a GitHub Actions pipeline that runs linting, type-checking (TypeScript), and the full test suite on every pull request. Require passing status checks before any code can be merged into the main production branch.

```


* **Task 14.6: Visual Regression Testing**
```text
Act as a Principal DevOps Engineer. Integrate Percy or Playwright's built-in visual comparison tool to automatically detect UI regressions. Ensure that any changes to CSS/Styles do not unintentionally break the glassmorphic aesthetics or layout of the core "Dynamic Etherealism" components.

```

## Task 15: "Zen State" Global Ambient Engine

* **Task 15.1: Global Animation Orchestration**
```text
Act as a Principal Creative Engineer. Implement a central motion controller using `framer-motion` that enforces consistent easing curves (cubic-bezier) and duration across the entire app. This ensures that every movement—from a sheet sliding up to a block being dragged—feels like a cohesive, physical interaction.

```


* **Task 15.2: Ambient Shader Backgrounds**
```text
Act as a Principal Creative Engineer. Develop a WebGL-based ambient background shader that creates subtle, shifting gradient flows behind the glassmorphic layers. The shader should respond to time-of-day (warmer, calmer tones in the evening) and user activity (becoming more vibrant during focus sessions).

```


* **Task 15.3: Haptic Feedback Engine**
```text
Act as a Principal Creative Engineer. Integrate the Web Vibration API for mobile devices. Define a library of haptic patterns: a sharp "click" for snapping blocks, a soft "thud" for invalid moves, and a lingering, subtle pulse when a task is marked as complete.

```


* **Task 15.4: Micro-Soundscape Integration**
```text
Act as a Principal Creative Engineer. Implement a high-fidelity audio system for subtle, non-intrusive UI feedback. Use a library like `Howler.js` to trigger "aesthetic" sounds—soft chimes and resonance-based tones—that reinforce the "Ethereal" nature of the application, ensuring they are toggleable and respect system sound settings.

```


* **Task 15.5: Glassmorphism & Depth Calibration**
```text
Act as a Principal Creative Engineer. Fine-tune the CSS backdrop-filter, shadow, and border-light configurations across all themes (Pearl/OLED). Establish a global variable set for blur intensity and surface opacity to ensure the "floating" layer effect remains consistent and premium across different hardware capabilities.

```


* **Task 15.6: State-Dependent "Zen" Transitions**
```text
Act as a Principal Creative Engineer. Design state-driven transitions for the app's global mood. Create a seamless morphing animation that occurs when a user toggles between "Work Mode" (high-contrast, precise) and "Flow Mode" (soft, blurred, and fluid), providing a sense of transformation that helps the user shift their own mindset.

```



---
