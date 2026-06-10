# 02 · Data Model (Type Law)

The complete, production data model. **No `any`.** All times stored as ISO-8601 strings in
UTC with an explicit IANA `timezone`; render in the block's timezone. This model intentionally
supports every feature (completion, templates linkage, multi-tag, clients, recurrence,
notifications, analytics) — earlier drafts were too thin. Extend it, don't shrink it.

```ts
// ---------- Time blocks ----------
export interface TimeBlock {
  id: string;                       // uuid
  title: string;
  description?: string;
  start: string;                    // ISO-8601 UTC
  end: string;                      // ISO-8601 UTC
  timezone: string;                 // IANA, e.g. "Africa/Tunis"
  primaryTagId: string;
  secondaryTagIds: string[];        // analytics metadata, shown as chips
  clientId?: string;                // billable client (Phase 5)
  checklist?: ChecklistItem[];
  status: BlockStatus;              // planned | completed | skipped | in_progress
  source: BlockSource;              // manual | template | recurrence | external
  templateInstanceId?: string;      // links to a TemplateInstance (Phase 6)
  recurrenceId?: string;            // links to a RecurrenceRule (Phase 7)
  externalRef?: ExternalRef;        // synced calendar origin (Phase 10)
  notifications: BlockNotificationConfig;
  isAllDay?: boolean;
  createdAt: string;
  updatedAt: string;
}

export type BlockStatus = 'planned' | 'in_progress' | 'completed' | 'skipped';
export type BlockSource = 'manual' | 'template' | 'recurrence' | 'external';

export interface ChecklistItem { id: string; text: string; done: boolean; }
export interface ExternalRef { provider: CalendarProvider; calendarId: string; eventId: string; readOnly: boolean; }

// ---------- Tags, categories, clients ----------
export interface Tag {
  id: string;
  name: string;
  categoryId?: string;              // optional nesting
  color: ColorValue;                // gradient token OR custom
  icon: string;                     // lucide key
  isClientTag?: boolean;
  createdAt: string;
}
export type ColorValue =
  | { kind: 'gradient'; token: GradientToken }
  | { kind: 'custom'; from: string; to: string };   // hex / P3
export type GradientToken =
  | 'grad-deep-work' | 'grad-health' | 'grad-urgent'
  | 'grad-social' | 'grad-rest' | 'grad-creative' | 'grad-finance';

export interface Category { id: string; name: string; tagIds: string[]; order: number; }
export interface Client { id: string; name: string; tagId: string; hourlyRate?: number; currency?: string; }

// ---------- Templates & routines ----------
export interface Template {
  id: string;
  name: string;
  icon?: string;
  blocks: TemplateBlock[];          // relative or fixed
  version: number;                  // bumped on edit (Phase 6.6)
  createdAt: string; updatedAt: string;
}
export interface TemplateBlock {
  id: string;
  title: string;
  primaryTagId: string;
  timing: { mode: 'fixed'; start: string; end: string }
        | { mode: 'relative'; offsetMin: number; durationMin: number };
  notifications?: BlockNotificationConfig;
}
export interface TemplateInstance {           // a template applied to a date
  id: string; templateId: string; templateVersion: number;
  date: string; blockIds: string[]; overrides: string[];   // ids of locally-edited blocks
}

// ---------- Recurrence ----------
export interface RecurrenceRule {
  id: string;
  target: { kind: 'block'; blockId: string } | { kind: 'template'; templateId: string };
  freq: 'daily' | 'weekly' | 'monthly' | 'custom';
  interval: number;                 // every N units
  byWeekday?: Weekday[];            // weekly: e.g. ['MO','WE','FR']
  byMonthday?: number[];            // monthly: e.g. [1,15]
  cycle?: { onDays: number; offDays: number };   // shift work "3 on / 2 off"
  end: { kind: 'never' } | { kind: 'until'; date: string } | { kind: 'count'; count: number };
  pauses: DateRange[];              // vacation-mode suspensions
  anchorTimezone: string;          // DST-correct expansion
}
export type Weekday = 'MO'|'TU'|'WE'|'TH'|'FR'|'SA'|'SU';
export interface DateRange { startDate: string; endDate: string; }

// ---------- Notifications & alarms ----------
export interface BlockNotificationConfig {
  notifyStart: boolean;
  notifyEnd: boolean;
  preAlarmsMin: number[];           // e.g. [15, 2]
  wrapUpMin?: number;               // end-of-block heads-up
  sound: string;                    // sound id ('default' | soundscape key | 'silent')
  haptic: HapticPattern;
  fadeInSec?: number;               // progressive volume
  persistentOngoing?: boolean;      // tray progress notification
}
export type HapticPattern = 'none' | 'soft' | 'click' | 'double' | 'long' | 'success';

// ---------- Settings ----------
export interface Settings {
  theme: 'system' | 'light' | 'dark';
  accent: string;                   // accent token or custom
  timeFormat: '12h' | '24h';
  firstDayOfWeek: 0 | 1;            // Sun | Mon
  snapMinutes: 5 | 10 | 15;
  defaultBlockMinutes: number;
  defaultNotifications: BlockNotificationConfig;
  highContrast: boolean;
  reduceMotion: 'system' | 'on' | 'off';
  soundsEnabled: boolean;
  hapticsEnabled: boolean;
  e2eeEnabled: boolean;
  telemetryOptIn: boolean;
}

// ---------- Calendar sync ----------
export type CalendarProvider = 'google' | 'apple' | 'outlook';
export interface CalendarConnection {
  id: string; provider: CalendarProvider; accountEmail: string;
  status: 'active' | 'syncing' | 'error' | 'paused';
  direction: 'one_way_in' | 'two_way';
  isolateConflicts: boolean; lastSyncAt?: string;
}

// ---------- Analytics (derived, not stored) ----------
export interface TagStat { tagId: string; minutes: number; blockCount: number; }
export interface AdherenceStat { date: string; plannedMin: number; executedMin: number; score: number; }
export interface Streak { tagId: string; current: number; best: number; }

// ---------- Store shape ----------
export interface AppState {
  blocks: Record<string, TimeBlock>;
  tags: Record<string, Tag>;
  categories: Record<string, Category>;
  clients: Record<string, Client>;
  templates: Record<string, Template>;
  templateInstances: Record<string, TemplateInstance>;
  recurrences: Record<string, RecurrenceRule>;
  connections: CalendarConnection[];
  settings: Settings;
  ui: UIState;
}
export interface UIState {
  theme: 'light' | 'dark';          // resolved
  activeSheet: SheetKind | null;
  selectedDate: string;
  liveMode: boolean;
  zoomLevel: number;
  selectedBlockIds: string[];
  appMode: 'work' | 'flow';
}
export type SheetKind = 'create-block' | 'edit-block' | 'tag-picker' | 'template-apply' | 'conflict' | 'recurrence';
```

**Type guards** (`isTimeBlock`, `isTag`, …) validate any data crossing a boundary (external
calendars, imports, persisted JSON). Export every interface with `export type` for clean
tree-shaking. When a prompt needs a field that isn't here, **add it to this file** and note it.
