# Downstream Executable `DESIGN.md` Compiler Template (v2.0)

When Phase 3 is locked, compile **both** the human/agent contract (`DESIGN.md`) **and** stack-native starter code (e.g., `tokens.css` or Tailwind v4 `@theme` + zero-shadow primitives) in the project root so downstream coding agents import exact variables rather than drifting back into ad-hoc styles.

Fill **every** value concretely—never leave placeholders (`TBD`, `neutral gray`, `clean sans`) or vague adjectives.

---

```markdown
# DESIGN.md — <Project Name>

> **Design Grammar:** <Primary Archetype(s) / Remix Summary>
> **Mode:** <Mode A Gallery Silence | Mode B Tactile Industrial | Mode C Swiss Graphic & Editorial Wayfinding | Mode D Architectural Dark>
> **Graphic Energy Dial:** <0 = Architectural Restraint | 1 = Editorial Signal | 2 = Expressive Graphic Tension>
> **Compiled Starter Tokens:** `<path/to/tokens.css or index.css @theme block>`

---

## 1. Visual Thesis, Subtraction Ledger & Non-Negotiable Invariants

<2–3 concise sentences stating the exact aesthetic goal and emotional register of this product.>

### The Rams Scalpel (What Was Deliberately Subtracted)
- **Removed:** `<e.g., Floating rounded cards, drop shadows, dark-slab table headers, neon accents>`
- **Replaced With:** `<e.g., Open 2px bottom-ruled light headers, 1px horizontal hairlines, single slim #111111 top band + 3px vermilion hairline>`

### Hard Invariants (Must Never Be Violated)
1. **Zero Drop Shadows:** No blurred `box-shadow` elevation anywhere. Depth uses strictly `<hairline rules | tonal neutral stepping | black/white polarity>`.
2. **Radius Law:** `<0px everywhere (strict) | 3–6px machined bevels only (bevel) | 12px obsidian cards + 999px pill CTAs (instrument — Nocturne Telemetry 25 only)>` *(never circular subway/route badges)*.
3. **Color Restraint:** `95%+` of viewport area remains in neutral surfaces (`<bg>` / `<surface>`). Primary accent (`<accent hex>`) stays `<2–5%>` surface area exclusively for `<3px top hairline, active-tab rule, primary CTA, surgical alert signals>`.
4. **Strict 5-Token Modular Type Scale:** Only `--t-micro`, `--t-meta`, `--t-body`, `--t-sub`, and `--t-display` may be used for `font-size`. Zero arbitrary intermediate sizes.
5. **Alignment, Measure & Numerals:** `<Flush-left rag-right along X spine | Centered Ma void>`, prose measure capped at `<45–65ch>`, `tabular-nums` + true minus signs (`−`, U+2212) on all numbers, metrics, dates, and indices, and WCAG AA `>= 4.5:1` contrast on every text pair.

---

## 2. Design Tokens (Source of Truth)

Mirrored verbatim in `<starter tokens file>`:

```css
:root {
  /* Surfaces & Neutrals */
  --bg-canvas: <#hex>;
  --bg-surface: <#hex>;
  --bg-hover: <#hex>;
  --bg-inverted: <#hex>;

  /* Ink & Typography Colors (Verified >= 4.5:1 WCAG AA) */
  --ink-primary: <#hex>;
  --ink-secondary: <#hex>;
  --ink-meta: <#hex>;
  --ink-on-inverted: <#hex>;

  /* Rules & Borders */
  --rule-subtle: <#hex or rgba>;
  --rule-default: <#hex>;
  --rule-strong: <#hex>;

  /* Semantic & Signal Accents */
  --accent-primary: <#hex>;
  --accent-primary-ink: <#hex>;
  --signal-pos: <#hex>;
  --signal-warn: <#hex>;
  --signal-neg: <#hex>;

  /* Production Typography + OpenType Features */
  --font-display: <production font stack>;
  --font-body: <production font stack>;
  --font-mono: <production mono stack>;

  /* Strict 5-Token Modular Type Scale (Enforced by design-lint) */
  --t-micro: <e.g. 0.6875rem>;
  --t-meta: <e.g. 0.75rem>;
  --t-body: <e.g. 0.875rem>;
  --t-sub: <e.g. 1.0625rem>;
  --t-display: clamp(<min>, <fluid>, <max>);
  --tracking-display: <em value>;
  --tracking-micro: <em value>;
  --leading-display: <unitless>;
  --leading-body: <unitless>;

  /* Geometry, Rules & Mechanical Motion */
  --radius-container: <0px | 4px | 6px>;
  --radius-control: <0px | 3px | 4px>;
  --border-hairline: 1px;
  --border-structural: <2px | 3px | 4px>;
  --border-band: <3px | 6px | none>;
  --ease-detent: cubic-bezier(0.2, 0, 0, 1);
  --dur-snap: 80ms;
  --dur-detent: 140ms;

  /* Spacing Rhythm (Macro >= 2x Micro) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-9: 36px;
  --space-12: 48px;
  --space-16: 64px;
}
```

---

## 3. Grid, Layout & Mobile (`390px`) Collapse

