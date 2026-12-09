# Mode C: Swiss Graphic & Editorial Wayfinding (Structured Modernism)

**Position on Spectrum:** Disciplined Vignelli architecture, restrained digital wayfinding, Müller-Brockmann asymmetry, and bold monochrome graphic tension.
**Archetypes Covered:** `01` Vignelli Unigrid · `02` Vignelli Wayfinding (Restrained) · `04` Müller-Brockmann Swiss Grid · `05` Basel Modular Grid.

---

## 01. Vignelli Unigrid (NYC / Knoll / NPS Modernism)

- **Lineage:** Massimo Vignelli (*The Vignelli Canon*, 1977 National Park Service Unigrid, Knoll International).
- **Core Philosophy:** Unshakable structural order anchored by a dark horizontal top band, strict flush-left 12-column alignment, hierarchical ink rules (`3–6px` → `2px` → `1px`), and ONE surgical vermilion accent (`< 2–3%` viewport area).

### Design Tokens
```css
--bg: #ffffff;             /* Crisp bright Swiss white */
--surface-band: #111111;   /* Slim structural top band */
--surface-alt: #f5f5f4;
--ink: #0e0e0e;
--ink-muted: #262626;
--ink-meta: #555555;
--rule: #0e0e0e;
--rule-subtle: #dedede;
--accent: #c81e1e;         /* Vignelli Vermilion (#c81e1e / #d92323) — <3% area */
--radius: 0px;
```

### Grid, Typography & Components
- **Grid:** 12-column mathematical Unigrid (`7 / 5` hero split separated by a `1px` vertical hairline, 3-col hairline-divided showcase chambers, `4 / 8` spec section).
- **Typography:** Heavy condensed/bold neo-grotesk display (`-0.04em` tracking, `line-height: 0.94–1.04`, `2.2–4.2rem`) contrasted sharply with small uppercase tracked labels (`0.68–0.76rem`, `+0.08em`). Flush-left rag-right everywhere (`46ch` lead measure).
- **Masthead:** Full-bleed dark Unigrid band (`#111111` / `#0e0e0e`) topped with a `3px` vermilion hairline (apps/utility) or `6px` structural stripe (Dial 2 editorial/posters), crisp uppercase brand mark, uppercase nav, and compact edition/action control.
- **Cards / Showcase:** Zero outer floating boxes—3 contiguous vertical chambers divided by `1px` vertical hairlines, each anchored by a crisp index numeral (`01`, `02`, `03`).
- **Tables / Specs:** Open light tables crowned by a `2px solid #111111` header rule (reserve heavier `4px` bars strictly for editorial chapter dividers—avoid solid black table header slabs).
- **Buttons / CTAs:** Solid `#111111` zero-radius uppercase block button shifting cleanly to `#c81e1e` on hover + `1px–2px` outlined secondary.
- **App / Dashboard Adaptation:** Use a slim black Unigrid bar as the global app header (with a `3px` vermilion top hairline), hairline-divided 3-column summary bands (no floating cards), and open `2px`-ruled light data tables with surgical vermilion active-tab bottom rules.

- **Signature Move:** Anchor the page with a dark horizontal top band + surgical vermilion hairline (`3px` restrained / `6px` expressive), using a strict rule hierarchy instead of cards or shadows.
- **What Breaks It:** Any border-radius, drop shadows, centered body copy, solid black table header slabs on every widget, or adding a second competing brand accent color.

---

## 02. Vignelli Wayfinding (Restrained Information Architecture)

- **Lineage:** Massimo Vignelli & Bob Noorda (*Unimark International* information systems, *The Vignelli Canon*)—distilled into calm, scannable digital utility rather than literal NYC transit signage cosplay.
- **Core Philosophy:** Split-second horizontal scannability achieved through **bright crisp Swiss white (`#FFFFFF`), a single slim `#111111` top band crowned by a `3px` vermilion hairline (`#C81E1E`), a quiet `#F5F5F4` horizontal utility strip, numbered tabs (`01–05`), open `2px`-ruled light tables, crisp `1px` rectangular micro-tags, and quiet directional arrows (`→`)**—with **zero circles** and `< 2%` accent coverage.

