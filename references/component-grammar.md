# Component-by-Component Grammar & Remix Rules

Use this reference in **Phase 3 (Pick or Remix)** whenever combining components across archetypes, or to explain minimalist design decisions in plain English.

---

## 1. Component Vocabulary Matrix

### Masthead / Navigation
- **Unigrid Band (`01`, `02`):** Slim full-bleed dark bar (`#111111`) anchored by a `3px` vermilion hairline (`02`, restrained utility) or `4–6px` editorial stripe (`01`, bold editorial), paired in `02` with a crisp bright `#ffffff` canvas, quiet `#f5f5f4` utility strip, and numbered `01–05` tabs over a `2px` baseline (`3px` active bottom rule).
- **Col-5 Spine Nav (`04`):** Brand locked in cols `1–3`, nav links begin sharply at Grid Line 5 above a `2px` full-width rule.
- **Machined Bezel (`06`):** Warm aluminum header strip (`#edede7`), lowercase brand wordmark + `8px` green power LED, separated by a `1px` seam.
- **CAD Document Bar (`10`):** Monospace document ID (`BRAND // DOC-01`), safety-orange `REV` badge, slash-prefixed routes (`/Objects`).
- **Museum Float (`11`, `17`):** Borderless navigation with generous bottom breathing room (`56–110px`); whisper-tracked uppercase (`11`) or calm sentence case (`17`).
- **Integrated Dark Rail (`24`):** Navigation nested inside the anchored `42%` obsidian left pane so the bright right workspace starts cleanly at the top edge.

### Hero / Primary Header
- **7/5 Hairline Split (`01`, `17`):** Heavy display headline & actions left, artwork/visual right separated by a crisp vertical hairline (`01`) or neutral gallery plinth (`17`).
- **Empty Left Tension (`04`):** Columns `1–4` hold only tiny cobalt metadata or pure emptiness; headline + visual lock to Columns `5–12`.
- **Inverted Giant Numeral Chamber (`05`):** Left `1/3` pure black block holding an oversized white section numeral (`04`) beside a `2/3` crisp white stage.
- **Centered Ma Void (`11`):** Small solitary visual suspended in pure white space above light `300`-weight centered typography.
- **Vertical Rotated Marker (`13`):** `56px` left vertical rotated chapter label (`writing-mode: vertical-rl`) framing a light-weight dark gallery hero.
- **Dual-Polarity Split (`24`):** Headline & primary action on the dark left pane; product visual & interactive data on the bright right pane.

### Cards / Lists / Object Showcases
- **Hairline-Divided Chambers (`01`, `02`, `05`, `10`):** Zero floating cards—contiguous columns separated strictly by `1px` or `2px` internal rules.
- **Restrained Wayfinding Rows & Tags (`02`):** Open hairline-divided rows (`1px solid #e0e0de`) pairing tabular monospace indices (`01`, `02`), `1px` sharp rectangular micro-tags (`0px` radius, neutral or surgical signal outline), flush-left hierarchy, and quiet right-aligned `→` affordances—never circular transit discs.
- **Recessed Hardware Modules (`06`):** Matte `#edede7` bays (`1px solid #d1d0c8`, `4px` radius) indexed with small orange technical codes.
- **Top-Ledged Monoliths (`04`, `08`, `13`, `23`):** Open borderless columns capped by a single distinct top rule (`3px` black, `2px` charcoal, or `1px` bronze/chalk).
- **Museum Plinth + Wall Label (`17`):** Unbordered `#f6f6f6` frame holding artwork with structured flush-left metadata strictly beneath it.
- **Borderless Open Columns (`11`):** Pure negative space (`44px` gaps) separating items with zero borders or background fills.

### Data Tables, Specs & KPI Strips
- **Crisp Horizontal Hairline Rows (`01`, `04`, `08`, `13`, `24`):** Zero vertical borders, zero zebra striping, tabular numerals (`font-variant-numeric: tabular-nums`), crisp `1px` row dividers.
- **Open Swiss Editorial Tables (`02`):** Light `2px solid #111111` bottom-ruled uppercase monospace headers (no solid black header slabs), `1px solid #e2e2e0` row dividers, subtle `#f7f7f6` hover tint, right-aligned tabular numerals, and `1px` rectangular status tags.
- **3×2 Cellular CAD Matrix (`10`):** Multi-column `1px`-bordered grid cells stacking tiny uppercase mono keys over bold tabular values (outstanding for dashboard KPI bands!).
- **Lowercase Hardware Readout (`06`):** `1fr` lowercase description column beside `2fr` horizontal-ruled tabular monospace values.
- **Whisper Borderless Spread (`11`, `17`):** Narrow centered or wide-margin two-column layout with subtle keys left and right-aligned values.

