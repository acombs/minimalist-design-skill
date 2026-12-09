# Minimalist Design Studio (`minimalist-design-studio`)

An Agent Skill for **design-first visual exploration** and **enforceable `DESIGN.md` compilation**, rooted in Massimo Vignelli, Swiss International grids, Dieter Rams / Braun industrial functionalism, Japanese *Ma*, museum white-cube clarity, and zero-glow architectural dark minimalism.

Instead of asking you to describe typography ratios or color theory in words—or letting an AI drift into generic "modern SaaS" cards—this skill walks through a fast 4-question intake, builds **3 contrasting live interactive HTML mockups of your actual screen** inside a single preview, supports component-level remixing, and compiles a strict, copy-ready `DESIGN.md` to govern your downstream build.

---

## How It Works (4-Phase Workflow)

1. **Concrete 4-Question Intake** — Captures your product type (app/dashboard, landing page, portfolio, docs, catalog), real content anchor (no Lorem Ipsum), preferred mode + **Graphic Energy Dial (0–2)**, and density/polarity.
2. **Visual Audition (3 Live Interactive Mockups)** — Generates a single self-contained interactive HTML preview containing:
   - **Direction A (Canonical Fit):** Best match from the 13 curated archetypes.
   - **Direction B (Contrast Axis):** Deliberately shifts polarity, warmth, or graphic restraint.
   - **Direction C (Curated Synthesis):** Combines complementary component rules across archetypes.
   - Built-in **Compare (`2×`)** side-by-side mode, **⊞ X-Ray** 12-column grid & anatomy overlay, and a plain-English Grammar Strip.
3. **Pick or Component-Level Remix** — Lock one direction wholesale, dial restraint/density up or down, or mix specific parts (*"Direction A's bright white + Direction B's restrained Vignelli grid & open tables + Direction C's reading spine"*).
4. **Compile Enforceable `DESIGN.md`** — Outputs a concrete 7-section design contract (exact CSS custom properties, typography scale, grid spine, component contracts, interactive/edge states, banned anti-patterns, and reference CSS) plus an optional 4-line enforcement rule for your project's `AGENTS.md` / `GEMINI.md`.

---

## Core Taste Invariants

Every direction and compiled `DESIGN.md` enforces five foundational laws:

- **Zero Drop Shadows** — Depth comes strictly from hairline rules, tonal surface stepping (`4–8%` neutral shifts), or black/white figure–ground contrast.
- **Neo-Grotesk & Monospace Default** — Clean sans-serifs (`Helvetica Neue`, `Inter`, `Archivo`, `Futura`) paired with tabular monospace metadata. Classical serifs are reserved exclusively for *Editorial Darkroom (`23`)* or subtle pull-quotes in *Nordic Domestic (`09`)*.
- **Sharp Geometry (`0px` Default)** — Pure rectangles everywhere by default (zero circular route/step badges); subtle `3–6px` machined bevels appear only in *Braun/Rams (`06`)* and *Nordic/Vitsoe (`09`)*; tiny `6–8px` `50%` circles appear strictly for hardware live LEDs in *Braun/Rams (`06`)*.
- **Signal-Only Color (`< 2–5%` Area)** — `95%+` neutral surfaces so a single surgical accent color marks hierarchy, primary actions, or semantic state.
- **Anti-Slop & Anti-Pastiche Guardrail** — No glowing dark-mode gradients, glassmorphism, bubbly `20px` bento cards, zebra-striped tables, generic pill buttons, **or literal modernist cosplay** (such as NYC subway route circles or stacked all-black transit signboard slabs).

### Optional Graphic Energy Dial (`0–2`)

| Level | Register | Permitted Modernist Devices |
| :---: | :--- | :--- |
| **`0`** | Architectural Restraint | Monochrome or single muted accent; zero decorative badges |
| **`1`** | Editorial Signal *(Default Swiss/Vignelli)* | Crisp `#FFFFFF` ground, slim `#111111` header + `3px` signal hairline, numbered `01–05` tabs, `1px` rectangular micro-tags, open `2px`-ruled light tables, directional arrows (`→`) |
| **`2`** | Expressive Graphic Tension | Bold `4–6px` structural color bands (`01`), oversized Basel numerals (`05`), inverted black/white chambers (`05`, `24`), CAD coordinate ticks (`10`) — still zero subway discs |

---

## The 13 Curated Archetypes (4 Modes)

| Mode | Spectrum Position | Included Archetypes | Reference Pack |
| :--- | :--- | :--- | :--- |
| **Mode A — Gallery Silence** | Ultra-minimalist, maximum *Ma* | **11** Japanese *Ma* · **17** Gallery White Cube · **08** Architectural Concrete | [mode-a-gallery-silence.md](./references/archetypes/mode-a-gallery-silence.md) |
| **Mode B — Tactile Industrial** | Warm, machined, functional | **06** Braun / Dieter Rams · **09** Nordic / Vitsoe · **10** Precision Engineering Sheet | [mode-b-tactile-industrial.md](./references/archetypes/mode-b-tactile-industrial.md) |
| **Mode C — Swiss Graphic & Editorial Wayfinding** | Structured, scannable & restrained | **01** Vignelli Unigrid · **02** Vignelli Wayfinding (Restrained) · **04** Müller-Brockmann · **05** Basel Modular | [mode-c-swiss-graphic.md](./references/archetypes/mode-c-swiss-graphic.md) |
| **Mode D — Architectural Dark & Polarity** | Zero-glow dark & dual-pane | **13** Zen Ink Monochrome · **23** Editorial Darkroom · **24** Split-Canvas 50/50 | [mode-d-architectural-dark.md](./references/archetypes/mode-d-architectural-dark.md) |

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

## Usage Examples

Once installed, start a conversation and invoke the skill before writing frontend code:

- *"Use `minimalist-design-studio` to design initial mockups and a `DESIGN.md` for my personal finance dashboard."*
- *"Run `minimalist-design-studio` for our new studio landing page — keep it ultra-minimalist with high negative space."*
- *"Use `minimalist-design-studio` at Editorial Signal Dial 1 (restrained Vignelli Unigrid & wayfinding) to explore mockups for our developer docs portal."*

---

## Repository Structure

Designed with progressive disclosure so agents only load the exact mode and template files needed for each phase:

```text
.
├── README.md
├── SKILL.md                                        # Main 4-phase runbook, invariants & Graphic Energy Dial
└── references/
    ├── grammar-index.json                          # Compact 13-archetype routing index
    ├── component-grammar.md                        # Component remix dictionary & state grammar
    ├── mockup-harness-spec.md                      # 3-direction HTML preview harness & safety rules
    ├── design-md-template.md                       # 7-section enforceable DESIGN.md compiler schema
    └── archetypes/
        ├── mode-a-gallery-silence.md
        ├── mode-b-tactile-industrial.md
        ├── mode-c-swiss-graphic.md
        └── mode-d-architectural-dark.md
```

---

## Security & Privacy

- **100% static Markdown and JSON** — contains no executable scripts, binaries, post-install hooks, or external package dependencies.
- **Zero external CDNs or telemetry** — generated preview mockups rely solely on native system typography stacks and inline CSS/SVG, keeping them CSP-safe and offline-capable.
- **Safe DOM handling & strict write scope** — instructions enforce HTML escaping of user-provided strings and limit writes strictly to the conversation artifact directory and the active workspace's `DESIGN.md` (with explicit confirmation before touching `AGENTS.md` / `GEMINI.md`).
