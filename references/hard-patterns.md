# The "Hard 40%" Modernist Pattern Pack

Minimalist UIs rarely fail on headers or buttons—they break on **charts, layered overlays, motion, mobile collapse, and async states**. Load this reference whenever designing a real web app, dashboard, or interactive tool in Phase 2 or compiling `DESIGN.md` in Phase 4.

---

## 1. Tufte–Vignelli Data Visualization Grammar

Strip chartjunk to maximize the **data–ink ratio** (Edward Tufte) inside Vignelli's structural grid:

- **Zero Chart Boxes & Heavy Grids:** Never wrap charts in bordered boxes with 4-sided gridlines or shaded gradient area fills. Use **at most 2–3 whisper-faint horizontal reference hairlines** (`1px solid var(--rule-subtle)`) and zero vertical gridlines.
- **Line Weight Hierarchy:** Primary data series `1.5px–2px` (`stroke-linecap="square"` or `"butt"`); moving averages / secondary benchmarks `1px` dashed (`stroke-dasharray="3 3"`) in muted neutral (`var(--ink-meta)`); zero-baseline `1px solid var(--ink-primary)`.
- **Direct Labeling Over Legends:** Place the ticker, series name, and latest tabular value directly at the right end of the line whenever `≤ 3` series exist. Ban floating rounded legend pills.
- **Signal-Restrained Series Palette:**
  - Single-series trend: `var(--ink-primary)` (`#111111` light / `#F0F0EC` dark).
  - Directional / financial semantics: Muted architectural green (`#146C43` light / `#7FB08C` dark), surgical crimson (`#C81E1E` light / `#D47575` dark), muted ochre (`#8A5A00` light / `#C9A76A` dark). **Never neon Chart.js defaults or 8-color rainbows.**
- **Micro-Sparklines (Inside Tables & Matrices):** `72×22px` (tables) or `180×32px` (KPI cells), `1.5px` stroke, zero axes, zero fill, crisp endpoint coordinate only when hovering.
- **Crosshair & Hover Popover:** Vertical `1px dashed var(--ink-meta)` crosshair + crisp zero-shadow popover (see Section 2) showing exact date + right-aligned `tabular-nums` values with true mathematical minus signs (`−`, U+2212).

---

## 2. Zero-Shadow Elevation & Layering System

Because blurred drop shadows (`box-shadow: 0 10px 30px rgba(...)`) are strictly banned, **floating layers must separate from the canvas through crisp architectural contrast**:

| Layer Type | Light Ground (`#FFFFFF` / `#FAF9F6`) | Dark Ground (`#0A0A0A` / `#131210`) |
| :--- | :--- | :--- |
| **Sticky Masthead / Table Header** | Solid `var(--bg-canvas)` + `2px solid #111111` bottom rule (never soft shadow fade) | Solid `var(--bg-canvas)` + `1px solid rgba(240,240,236,0.22)` bottom rule |
| **Hover Tooltip / Chart Popover** | **Option A (Inverted):** `#111111` background, `#FFFFFF` ink, `0px` radius.<br>**Option B (Framed):** `#FFFFFF` background, `2px solid #111111` frame, `0px` radius. | `#181816` surface + `1px solid rgba(240,240,236,0.34)` crisp perimeter, `0px` radius |
| **Dropdown Menu / Select Panel** | `#FFFFFF` surface, `1px solid #111111` outer frame + `2px solid #111111` top cap, `1px` row dividers | `#141412` surface, `1px solid rgba(240,240,236,0.28)` outer frame |
| **Modal Dialog / Slide-Over Drawer** | Flat neutral scrim (`rgba(17, 17, 17, 0.42)`, **zero `backdrop-filter: blur`**) + `#FFFFFF` dialog framed by `2px solid #111111` (`3px` top accent hairline optional) | Flat dark scrim (`rgba(0, 0, 0, 0.72)`, **zero blur**) + `#121210` dialog framed by `1px solid rgba(240,240,236,0.3)` |
| **Status Toast / Inline Confirmation** | Inverted `#111111` bar with `#FFFFFF` monospace message, `0px` corners, pinned `16px` from bottom-right | Inverted `#F0F0EC` bar with `#0A0A0A` monospace message, `0px` corners |