### Forms & Inputs (Derived From Your Universal Laws)
- **Geometry:** Match container radius (`0px` default; `3–4px` only in Rams `06` / Nordic `09`). Never use `999px` pill search inputs.
- **Borders:** Crisp `1px` bottom-border-only (for Gallery Silence `11`/`17`) OR full `1px` hairline rectangle on matte/white ground (`01`/`02`/`04`/`06`/`10`).
- **Labels:** Always visible above the input in tracked uppercase micro-type (`01`/`02`/`08`/`10`/`23`) or calm lowercase (`06`/`09`)—never rely solely on disappearing placeholder text.
- **Focus State:** Sharp `2px solid var(--accent)` or `2px solid var(--ink)` with `outline-offset: 2px` (zero blurry glow rings!).

### Buttons & Interactive CTAs
- **Solid Block + Accent Flip (`01`, `02`, `04`, `05`):** Solid `#111111` (or cobalt `#0047ab`) `0px` rectangle shifting cleanly to accent on hover, paired with crisp `1px` hairline outlined secondary controls.
- **Single Functional Signal Trigger (`06`, `10`):** One vivid orange trigger (`#e85d04` / `#ff4d00`) per view; all secondary actions stay quiet matte gray or `1px` hollow outlines.
- **Underlined Editorial Link (`11`, `17`):** Zero button box—crisp `1–2px` bottom rule directly under the label text.
- **Inverted Contrast Block (`13`, `24`):** Pure white/chalk solid rectangle on dark surfaces (`#f0f0ec` on `#0a0a0a`).

---

## 2. Interactive & Edge-State Rules (Zero-Shadow Discipline)

Minimalist interfaces break when hover/focus/error states fall back to default browser blues or blurry glows. Always specify these explicitly in `DESIGN.md`:

- **Hover:** Instant polarity swap (black → vermilion, hollow → solid ink), subtle neutral row tint (`#f7f7f6`), subtle border darkening, or clean `2px` arrow nudge (`→`). **No scale-zoom bounces or shadow elevation.**
- **Keyboard Focus (`:focus-visible`):** Crisp `2px solid var(--accent)` (or `var(--ink)` in monochrome modes) with `outline-offset: 2px`. Never `box-shadow` glow rings.
- **Active / Selected Tab or Row:** `3px` edge bar (`box-shadow: inset 3px 0 0 var(--accent)` or `box-shadow: inset 0 -3px 0 var(--accent)`), inverted ink fill, or a crisp `6–8px` hardware LED (Rams `06` only).
- **Disabled:** Reduce ink contrast to ~40% and swap border to `1px dashed`; keep cursor `not-allowed` and exclude from hover rules (`:hover:not(:disabled)`).
- **Error / Validation:** Sharp `1px–2px` border shift to signal red (`#c81e1e` / `#d92323`) paired with a crisp monospace or bold micro-message directly beneath the field—no pastel pink toast bubbles.
- **Empty & Loading States:** Hairline-framed architectural placeholder with concise mono status (`0 ITEMS MATCH FILTER` / `LOADING SPECIFICATIONS...`)—no cartoonish illustrations or pulsing rainbow skeletons.

---

## 3. Harmonizing Component Remixes (Conflict Prevention)

When the user remixes components across archetypes in Phase 3, enforce these 4 harmony laws:

1. **One Radius Law Per Project:** Never mix `0px` Vignelli buttons with `12px` Nocturne cards or `6px` Nordic bevels. Pick **one** global radius mode: **Strict `0px`**, **Machined/Nordic Bevel (`3–6px`)**, or **Nocturne Instrument (`12px` obsidian cards + `999px` pill CTAs, `25` only)**. Never use circular transit/route badges.
2. **One Accent Budget (`< 2–5%`):** If borrowing Vignelli Unigrid (`#C81E1E`) + Rams controls (`#E85D04`), unify into **one** primary signal hue. Muted architectural green (`#146C43`) and ochre (`#8A5A00`) may appear strictly as quantitative telemetry signals (gains/caution)—never as decorative primary-color rainbow signage.
3. **One Neutral Temperature:** Don't place cool blue-white (`#FFFFFF`) panels on warm oat (`#F7F5F0`) or concrete (`#E4E3DE`) unless intentionally stepped within the same temperature family (e.g., `#FFFFFF` bright Swiss ground + `#F5F5F4` quiet band, or `#F7F5F0` oat + `#EDE9E0` linen).
4. **Expressive Graphic Dial Integration (Level 2):** When dialing up graphic energy inside a calm base (e.g., *04 Müller-Brockmann* or *08 Concrete* + Dial 2), add **at most two** modernist graphic devices—never transit cosplay:
   - Bold `4–6px` top/accent structural band (`01`)
   - Oversized Basel chapter/metric numerals (`3–6rem`, `05`)
   - Stark inverted black/white chambers (`05`, `24`) or inverted-black hover rows
   - Exposed CAD coordinate ticks & crisp directional arrows (`→`, `↗`, `↓`) (`10`)

