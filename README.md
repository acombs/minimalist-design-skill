# Minimalist Design Studio (`minimalist-design-studio` v2.1)

An end-to-end Agent Skill for **design-first modernist exploration**, **executable design-system compilation**, and **automated minimalist code auditing**—rooted in Massimo Vignelli, Swiss International grids, Dieter Rams / Braun industrial functionalism, Japanese *Ma*, museum white-cube clarity, zero-glow architectural dark minimalism, and **Nocturne Telemetry** OLED precision instruments.

Instead of stopping at vague moodboards or letting downstream coding sessions silently drift back into rounded-shadow SaaS slop, `minimalist-design-studio` runs a **5-phase closed loop**: inspects your idea (or existing repo), subtracts visual noise, lets you compare and live-tune 3 contrasting mockups, compiles `DESIGN.md` + ready-to-import CSS tokens, and mechanically verifies the built codebase with a zero-dependency linter.

---

## How It Works (5-Phase Workflow)

1. **Adaptive Intake (Greenfield or Existing-App Redesign)**
   - **Greenfield:** Fast 4-question intake capturing product type, real content anchor (zero Lorem Ipsum), mode + **Graphic Energy Dial (`0–2`)**, and density/polarity.
   - **Existing-App Redesign:** Automatically scans your frontend stack, stylesheets, and live data, runs `design-lint.mjs` to produce a **Before Visual Debt Diagnosis**, and skips redundant questions.
   - **Optional Personal Taste Profile:** Reads `.taste-profile.local.md` (gitignored, user-local) so future projects start calibrated to your eye.
2. **The Rams Scalpel + Live Visual Audition (3 Contrasting Mockups)**
   - Explicitly lists what visual chrome was **subtracted** before designing.
   - Generates a single self-contained interactive HTML preview containing:
     - **Direction A (Canonical Fit)**, **Direction B (Contrast Axis)**, **Direction C (Curated Synthesis)**, plus **`Before (Current)`** in Redesign Mode
     - **Compare (`2×`)** side-by-side mode + **Desktop / Phone `390px`** viewport switcher
     - **Live Taste Tuner Bar** — adjust Ground (`#FFFFFF` / `#FAF9F6` / `#E4E3DE` / `#0A0A0A`), Density, Rule Weight, Accent Budget, and Type Contrast live and export tuned tokens
     - **Interactive Learning X-Ray (`Key: X`)** — 12-column grid overlay with clickable design-critique annotations teaching *why* each proportion works
3. **Pick, Tune, or Component-Level Remix** — Lock a direction, import your Live Tuner export, or remix components across directions with enforced harmony rules.
4. **Executable Design Compiler (`DESIGN.md` + Starter Tokens & Primitives)** — Outputs an 8-section `DESIGN.md` **plus** stack-native CSS tokens (`tokens.css` / Tailwind v4 `@theme`) and zero-shadow primitives, verified against WCAG AA contrast before handoff, plus an optional 5-line `AGENTS.md` rule.
5. **Automated Minimalist Audit Gate (`scripts/design-lint.mjs`)** — Deterministic, zero-dependency static auditor that catches blurred shadows, unauthorized radii, Vignelli type-scale bloat (`> 5` font sizes), glassmorphism/gradients, zebra striping, NYC subway pastiche, missing `tabular-nums`, and WCAG contrast failures.

---

## Core Taste Invariants

Every direction, compiled `DESIGN.md`, and audited build enforces six foundational laws:

- **Zero Drop Shadows** — Depth and floating overlays use strictly hairline rules, tonal surface stepping (`4–8%`), or crisp figure–ground contrast (zero `backdrop-filter: blur`).
- **Neo-Grotesk & Monospace Default** — Clean sans-serifs (`Helvetica Neue`, `Inter`, `Archivo`, `Futura`) paired with tabular monospace metadata. Classical serifs are reserved exclusively for *Editorial Darkroom (`23`)* or subtle pull-quotes in *Nordic Domestic (`09`)*.
- **Disciplined Radius Law** — Pure `0px` rectangles by default (`strict`); `3–6px` machined bevels only in *Braun/Rams (`06`)* and *Nordic/Vitsoe (`09`)* (`bevel`); soft `12px` obsidian cards + `999px` pill CTAs only in *Nocturne Telemetry (`25`)* (`instrument`)—zero circular subway badges or bubbly `20px+` bento cards.
- **Strict 5-Token Type Scale & Optical Craft** — Hard cap of `<= 5` distinct `font-size` tokens (`--t-micro`..`--t-display`), `macro >= 2x micro` spacing rhythm, `tabular-nums`, true minus signs (`−`, U+2212), and **WCAG AA (`>= 4.5:1`)** contrast on all readable text.
- **Signal-Only Color (`< 2–5%` Area)** — `95%+` neutral surfaces so a single surgical accent color marks hierarchy, primary actions, or semantic state.
- **Anti-Slop & Anti-Pastiche Guardrail** — No glowing dark-mode gradients, glassmorphism, bubbly `20px` bento cards, zebra-striped tables, generic pill buttons, **or literal modernist cosplay** (such as NYC subway route circles or stacked all-black transit signboard slabs).

### Optional Graphic Energy Dial (`0–2`)