> **Hard Ban:** Never use `backdrop-filter: blur(...)` glassmorphism or multi-layered drop shadows to fake depth.

---

## 3. Mechanical Motion Physics (Dieter Rams Detents)

Swiss and Braun interfaces feel like **precision physical instruments**, not bouncy cartoons:

- **Instantaneous State Flips (`0ms–60ms`):** Color polarity swaps on buttons, hover row tints, tab underlines, and focus outlines should snap immediately—delayed color fades feel mushy.
- **Mechanical Detents (`120ms–160ms`):** Drawers, accordions, modal entrances, and tab-panel reveals use crisp deceleration with **zero overshoot**:
  ```css
  --ease-detent: cubic-bezier(0.2, 0, 0, 1);
  --dur-snap: 80ms;
  --dur-detent: 140ms;
  ```
- **Banned Motion:** Spring/elastic overshoots (`cubic-bezier(..., 1.4)`), card `transform: scale(1.02)` hover zoom, floating parallax scroll effects, and decorative looping animations.
- **Reduced Motion:** Always wrap non-essential transitions inside `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; } }`.

---

## 4. Mobile (`390px`) Swiss Reduction Patterns

A 12-column grid must stay calm and legible on a `390px` phone without turning into cramped soup:

1. **Keep the Spine, Drop Secondary Columns:** Collapse multi-column heroes, 3-chamber summaries, and sidebars into a single flush-left vertical column separated by `1px` full-bleed horizontal rules (`padding-inline: 16px`).
2. **Table Priority Tiering (Never Squish 8 Columns):**
   - **Priority 1 (Always visible):** Identifier (Ticker/Name), Primary Signal Metric (e.g., `1M %` or Status).
   - **Priority 2 (Visible if ≤ 4 total cols):** Secondary immediate delta (`1D %` or Breadth).
   - **Priority 3 (Hide `< 680px` via `.hide-sm`):** Sparklines, intermediate lookbacks, secondary reference prices—accessible via tap-to-inspect drawer/popover.
3. **Horizontal Utility / Ticker Strips:** Use clean `overflow-x: auto; scroll-snap-type: x proximity;` with fixed `min-inline-size: 96px` cells separated by `1px` vertical hairlines—no scrollbar clutter (`scrollbar-width: thin`).
4. **Touch Targets Without Bloating Desktop:** Maintain `≥ 44px` vertical tap height on mobile nav tabs, clickable table rows, and action buttons while keeping visual chrome razor-thin.
5. **Typography Clamp Floor:** Display headings scale cleanly down to `1.5rem` (`24px`) on `390px` viewports; body copy never drops below `14px`, and micro metadata never drops below `11px` (`0.6875rem`).

---

## 5. Empty, Loading, Stale-Data & Error States

Real applications spend significant time outside the happy path. Keep every non-ideal state strictly inside the modernist grammar:

- **Loading / Fetching:** Never render neon spinning rings or rounded pulsing gray pill skeletons. Use crisp hairline bars with a flat monochrome progress line (`height: 2px; background: var(--ink-primary)`) or static hairline placeholder rows labeled in tracked uppercase mono (`LOADING MARKET BRIEF · SYNCING 90 SOURCES`).
- **Empty State:** A crisp `1px solid var(--rule-subtle)` hairline frame with generous vertical padding (`48px`), a short uppercase mono code (`00 · NO MATCHING RECORDS`), a 1-sentence flush-left explanation, and at most one sharp `0px` reset action (`CLEAR FILTERS →`).
- **Stale / Offline Data Banner:** A `1px` hairline band with a `3px` left ochre bar (`#8A5A00` light / `#C9A76A` dark) stating exact staleness timestamp (`DATA STALE · LAST SYNC 12:27 PM ET · RETRY →`)—no alarmist full-width yellow banners.
- **Error / Validation State:**
  - *Inline field error:* `2px solid var(--status-danger)` border + concise mono message directly below (`REQUIRED: ENTER A VALID TICKER`).
  - *Section/API failure:* Crisp `2px solid var(--status-danger)` top bar on a neutral band with diagnostic code and one solid `RETRY` button—never sad-face illustrations or pastel pink alert bubbles.
