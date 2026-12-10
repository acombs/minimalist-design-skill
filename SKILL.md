---
name: minimalist-design-studio
description: >-
  End-to-end minimalist design studio, executable design-system compiler, and automated design linter
  rooted in Massimo Vignelli, Swiss grids, Braun/Dieter Rams industrial functionalism, Japanese Ma,
  museum white-cube clarity, and architectural dark minimalism. Use when starting or redesigning a web
  page, web app, dashboard, portfolio, or docs tool and the user wants initial visual mockups,
  Before/After redesign audits, aesthetic direction discovery, an enforceable DESIGN.md plus starter
  CSS tokens, or automated minimalist code auditing. Runs Greenfield or Existing-App Redesign intake,
  applies the Rams Scalpel subtraction pass, builds 3 contrasting interactive HTML mockups (with Live
  Taste Tuner, Compare 2x, and Learning X-Ray), compiles DESIGN.md + stack-native tokens, and verifies
  downstream builds via design-lint.mjs.
---

# Minimalist Design Studio (v2.1)

Turn a greenfield concept—or an existing codebase—into **3 contrasting live visual mockups** drawn from a curated 14-archetype modernist canon, compile an **executable design system** (`DESIGN.md` + starter tokens/primitives), and **mechanically audit** downstream code so minimalism never drifts into AI slop.

## Core Taste Invariants (Non-Negotiable Baseline)

Every mockup, compiled `DESIGN.md`, and audited build obeys these six laws unless explicitly overridden:

1. **Zero Drop Shadows:** Never use blurred `box-shadow` or `drop-shadow()` elevation. Create hierarchy and floating layers strictly via **hairline rules**, **tonal surface stepping** (4–8% neutral shifts), or **crisp figure–ground polarity** (see [references/hard-patterns.md](./references/hard-patterns.md)).
2. **Neo-Grotesk & Monospace Default:** Default to crisp neo-grotesk or geometric sans-serif (`Helvetica Neue`, `SF Pro Display`, `Inter`, `Archivo`, `Futura`) paired with monospace metadata (`SF Mono`, `IBM Plex Mono`). Reserve classical serifs exclusively for *Editorial Darkroom (`23`)* or subtle pull-quotes in *Nordic Domestic (`09`)*.
3. **Disciplined Radius Law:** Use `0px` corners by default (`strict` mode). Soft machined bevels (`3px–6px`, `bevel` mode) are allowed **only** in *Braun/Rams (`06`)* and *Nordic/Vitsoe (`09`)*. Soft `12px` obsidian panels + `999px` tactile pill CTAs (`instrument` mode) are allowed **only** in *Nocturne Telemetry (`25`)*. Pure `50%` circles are restricted to tiny `6–8px` hardware live LEDs (`06`) or recording/pinpoint dots (`25`)—**never** circular subway route badges, letter discs, or bubbly `20px+` bento cards.
4. **Strict 5-Token Type Scale & Optical Craft:** Hard-lock every project to **at most 5 `font-size` tokens** (`--t-micro`, `--t-meta`, `--t-body`, `--t-sub`, `--t-display`), enforce `macro ≥ 2× micro` spacing, use `tabular-nums` + true minus signs (`−`, U+2212), and maintain **WCAG AA (`≥ 4.5:1`)** contrast on all readable text.
5. **Signal-Only Color (`< 2–5%` Area):** Keep 95%+ of the viewport neutral. Use saturated accent ink strictly to encode hierarchy, primary action, or semantic state (`< 2%` in restrained Vignelli / Nocturne Telemetry modes).
6. **Anti-Slop & Anti-Pastiche Guardrail:** Ban glowing SaaS gradients, glassmorphism (`backdrop-filter: blur`), zebra-striped tables, floating card clutter, **and literal modernist cosplay** (such as NYC MTA subway circular route discs, stacked all-black signboard slabs, or four-color primary transit badges). Always translate modernist *principles* (clarity, strict alignment, proportion), never *costume*.

## Optional Graphic Energy Dial (0–2)

| Level | Name | Permitted Graphic Devices |
| :--- | :--- | :--- |
| **0** | **Architectural Restraint** | Strict monochrome or single muted accent (`08`, `11`, `13`, `17`, `23`, `25`). Zero decorative badges. |
| **1** | **Editorial Signal *(Default Swiss/Vignelli)*** | Crisp `#FFFFFF` (or neutral) canvas, slim `#111111` top band + `3px` signal hairline (`#C81E1E`, `#0047AB`, `#E85D04`), numbered `01–05` tabs, `1px` sharp rectangular micro-tags, open `2px`-ruled light tables, directional arrows (`→`), and tiny hardware LEDs (`01`, `02`, `04`, `06`, `10`, `24`). |
| **2** | **Expressive Graphic Tension** | Bold `4–6px` structural header/accent color bands (`01`), oversized Basel section numerals (`05`), stark inverted black/white chambers (`05`, `24`), exposed CAD ticks (`10`), or bold inverted black-on-hover index rows—**still zero subway discs**. |