| Level | Register | Permitted Modernist Devices |
| :---: | :--- | :--- |
| **`0`** | Architectural Restraint | Monochrome or single muted accent; zero decorative badges |
| **`1`** | Editorial Signal *(Default Swiss/Vignelli)* | Crisp `#FFFFFF` ground, slim `#111111` header + `3px` signal hairline, numbered `01–05` tabs, `1px` rectangular micro-tags, open `2px`-ruled light tables, directional arrows (`→`) |
| **`2`** | Expressive Graphic Tension | Bold `4–6px` structural color bands (`01`), oversized Basel numerals (`05`), inverted black/white chambers (`05`, `24`), CAD coordinate ticks (`10`) — still zero subway discs |

---

## The 14 Curated Archetypes (4 Modes)

| Mode | Spectrum Position | Included Archetypes | Reference Pack |
| :--- | :--- | :--- | :--- |
| **Mode A — Gallery Silence** | Ultra-minimalist, maximum *Ma* | **11** Japanese *Ma* · **17** Gallery White Cube · **08** Architectural Concrete | [mode-a-gallery-silence.md](./references/archetypes/mode-a-gallery-silence.md) |
| **Mode B — Tactile Industrial** | Warm, machined, functional | **06** Braun / Dieter Rams · **09** Nordic / Vitsoe · **10** Precision Engineering Sheet | [mode-b-tactile-industrial.md](./references/archetypes/mode-b-tactile-industrial.md) |
| **Mode C — Swiss Graphic & Editorial Wayfinding** | Structured, scannable & restrained | **01** Vignelli Unigrid · **02** Vignelli Wayfinding (Restrained) · **04** Müller-Brockmann · **05** Basel Modular | [mode-c-swiss-graphic.md](./references/archetypes/mode-c-swiss-graphic.md) |
| **Mode D — Architectural Dark & Polarity** | Zero-glow dark, OLED telemetry & dual-pane | **13** Zen Ink Monochrome · **23** Editorial Darkroom · **24** Split-Canvas 50/50 · **25** Nocturne Telemetry | [mode-d-architectural-dark.md](./references/archetypes/mode-d-architectural-dark.md) |

---

## Standalone Design Auditor CLI (`design-lint.mjs`)

Run directly against any CSS, HTML, JSX, TSX, Vue, or Svelte directory (requires Node.js 18+, zero `npm install`):

```bash
node ~/.gemini/config/skills/minimalist-design-studio/scripts/design-lint.mjs ./src
# Optional flags:
#   --radius-mode strict|bevel|instrument   (0px strict | <=6px bevel | <=12px card + pill instrument)
#   --max-sizes 5                           (enforces Vignelli's 5-token type-scale ceiling)
#   --json                                  (machine-readable output for CI or agent gates)
```

---

## Installation

### Global Installation (Antigravity — available across all projects)
```bash
git clone https://github.com/acombs/minimalist-design-skill.git ~/.gemini/config/skills/minimalist-design-studio
```

### Project-Local Installation (single repository)
```bash
git clone https://github.com/acombs/minimalist-design-skill.git .agents/skills/minimalist-design-studio
```

---

## Repository Structure

Designed with progressive disclosure so agents only load the exact mode, specimen, and template files needed for each phase:

```text
.
├── README.md
├── SKILL.md                                        # 5-phase runbook, invariants & Graphic Energy Dial
├── scripts/
│   └── design-lint.mjs                             # Zero-dependency Node ESM minimalist design auditor
└── references/
    ├── grammar-index.json                          # Compact 14-archetype & specimen routing index
    ├── component-grammar.md                        # Component dictionary, 5-token scale & font pairing matrix
    ├── hard-patterns.md                            # Tufte dataviz, zero-shadow elevation, motion, mobile & states
    ├── mockup-harness-spec.md                      # Phase 2 harness spec (Live Taste Tuner, Before/After, X-Ray)
    ├── design-md-template.md                       # Executable Phase 4 DESIGN.md + starter token compiler
    ├── taste-profile-template.md                   # Optional user-local taste calibration schema
    ├── specimens/                                  # 5 strict-5-scale gold-standard reference skeletons
    │   ├── cockpit-dashboard.md
    │   ├── nocturne-telemetry.md
    │   ├── editorial-monograph.md
    │   ├── technical-docs.md
    │   └── catalog-showcase.md
    └── archetypes/
        ├── mode-a-gallery-silence.md
        ├── mode-b-tactile-industrial.md
        ├── mode-c-swiss-graphic.md
        └── mode-d-architectural-dark.md
```

---

## Security & Privacy

- **Zero external dependencies or network access:** All documentation is static Markdown/JSON, and `scripts/design-lint.mjs` is a transparent, read-only static analyzer using exclusively Node.js built-in `node:fs` and `node:path` (zero third-party packages, zero network calls, zero `child_process`, zero `eval`, zero file writes).
- **CSP-safe offline mockups:** Generated preview mockups rely solely on native system typography stacks and inline CSS/SVG—never remote CDNs or trackers.
- **Safe DOM handling & strict write scope:** Enforces HTML escaping of user-provided strings and limits writes strictly to the conversation artifact directory, workspace design-system outputs, and (with explicit user consent) `AGENTS.md` or gitignored `.taste-profile.local.md`.
