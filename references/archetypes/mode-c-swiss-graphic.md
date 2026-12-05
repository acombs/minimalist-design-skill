# Mode C: Swiss Graphic & Wayfinding (Structured & Playful Modernism)

**Position on Spectrum:** Bold graphic architecture, Vignelli discipline, kinetic wayfinding signals, and structured playful accents.
**Archetypes Covered:** `01` Vignelli Unigrid · `02` Vignelli Wayfinding · `04` Müller-Brockmann Swiss Grid · `05` Basel Modular Grid.

---

## 01. Vignelli Unigrid (NYC / Knoll / NPS Modernism)

- **Lineage:** Massimo Vignelli (*The Vignelli Canon*, 1977 National Park Service Unigrid, Knoll International).
- **Core Philosophy:** Unshakable structural order anchored by a thick horizontal black top band, strict flush-left 12-column alignment, hierarchical ink rules (`6px` → `4px` → `1px`), and ONE surgical vermilion accent (`< 3%` viewport area).

### Design Tokens
```css
--bg: #ffffff;
--surface-band: #0e0e0e;
--surface-alt: #f4f4f2;
--ink: #0e0e0e;
--ink-muted: #262626;
--ink-meta: #555555;
--rule: #0e0e0e;
--accent: #d92323;   /* Vignelli Vermilion — <3% area */
--radius: 0px;
```

### Grid, Typography & Components
- **Grid:** 12-column mathematical Unigrid (`7 / 5` hero split separated by a `1px` vertical hairline, 3-col hairline-divided showcase chambers, `4 / 8` spec section).
- **Typography:** Heavy condensed/bold neo-grotesk display (`-0.04em` tracking, `line-height: 0.94`, `2.3–4.2rem`) contrasted sharply with small uppercase tracked labels (`0.72–0.76rem`, `+0.08em`). Flush-left rag-right everywhere (`46ch` lead measure).
- **Masthead:** Full-bleed solid black Unigrid band (`#0e0e0e`) topped with a `6px solid #d92323` structural stripe, white bold brand mark, uppercase nav, and compact vermilion edition/action tag.
- **Cards / Showcase:** Zero outer floating boxes—3 contiguous vertical chambers divided by `1px solid #0e0e0e` vertical hairlines, each anchored by a bold index numeral (`01`, `02`, `03`).
- **Tables / Specs:** `4fr` section header crowned by a `4px solid #0e0e0e` top bar opposite an `8fr` crisp `1px`-ruled horizontal table.
- **Buttons / CTAs:** Solid `#0e0e0e` zero-radius uppercase block button shifting cleanly to `#d92323` on hover + `2px` outlined secondary.
- **App / Dashboard Adaptation:** Use the thick black Unigrid bar as the global app header (with `4–6px` vermilion top edge), hairline-divided 3-column metric bands (no floating cards), and crisp black-ruled data tables with surgical vermilion active-tab indicators.

- **Signature Move:** Anchor the top of the page with a thick black horizontal band + `6px` vermilion stripe, using a strict rule hierarchy (`6px`, `4px`, `1px`) instead of cards or shadows.
- **What Breaks It:** Any border-radius, drop shadows, centered body copy, or adding a second accent color.

---

## 02. Vignelli Wayfinding (1970 NYC MTA Subway Signage)

- **Lineage:** Massimo Vignelli & Bob Noorda (Unimark International, 1970 NYCTA Graphics Standards Manual).
- **Core Philosophy:** High-contrast utilitarian signage with **playful-yet-disciplined semantic color coding**: stark black overhead signboards, crisp white horizontal divider rules, directional arrows (`→`, `↓`), and circular colored route badges.

### Design Tokens
```css
--bg: #f5f5f3;
--surface-sign: #080808;
--surface-white: #ffffff;
--ink: #080808;
--ink-on-sign: #ffffff;
--badge-red: #ee352e;
--badge-blue: #0039a6;
--badge-green: #00933c;
--badge-amber: #fccc0a;
--radius-frame: 0px;
--radius-badge: 50%; /* Strictly for circular route/step discs */
```

### Grid, Typography & Components
- **Grid:** Stacked horizontal signboard bands + full-width tabular directory rows (built for split-second horizontal scanning).
- **Typography:** Crisp sentence-case medium/bold grotesk (`-0.025em`), high x-height, generous contrast.
- **Masthead:** Solid `#080808` sign band with `14px` top padding above the signature `2px solid #ffffff` horizontal rule, circular brand disc (`K`), and white links.
- **Directory / Objects:** Full-width horizontal rows (`1px solid #080808` borders) pairing a `30px` colored circular disc (`1`, `2`, `3`), bold title/role, description, tabular price/metric, and right-hand directional arrow (`→`).
- **Tables / Specs:** High-contrast timetable inside a `2px solid #080808` frame—solid black left key column (`#080808`, white text) opposite bold white value cells.
- **Buttons / CTAs:** Solid inverted white-on-black (`#ffffff` on `#080808`) rectangular action buttons prefixed with `→`.
- **Playful Accent Usage:** This is the canonical source for **Playful Dial = 2**—borrow the circular semantic badges (`22–30px` discs encoding categories, steps, statuses, or sections) and directional arrows to inject joyful graphic clarity without losing discipline.
- **App / Dashboard Adaptation:** Phenomenal for onboarding flows, multi-step tools, status dashboards, navigation directories, and catalogs where users need instant visual wayfinding.

- **Signature Move:** Pair stark black-and-white signage architecture with small, circular color-coded badges used strictly as semantic identifiers (categories, statuses, steps).
- **What Breaks It:** Using colored discs randomly without consistent meaning, softening the black/white contrast, or rounding rectangular containers.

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
- **Playful Accent Usage:** Borrow oversized architectural numerals and alternating inverted black/white chambers to make monochrome interfaces feel bold, kinetic, and unmistakable.

- **Signature Move:** Prove hierarchy works in 100% black, white, and one neutral gray using inverted chambers and giant scale before adding any color.
- **What Breaks It:** Pastel tints, soft grays, drop shadows, or weakening the `2px` black grid walls.