---

## Progressive Disclosure Map

Do **not** load all reference files upfront. Read only what the active phase requires:

- **Phase 1 Routing & Optional Taste Profile:** Read [references/grammar-index.json](./references/grammar-index.json) and silently check `.taste-profile.local.md` in this skill directory (gitignored, optional; schema in [references/taste-profile-template.md](./references/taste-profile-template.md)).
- **Phase 2 Mode Packs (load only the 1–3 needed):**
  - [references/archetypes/mode-a-gallery-silence.md](./references/archetypes/mode-a-gallery-silence.md) *(11 Ma, 17 White Cube, 08 Concrete)*
  - [references/archetypes/mode-b-tactile-industrial.md](./references/archetypes/mode-b-tactile-industrial.md) *(06 Rams, 09 Nordic, 10 Spec Sheet)*
  - [references/archetypes/mode-c-swiss-graphic.md](./references/archetypes/mode-c-swiss-graphic.md) *(01 Unigrid, 02 Restrained Wayfinding, 04 Müller-Brockmann, 05 Basel)*
  - [references/archetypes/mode-d-architectural-dark.md](./references/archetypes/mode-d-architectural-dark.md) *(13 Zen Ink, 23 Editorial Darkroom, 24 Split-Canvas, 25 Nocturne Telemetry)*
- **Phase 2 Gold-Standard Specimen (load the 1 matching the product type):**
  - [references/specimens/cockpit-dashboard.md](./references/specimens/cockpit-dashboard.md) · [nocturne-telemetry.md](./references/specimens/nocturne-telemetry.md) · [editorial-monograph.md](./references/specimens/editorial-monograph.md) · [technical-docs.md](./references/specimens/technical-docs.md) · [catalog-showcase.md](./references/specimens/catalog-showcase.md)
- **Phase 2 / 4 Hard Patterns & Harness:** Read [references/hard-patterns.md](./references/hard-patterns.md) *(Tufte charts, zero-shadow elevation/modals, mechanical motion, 390px mobile collapse, non-ideal states)* and [references/mockup-harness-spec.md](./references/mockup-harness-spec.md) *(Live Taste Tuner, Before/After Compare, Learning X-Ray)*.
- **Phase 3 Remixing & Typography:** Read [references/component-grammar.md](./references/component-grammar.md) *(component vocabulary, remix harmony laws, 5-token scale, production font pairings)*.
- **Phase 4 Compilation & Phase 5 Audit:** Read [references/design-md-template.md](./references/design-md-template.md) and run `scripts/design-lint.mjs`.

---

## Workflow (5 Phases)

### Phase 1: Adaptive Intake (Greenfield vs. Existing-App Redesign)

First check silently for `.taste-profile.local.md` in this skill directory (to honor calibrated preferences) and inspect whether the target workspace already contains a frontend codebase:

- **Mode 1A — Existing-App Redesign Intake** *(when a real frontend repo is present):*
  1. Inspect `package.json`, primary stylesheets (`index.css`, Tailwind config), core screens/routes, and real sample/live data—**do not** ask questions already answered by the code.
  2. Run `node <skill-dir>/scripts/design-lint.mjs <frontend-src>` to produce a concise **Before Visual Debt Diagnosis** (font-size count, shadow/radius count, slop flags, contrast gaps).
  3. Ask **only** the missing preference questions (Spectrum Mode / Range, Graphic Energy Dial `0–2`, and Polarity) in one compact turn.
- **Mode 1B — Greenfield 4-Question Intake** *(when starting from scratch):*
  Ask all 4 questions together in a single turn (skip any already answered):
  1. **Product Type:** Web App / Dashboard · Marketing / Landing · Portfolio / Editorial · Docs / Technical Tool · Catalog / E-commerce
  2. **Real Content Anchor:** Brand/project name, 1-sentence purpose, and 3–5 real items, metrics, or actions *(never use Lorem Ipsum)*.
  3. **Spectrum Mode & Graphic Energy Dial:** Show me range *(Recommended)* · Gallery Silence · Tactile Industrial · Swiss Graphic & Editorial Wayfinding · Architectural Dark / Split Polarity + Dial (`0 = Architectural Restraint`, `1 = Editorial Signal`, `2 = Expressive Graphic Tension`).
  4. **Density & Polarity:** Airy / Editorial vs. Information-Dense / Utility; Light, Dark, or Surprise Me.

### Phase 1.5: The Rams Scalpel (Mandatory Subtraction Audit)

Before generating mockups, state explicitly (in 3–4 tight bullets—and embed inside the Phase 2 Grammar Strip) **what visual chrome is being deleted** from this screen and what structural move replaces it (e.g., *"Removed 12 card borders, 12 fills, and solid black table slabs; replaced with 2px open headers and 1px row hairlines"*).

### Phase 2: Visual Audition (3 Contrasting Live Mockups + Taste Tuner)

