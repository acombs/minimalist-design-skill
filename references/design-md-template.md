# Downstream `DESIGN.md` Compiler Template

When Phase 3 is locked, generate `DESIGN.md` in the project root using this exact 7-section contract. Fill **every** value concretely—never leave placeholders (`TBD`, `neutral gray`, `clean sans`) or vague adjectives.

---

```markdown
# DESIGN.md — <Project Name>

> **Design Grammar:** <Primary Archetype(s) / Remix Summary>
> **Mode:** <Mode A Gallery Silence | Mode B Tactile Industrial | Mode C Swiss Graphic & Editorial Wayfinding | Mode D Architectural Dark>
> **Graphic Energy Dial:** <0 = Architectural Restraint | 1 = Editorial Signal | 2 = Expressive Graphic Tension>

---

## 1. Visual Thesis & Non-Negotiable Invariants

<2–3 concise sentences stating the exact aesthetic goal and emotional register of this product.>

### Hard Invariants (Must Never Be Violated)
1. **Zero Drop Shadows:** No blurred `box-shadow` elevation anywhere. Depth uses strictly <hairline rules | tonal neutral stepping | black/white polarity>.
2. **Radius Law:** `<0px everywhere (zero circles) | 3–6px machined bevels only>` *(tiny `6–8px` circular live LEDs allowed strictly in Braun/Rams `06` — never circular route/step badges)*.
3. **Color Restraint:** `95%+` of viewport area remains in neutral surfaces (`<bg>` / `<surface>`). Accent color (`<accent hex>`) is limited to `<2–5%>` surface area exclusively for `<3px top hairline, active-tab rule, primary CTA, surgical alert signals>`.
4. **Alignment & Measure:** `<Flush-left rag-right along X spine | Centered Ma void>`, prose measure capped at `<45–65ch>`, tabular numerals (`font-variant-numeric: tabular-nums`) on all numbers, metrics, dates, and indices.
5. **Typography Discipline:** Strictly `<1–2>` typeface families with decisive scale jumps—no intermediate filler font sizes.

---

## 2. Design Tokens (Source of Truth)

Copy directly into the application's root stylesheet (`tokens.css` or CSS theme layer):

```css
:root {
  /* Surfaces & Neutrals */
  --bg-canvas: <#hex>;
  --bg-surface: <#hex>;
  --bg-surface-alt: <#hex>;
  --bg-inverted: <#hex>;

  /* Ink & Typography Colors */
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
  --status-positive: <#hex>;
  --status-warning: <#hex>;
  --status-danger: <#hex>;

  /* Typography */
  --font-display: <exact font stack>;
  --font-body: <exact font stack>;
  --font-mono: "SF Mono", "IBM Plex Mono", Menlo, ui-monospace, monospace;

  /* Type Scale */
  --text-display: clamp(<min>, <fluid>, <max>);
  --text-h2: <size>;
  --text-h3: <size>;
  --text-body: <size>;
  --text-meta: <size>;
  --tracking-display: <em value>;
  --tracking-meta: <em value>;
  --leading-display: <unitless>;
  --leading-body: <unitless>;

  /* Geometry & Rules */
  --radius-container: <0px | 4px | 6px>;
  --radius-control: <0px | 3px | 4px>;
  --border-hairline: 1px;
  --border-structural: <2px | 3px | 4px>;
  --border-band: <6px | none>;

  /* Spacing Rhythm (8px base) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
}
```

---

## 3. Grid, Layout & Spatial Grammar

- **Page Grid:** `<e.g., 12-column Swiss Unigrid with 24px gutters | 42%/58% Split-Canvas | Contained 1180px chassis>`
- **Primary Alignment Spine:** `<e.g., Flush-left Col 1 | Asymmetric Col 5 spine with cols 1–4 reserved for indices>`
- **Outer Padding:** `<e.g., clamp(20px, 4vw, 48px)>`
- **Vertical Section Rhythm:** `<e.g., 48–64px between chapters separated by 1px/4px horizontal rules>`
- **Responsive Collapse:** `<Exact breakpoint/container query behavior below 720px>`

---

## 4. Component Grammar Contracts

*(Tailor strictly to the components this project actually builds — include every core UI building block.)*

- **Masthead / App Navigation:** <Exact height, background, top/bottom rule weight, brand mark treatment, link casing/tracking, active link indicator.>
- **Page Header / Hero:** <Exact column proportions, eyebrow treatment, display weight/tracking, lead measure, visual/artwork framing.>
- **Cards / Lists / Modules:** <Exact chamber/row/plinth treatment, borders, padding, index numeral styling, density.>
- **Data Tables & KPI Readouts:** <Horizontal rule rules, header casing, key/value proportions, tabular-nums, sticky/responsive behavior, zero zebra striping.>
- **Forms & Inputs:** <Label placement & casing, border style, height, inline helper/error placement.>
- **Buttons & CTAs:** <Primary fill/border/text/casing, secondary outline/stone style, tertiary link style, arrow usage.>
- **Semantic & Graphic Signals (Dial Level <0|1|2>):** <Exact permitted `1px` sharp rectangular micro-tags, `3px` hairlines, numbered tabs, giant numerals, or directional arrows—and explicit ban on circular route/subway discs.>

---

## 5. Interactive & Edge-State Specifications

- **Hover:** <Exact crisp state change — e.g., solid black → `#C81E1E`, subtle `#F7F7F6` row tint, `1px` border darken — zero shadows or scale bounce.>
- **Focus (`:focus-visible`):** `outline: 2px solid var(--accent-primary); outline-offset: 2px;` (never soft blur glow).
- **Active / Selected:** <Exact `3px` accent bar / inverted fill / tiny hardware LED treatment.>
- **Disabled:** `opacity: 0.42; border-style: dashed; cursor: not-allowed;` excluded via `:hover:not(:disabled)`.
- **Loading / Empty / Error:** <Exact hairline architectural treatment for skeleton/empty/validation states.>

---

## 6. Banned Anti-Patterns ("What Breaks This Grammar")

Downstream coding agents MUST reject any code introducing:
- [ ] Any blurred `box-shadow` or glow effect
- [ ] Generic rounded `12px–24px` bento cards, `999px` pill buttons, or circular route/step discs
- [ ] Literal transit or retro pastiche (e.g., NYC MTA subway circles, stacked all-black signboard slabs, primary-color rainbow badges)
- [ ] Purple/cyan/rainbow gradients, glassmorphic frosted overlays, or decorative blobs
- [ ] Zebra-striped tables, solid black table header slabs (in restrained Swiss modes), or vertical cell borders in standard horizontal data tables
- [ ] Unspecified intermediate font sizes, unaligned non-tabular numbers, or Lorem Ipsum
- [ ] `<Project-specific anti-pattern #1 from chosen archetype>`
- [ ] `<Project-specific anti-pattern #2 from chosen archetype>`

---

## 7. Reference Layout & Token Skeleton

```css
/* Extracted directly from the locked Phase 3 mockup as ground-truth reference */
<25–45 lines of clean, production-grade CSS illustrating the exact header, grid, table, and button grammar>
```
```

---

## Optional Downstream Enforcement Snippet (for `AGENTS.md` or `GEMINI.md`)

Offer to append this exact 4-line rule to the user's project `AGENTS.md` / `GEMINI.md` after writing `DESIGN.md`:

```markdown
## Design System Enforcement
- Before creating or modifying any UI page, layout, or component, read `DESIGN.md` in the repository root.
- Use only the CSS tokens, typography scale, grid rules, and component contracts defined in `DESIGN.md`.
- Verify every UI change against Section 6 (**Banned Anti-Patterns**) — zero drop shadows, strict radius discipline, and signal-only accent restraint.
```