### Design Tokens
```css
--bg: #ffffff;             /* Bright crisp Swiss white */
--surface-band: #f5f5f4;   /* Quiet secondary strip & side panel */
--surface-header: #111111; /* Slim dark top band ONLY */
--ink: #111111;
--ink-muted: #404040;
--ink-meta: #666666;
--rule-subtle: #e0e0de;
--rule-strong: #111111;    /* 2px open section & table headers */
--accent: #c81e1e;         /* Surgical vermilion hairline & alert (<2% area) */
--signal-pos: #146c43;     /* Muted architectural green (telemetry/gains) */
--signal-warn: #8a5a00;    /* Muted ochre caution (telemetry/status) */
--radius: 0px;             /* Pure 0px geometry everywhere — zero circles */
```

### Grid, Typography & Components
- **Grid:** Strict 12-column horizontal wayfinding grid: slim masthead + quiet light utility/ticker strip, 3-chamber hairline summary bands, `1.7fr / 1fr` primary editorial + sidebar splits, and open `3×4` hairline KPI/status matrices. Zero floating boxes.
- **Typography:** Crisp neo-grotesk headings (`-0.035em` tracking, `line-height: 1.06`) paired with tracked uppercase monospace (`+0.08em–0.12em`) kickers, section indices (`01`, `02`, `03`), and tabular numbers (`font-variant-numeric: tabular-nums`).
- **Masthead:** Slim `#111111` top bar with a `3px solid #c81e1e` top hairline (never a heavy `6px` slab or circular brand disc), crisp white uppercase brand title + quiet monospace edition subtitle, sitting directly above a quiet `#f5f5f4` horizontal strip divided by `1px` vertical hairlines.
- **Navigation / Tabs:** Numbered Swiss editorial tabs (`01 Today`, `02 Themes`, `03 Regime`...) on `#ffffff` over a `2px solid #111111` baseline; active tab marked strictly by a `3px` vermilion bottom bar (`box-shadow: inset 0 -3px 0 #c81e1e`) and high-contrast ink—zero pills or circles.
- **Semantic Status & Micro-Tags:** Sharp `0px` rectangular `1px` outlined tags (`font-family: var(--font-mono)`, `0.66rem`, uppercase, `+0.08em` tracking, `#cccccc` border by default; `#c81e1e` or `#146c43` border strictly for genuine alerts or emerging signals). **Never circular colored discs.**
- **Tables & Directories:** Open Swiss editorial tables with **light `2px solid #111111` bottom-ruled headers** (never solid black header slabs), `1px solid #e2e2e0` row dividers, subtle `#f7f7f6` hover fill, right-aligned tabular figures, and quiet right-hand `→` action cues.
- **Buttons / CTAs:** Crisp `1px` outlined uppercase monospace controls on the dark masthead shifting cleanly to `#c81e1e` on hover; solid `#111111` `0px` rectangles or bare `→` directional text actions inside content bands.
- **App / Dashboard Adaptation:** The canonical light-mode grammar for data-dense apps, financial cockpits, operational dashboards, multi-tab briefings, directories, and technical tools where split-second scanning must stay crisp and calm all day.

- **Signature Move:** Translate Vignelli's wayfinding discipline—bright pure white (`#FFFFFF`), clear numeric indexing (`01–05`), quiet rectangular `1px` tags, open `2px`-ruled light tables, and a single slim `#111111` + `3px` vermilion header band—without resorting to transit cosplay.
- **What Breaks It:** Literal NYC MTA subway pastiche (colored circular route discs like `(1)` `(A)` `(M)`, stacked all-black signboard boxes across every section, four-color primary rainbow badges), solid black table header slabs, any `border-radius`, or accent coverage exceeding `2–3%`.