1. Read [references/grammar-index.json](./references/grammar-index.json) and select **3 genuinely distinct directions**:
   - **Direction A (Canonical Fit):** Strongest native archetype match (calibrated to any local taste profile).
   - **Direction B (Contrast Axis):** Shifts polarity, warmth, or restraint dial so the user feels real contrast.
   - **Direction C (Curated Synthesis):** Pairs complementary component grammars from two archetypes (e.g., *01 Vignelli Unigrid slim header + 06 Rams functional controls*, or *13 Zen Ink dark polarity + 04 Müller-Brockmann Col-5 spine*).
2. Load only the corresponding Mode pack(s), the 1 matching Gold-Standard Specimen from `references/specimens/`, [references/hard-patterns.md](./references/hard-patterns.md) (for apps/charts/modals), and [references/mockup-harness-spec.md](./references/mockup-harness-spec.md).
3. Build a **single self-contained UserFacing HTML preview artifact** (`<Artifact Directory Path>/<project-slug>-mockups.html`) featuring:
   - **Direction A / B / C** switcher (+ **`Before (Current)`** tab in Redesign Mode)
   - **Compare (`2×`)** side-by-side picker + **Desktop / Phone `390px`** viewport switcher
   - **Live Taste Tuner Bar** (Ground, Density, Rule Hierarchy, Accent Budget, Type Contrast + sandbox-safe **Export Tuned Spec**)
   - **Interactive Learning X-Ray (`Key: X`)** with clickable `data-lesson` design critiques + external **Grammar Strip** & **Rams Scalpel** summary
   - **Strict 5-Token Type Scale**, **zero external CDNs**, and **zero meta-labels** printed inside mockup canvases.
4. Run a `node -e` verification pass on the generated HTML (balanced CSS braces, valid JS, zero external URLs, zero `undefined`/`NaN`, zero meta-label leaks) before presenting the clickable artifact link.

### Phase 3: Pick, Tune, or Component-Level Remix

Ask how the user wants to proceed:
- **Lock Direction A, B, or C** (or paste a **Tuned Spec** exported from the Live Taste Tuner)
- **Remix components across directions** (consult [references/component-grammar.md](./references/component-grammar.md) to verify radius, accent, and neutral-temperature harmony)
- **Tune a dial** (*Brighter white / More restrained / Denser / Darker*) — perform one quick refinement pass if major structure changed.
- Whenever the user states a strong recurring aesthetic preference, offer to update their gitignored `.taste-profile.local.md` inside this skill directory.

### Phase 4: Executable Design Compiler (`DESIGN.md` + Starter Tokens)

1. Read [references/design-md-template.md](./references/design-md-template.md) and [references/component-grammar.md](./references/component-grammar.md) (for production typeface pairings).
2. Write **both** in the active workspace root (confirming target paths if no workspace is open):
   - **`DESIGN.md`** — complete 8-section contract (Thesis + Rams Scalpel, Exact Tokens, Grid + Mobile `390px` Collapse, Component Contracts incl. Tufte Charts & Zero-Shadow Elevation, Motion & Non-Ideal States, Banned Anti-Patterns, Reference CSS, and Phase 5 Audit Command).
   - **Stack-Native Starter Tokens & Primitives** — e.g., `src/styles/design-tokens.css` (or Tailwind v4 `@theme` block) containing the exact `:root` custom properties, strict 5-token type scale, `.nums`, `.micro-tag`, `.swiss-table`, and zero-shadow `.popover` primitives ready for immediate import.
3. **Validation Gate:** Run `node <skill-dir>/scripts/design-lint.mjs <starter-tokens-file>` to verify **0 errors**, `<= 5` font sizes, and **100% WCAG AA pass** on all token pairs before finishing.
4. Offer to append the 5-line enforcement block to the project's `AGENTS.md` / `GEMINI.md` (only with explicit confirmation).

### Phase 5: Automated Minimalist Audit Gate (Downstream Build Verification)

Whenever the user asks to audit an existing or newly built frontend against `DESIGN.md`:
1. Run `node <skill-dir>/scripts/design-lint.mjs <frontend-src> --radius-mode <strict|bevel|instrument> --max-sizes 5`.
2. Report exact file/line violations (blurred shadows, unauthorized radii, font-size bloat, glassmorphism/gradients, transit pastiche, missing `tabular-nums`, WCAG contrast failures) and fix or guide fixes until the build exits `0` (**PASS**).

## Security & Scope Guardrails

- **Read-only local tooling:** `scripts/design-lint.mjs` uses exclusively Node.js built-ins (`node:fs`, `node:path`) with zero external dependencies, zero network access, zero shell execution, and zero file writes.
- **Zero external CDNs:** Never load remote scripts, webfonts, or trackers inside generated HTML preview artifacts.
- **Safe DOM handling & strict write scope:** Escape all user-provided strings before rendering into HTML/SVG. Limit writes strictly to the conversation artifact directory, the active workspace's design-system outputs, and (only with user consent) `AGENTS.md` / gitignored `.taste-profile.local.md`.