- **Page Grid:** `<e.g., 12-column Swiss Unigrid with 24px gutters | 42%/58% Split-Canvas>`
- **Primary Alignment Spine:** `<e.g., Flush-left Col 1 | Asymmetric Col 5 spine>`
- **Outer Padding:** `<e.g., clamp(16px, 3cqi, 36px)>`
- **Macro vs. Micro Rhythm:** `<e.g., 36–48px between major bands; 8–16px inside groups (>= 2:1 ratio)>`
- **Mobile (`< 680px` / `390px` Phone) Reduction:** `<Exact column collapse, Priority 1/2/3 table hiding via .hide-sm, horizontal strip scroll-snap, >= 44px tap targets>`

---

## 4. Component Grammar Contracts

*(Tailor strictly to the components this project builds.)*

- **Masthead & Navigation:** `<Height, background, top/bottom rule weight, brand mark, numbered tab indicators, zero circles.>`
- **Page Header / Hero:** `<Column proportions, kicker, display weight/tracking, lead measure.>`
- **Lists, Chambers & Panels:** `<Hairline-divided chambers/rows, padding, index numerals, zero outer card clutter.>`
- **Data Tables & KPI Readouts:** `<Open 2px-ruled light headers, 1px row hairlines, tabular-nums, true minus signs, zero zebra striping.>`
- **Data Visualization (Tufte–Vignelli):** `<Stroke weights 1.5–2px, max 2–3 faint horizontal rules, direct end-labels, zero gradient fills, zero chart boxes, muted semantic colors.>`
- **Zero-Shadow Elevation (Modals, Drawers, Popovers):** `<Exact 2px solid frame or inverted #111111 surface + flat unblurred scrim — zero drop shadows or backdrop blur.>`
- **Forms, Inputs & Buttons:** `<Label placement, hairline borders, solid/outlined CTAs, zero pill inputs.>`
- **Semantic & Graphic Signals (Dial Level `<0|1|2>`):** `<Exact permitted 1px rectangular micro-tags, 3px hairlines, numbered tabs, or directional arrows—and explicit ban on circular subway/route discs.>`

---

## 5. Interactive, Motion & Non-Ideal State Specifications

- **Hover & Motion (`0ms–140ms`):** `<Instant polarity/tint flips, crisp mechanical detents with --ease-detent, reduced-motion fallback — zero spring bounce or hover scale zoom.>`
- **Focus (`:focus-visible`):** `outline: 2px solid var(--accent-primary); outline-offset: 2px;` (never soft blur glow).
- **Active / Selected:** `<Exact 3px accent hairline bar or inverted fill.>`
- **Disabled:** `opacity: 0.42; border-style: dashed; cursor: not-allowed;` excluded via `:hover:not(:disabled)`.
- **Loading / Empty / Stale / Error:** `<Flat 2px hairline progress bar or static mono status, 1px hairline empty frame, 3px ochre stale strip, 2px crimson inline error — zero blue spinners or bubbly skeletons.>`

---

## 6. Banned Anti-Patterns ("What Breaks This Grammar")

Downstream coding agents MUST reject any code introducing:
- [ ] Any blurred `box-shadow`, `drop-shadow()`, or `shadow-*` Tailwind utility
- [ ] Any `backdrop-filter: blur()` glassmorphism or decorative CSS/Tailwind gradients
- [ ] Generic rounded cards, `999px` pill buttons, or unauthorized `border-radius`
- [ ] Literal transit or retro pastiche (NYC MTA subway circles, stacked all-black signboard slabs, primary-color rainbow badges)
- [ ] More than **5** distinct `font-size` values across the UI
- [ ] Zebra-striped tables, solid black table header slabs (in restrained Swiss modes), or missing `tabular-nums`
- [ ] WCAG contrast `< 4.5:1` on body/metadata text
- [ ] `<Project-specific anti-pattern #1>`

---

## 7. Reference Layout & Primitive Skeleton

```css
/* Extracted from the locked Phase 3 mockup — ready for production import */
<30–50 lines of strict 5-scale, zero-shadow CSS covering masthead, tabs, open table, micro-tag, and zero-shadow popover>
```

---

## 8. Automated Verification Gate (Phase 5 Audit)

Run after every UI change before considering work complete:

```bash
node <path-to-minimalist-design-studio>/scripts/design-lint.mjs <frontend-src-dir> --radius-mode <strict|bevel|instrument> --max-sizes 5
```

Target: **0 hard invariant errors**, **strict `<= 5` distinct font sizes**, and **100% WCAG AA pass** on all token pairs.
```

---

## Optional Downstream Enforcement Snippet (for `AGENTS.md` or `GEMINI.md`)

Offer to append this exact 5-line rule to the user's project `AGENTS.md` / `GEMINI.md` after writing `DESIGN.md` and the starter token file:

```markdown
## Design System Enforcement
- Before creating or modifying any UI page, chart, modal, or component, read `DESIGN.md` in the repository root and import tokens from `<starter-tokens-path>`.
- Use strictly the 5-token type scale (`--t-micro`..`--t-display`), grid rules, zero-shadow elevation, and component contracts defined in `DESIGN.md`.
- Never introduce blurred shadows, glassmorphism, gradients, zebra striping, unauthorized radii, or transit-badge pastiche.
- After UI edits, run `design-lint.mjs` against the frontend source directory and resolve all hard invariant errors before finishing.
```