---

## 04. Müller-Brockmann Swiss Grid (International Typographic Style)

- **Lineage:** Josef Müller-Brockmann (*Grid Systems in Graphic Design*, Zurich Tonhalle concert posters).
- **Core Philosophy:** Mathematical asymmetric tension—keep Columns 1–4 deliberately sparse (holding only cobalt metadata, section numerals, or empty void) while locking every major content block to **Grid Line 5**.

### Design Tokens
```css
--bg: #f3f2ee;
--ink: #111111;
--ink-muted: #2b2b2b;
--rule: #111111;
--rule-subtle: #c6c4bc;
--accent: #0047ab;   /* Zurich Cobalt */
--radius: 0px;
```

### Grid, Typography & Components
- **Grid:** Strict `12-column` grid (`column-gap: clamp(12px, 1.8cqi, 20px)`):
  - `cols 1–4`: Logo, cobalt chapter index (`01`, `02`), date/location notes, or pure empty void.
  - `cols 5–12`: Navigation, monumental headline, visual artwork, 3-col catalog, spec table, manifesto, and colophon.
- **Typography:** Tight negative-tracked ExtraBold grotesk (`-0.045em`, `line-height: 0.92`, `2.5–4.7rem`) strictly flush-left rag-right.
- **Cards / Columns:** Inside cols `5–12`, 3 columns crowned by `3px solid #111111` top bars (no side/bottom borders) with cobalt role labels.
- **Tables:** Subtle `#c6c4bc` horizontal rules locked neatly inside cols `5–12`.
- **Buttons / CTAs:** Solid Zurich Cobalt (`#0047ab`) primary rectangle + `1.5px solid #111111` secondary.
- **App / Dashboard Adaptation:** Ideal for documentation, case studies, analytical reports, and minimalist SaaS settings where left cols `1–3` hold sticky section indices/filters and cols `4–12` form one unbroken reading/work spine.

- **Signature Move:** Keep the left third of a 12-column grid nearly empty so every piece of content locks to one hypnotic vertical spine.
- **What Breaks It:** Stuffing extra widgets/cards into the empty left columns (destroying the asymmetric tension).

---

## 05. Basel Modular Grid (Armin Hofmann / Emil Ruder)

- **Lineage:** Basel School of Design (Emil Ruder *Typographie*, Armin Hofmann).
- **Core Philosophy:** Radical pure black-and-white graphic tension where alternating inked chambers (`#000000`, `#ffffff`, `#f2f2f2`) and giant geometric numerals (`01`, `04`) act as the primary artwork—zero accent hue required.

### Design Tokens
```css
--bg: #ffffff;
--surface-dark: #000000;
--surface-mid: #f2f2f2;
--ink: #000000;
--ink-muted: #333333;
--rule: #000000;
--radius: 0px;
--font-display: "Futura", "Space Grotesk", "Helvetica Neue", sans-serif;
```

### Grid, Typography & Components
- **Grid:** Rigid `1fr / 2fr` structural chambers bounded by `2px solid #000000` walls; 3-column modular catalog with middle chamber tinted `#f2f2f2`.
- **Typography:** Geometric sans Bold with sculptural oversized numerals (`4.5–8.5rem` in hero chamber, `3rem` in catalog chambers).
- **Hero:** Left `1/3` solid black chamber holding giant white numeral (`04`) beside right `2/3` stark white headline & geometric visual.
- **Buttons / CTAs:** Pure `#000000` solid & `2px` outlined rectangles.
- **Graphic Energy Usage:** Borrow oversized architectural numerals and alternating inverted black/white chambers (Dial 2) to make monochrome interfaces feel bold, kinetic, and unmistakable.

- **Signature Move:** Prove hierarchy works in 100% black, white, and one neutral gray using inverted chambers and giant scale before adding any color.
- **What Breaks It:** Pastel tints, soft grays, drop shadows, or weakening the `2px` black grid walls.