---

## 4. Strict 5-Token Modular Type Scale & Optical Craft

Vignelli's most violated rule in AI-generated UI is **type-size discipline** (*"use very few sizes"*). Never drift into 10–14 ad-hoc sizes (`0.66rem`, `0.70rem`, `0.74rem`, `0.82rem`, `0.94rem`). Hard-lock every project to **at most 5 tokens**:

| Token | Utility / Cockpit Default | Editorial / Portfolio Default | Optical Tracking & Role |
| :--- | :--- | :--- | :--- |
| `--t-micro` | `0.6875rem` (`11px`) | `0.6875rem` (`11px`) | `+0.08em–0.12em` uppercase mono — kickers, tags, table `<th>` |
| `--t-meta` | `0.75rem` (`12px`) | `0.75rem` (`12px`) | `+0.04em–0.08em` — tabs, ticker strip, captions, indices |
| `--t-body` | `0.875rem` (`14px`) | `0.9375rem` (`15px`) | `0em` (`line-height: 1.52–1.65`) — prose, table cells, controls |
| `--t-sub` | `1.0625rem` (`17px`) | `1.125rem` (`18px`) | `-0.015em` — storyline titles, KPI states, lead summaries |
| `--t-display` | `clamp(1.5rem, 3cqi, 2.25rem)` | `clamp(2rem, 5cqi, 3.75rem)` | `-0.035em–-0.045em` (`line-height: 0.94–1.08`) — primary headline |

### Optical Micro-Typography & Gestalt Proximity Laws
- **Macro ≥ 2× Micro Spacing:** Gap *between* distinct sections (`32–64px`) must always be at least **2×** the gap *inside* a group (`8–16px`), allowing negative space to replace box borders.
- **Inverse Tracking Curve:** Tight negative tracking on large display headings (`-0.035em` to `-0.045em`), zero tracking on body prose (`0em`), positive tracking on tiny uppercase labels (`+0.08em` to `+0.12em`).
- **True Mathematical Characters:** Use real minus signs (`−1.50%`, U+2212) instead of hyphens (`-1.50%`), en-dashes for ranges (`01–05`), and `font-variant-numeric: tabular-nums` on every numeric readout, price, date, and index.
- **WCAG AA Floor on Minimalist Grays:** Never drop readable metadata text below `4.5:1` contrast (on `#FFFFFF`, darken muted metadata to `#595959` or stronger—avoid `#888888`/`#999999` for functional labels).

---

## 5. Production Typeface Pairing Matrix (For Compiled `DESIGN.md`)

Phase 2 HTML previews use CSP-safe native system stacks (`Helvetica Neue`, `Futura`, `Baskerville`, `SF Mono`). When compiling **Phase 4 `DESIGN.md`** for a production codebase, specify exact production fonts and OpenType features:

| Archetype Lineage | Production Sans / Display | Production Monospace | OpenType Features |
| :--- | :--- | :--- | :--- |
| **Vignelli / Swiss (`01`, `02`, `04`)** | `Neue Haas Grotesk`, `Inter`, or `Archivo` | `IBM Plex Mono` or `JetBrains Mono` | `"tnum" 1, "cv05" 1` |
| **Basel Geometric (`05`)** | `Futura`, `Space Grotesk`, or `Plus Jakarta Sans` | `IBM Plex Mono` | `"tnum" 1, "ss01" 1` |
| **Braun / Nordic / CAD (`06`, `09`, `10`)** | `Inter`, `DM Sans`, or `Helvetica Neue` | `IBM Plex Mono` or `Berkeley Mono` | `"tnum" 1, "zero" 1` |
| **Gallery / Zen Ink (`08`, `11`, `13`, `17`)** | `Helvetica Neue` (`300`/`400`), `Inter`, or `Söhne` | `IBM Plex Mono` | `"tnum" 1` |
| **Nocturne Telemetry (`25`)** | `SF Pro Display`, `Inter` (`400` Regular numerals & sentence case), or `Neue Haas Grotesk` | `SF Pro` / `Inter` tabular (mono optional) | `"tnum" 1, "cv05" 1` |
| **Editorial Darkroom (`23`)** | `Newsreader`, `Instrument Serif`, or `Baskerville` + `Inter` body | `IBM Plex Mono` | `"tnum" 1, "liga" 1` |
