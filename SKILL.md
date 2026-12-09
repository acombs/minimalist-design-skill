---
name: minimalist-design-studio
description: >-
  Design-first visual exploration and design-system compiler rooted in Massimo Vignelli, Swiss grids,
  Braun/Dieter Rams industrial functionalism, Japanese Ma, museum white-cube clarity, and architectural
  dark minimalism. Use when starting a new web page, web app, dashboard, portfolio, or redesign and the
  user wants initial visual mockups, aesthetic direction discovery, or a concrete DESIGN.md to govern
  downstream frontend builds. Runs a 4-question intake, builds 3 contrasting interactive HTML mockups
  in a single preview artifact (with Compare and X-Ray grid toggles), supports pick-or-remix refinement,
  and compiles an enforceable DESIGN.md plus optional AGENTS.md rule.
---

# Minimalist Design Studio

Turn a rough product idea into **3 contrasting live visual mockups** drawn from a curated 13-archetype modernist canon—then lock the user's chosen (or component-remixed) direction into an enforceable downstream `DESIGN.md`.

## Core Taste Invariants (Non-Negotiable Baseline)

Every mockup and compiled `DESIGN.md` obeys these laws unless the user explicitly overrides one:

1. **Zero Drop Shadows:** Never use blurred box-shadows for elevation. Create hierarchy strictly through **hairline rules**, **tonal surface stepping** (4–8% neutral shifts), or **figure–ground contrast**.
2. **Neo-Grotesk & Monospace Default:** Default to crisp neo-grotesk or geometric sans-serif typography (`Helvetica Neue`, `Inter`, `Archivo`, `Futura`) paired with monospace metadata (`SF Mono`, `IBM Plex Mono`). Use classical serifs **only** in *Editorial Darkroom* (`23`) or subtle pull-quotes in *Nordic Domestic* (`09`).
3. **Sharp Geometry (`0px` Default):** Use `0px` corners on layout frames, bands, cards, tables, tags, and buttons. Soft bevels (`3px–6px`) are allowed **only** in *Braun/Rams* (`06`) and *Nordic/Vitsoe* (`09`). Pure `50%` circles are allowed **only** for tiny `6–8px` hardware live/status LEDs in *Braun/Rams* (`06`) — **never** for circular route badges, letter discs, bubbly `16px–24px` bento cards, or generic pill buttons.
4. **Signal-Only Color (`< 2–5%` Area):** Keep 95%+ of the viewport neutral (bright crisp white, Swiss off-white, cast stone, warm birch, matte aluminum, sumi black, or warm espresso). Use saturated accent color strictly to encode hierarchy, primary action, or semantic state (`< 2%` in restrained Vignelli / editorial utility modes).
5. **Anti-Slop & Anti-Pastiche Guardrail:** Ban purple/blue glowing SaaS gradients, glassmorphism, zebra-striped tables, centered bold-sans hero clichés, floating card clutter, **and literal modernist cosplay/pastiche** (such as NYC MTA subway circular route discs, stacked all-black signboard slabs, or four-color primary transit badges). Always translate Vignelli's *principles* (clarity, strict alignment, rule hierarchy), never his transit *costume*.

## Optional Graphic Energy Dial (0–2)

Visual punch lives **inside** modernist grid discipline—never via cartoon shapes, bounce animations, subway-disc cosplay, or pastel gradients:

| Level | Name | Permitted Graphic Devices |
| :--- | :--- | :--- |
| **0** | **Architectural Restraint** | Strict monochrome or single muted accent (`08`, `11`, `13`, `17`, `23`). Zero decorative badges. |
| **1** | **Editorial Signal *(Default Swiss/Vignelli)*** | Crisp `#FFFFFF` (or neutral) canvas, slim `#111111` top band with a `3px` signal hairline (`#C81E1E`, `#0047AB`, `#E85D04`), numbered `01–05` tabs, `1px` sharp rectangular micro-tags, open `2px`-ruled light tables, crisp directional arrows (`→`), and tiny hardware status LEDs (`01`, `02`, `04`, `06`, `10`, `24`). |
| **2** | **Expressive Graphic Tension** | Bold `4–6px` structural header/accent color bands (`01`), oversized Basel architectural section numerals (`05`), stark inverted black/white chambers (`05`, `24`), exposed drafting coordinate ticks (`10`), or bold inverted black-on-hover index rows — **still zero circular subway discs**. |

---

## Progressive Disclosure Map

Do **not** load all reference files upfront. Read only what the active phase requires:

- **Phase 1–2 Routing:** Read [references/grammar-index.json](./references/grammar-index.json) first to select 3 contrasting candidate archetypes.
- **Phase 2 Mockups:** Read **only** the 1–3 relevant Mode packs for the chosen candidates:
  - [references/archetypes/mode-a-gallery-silence.md](./references/archetypes/mode-a-gallery-silence.md) *(11 Ma, 17 White Cube, 08 Concrete)*
  - [references/archetypes/mode-b-tactile-industrial.md](./references/archetypes/mode-b-tactile-industrial.md) *(06 Rams, 09 Nordic, 10 Spec Sheet)*
  - [references/archetypes/mode-c-swiss-graphic.md](./references/archetypes/mode-c-swiss-graphic.md) *(01 Unigrid, 02 Restrained Wayfinding, 04 Müller-Brockmann, 05 Basel)*
  - [references/archetypes/mode-d-architectural-dark.md](./references/archetypes/mode-d-architectural-dark.md) *(13 Zen Ink, 23 Editorial Darkroom, 24 Split-Canvas)*
- **Phase 2 Preview Shell:** Read [references/mockup-harness-spec.md](./references/mockup-harness-spec.md) when assembling the 3-direction interactive HTML preview artifact.
- **Phase 3 Remixing:** Read [references/component-grammar.md](./references/component-grammar.md) whenever the user mixes components across archetypes or needs clear design-language explanations.
- **Phase 4 Compilation:** Read [references/design-md-template.md](./references/design-md-template.md) before writing `DESIGN.md`.

---

## Workflow (4 Phases)

### Phase 1: Concrete 4-Question Intake

Ask all 4 questions together in a single turn (use `ask_question` for the multiple-choice questions, or one compact numbered prompt if free-text content is needed). Skip any question the user already answered clearly in their prompt.

1. **Product Type:** What are we designing?
   - *Options:* Web App / Dashboard · Marketing / Landing Page · Portfolio / Studio / Editorial · Documentation / Technical Tool · Catalog / E-commerce
2. **Real Content Anchor:** Ask for the brand/project name, 1-sentence purpose, and 3–5 real items, metrics, or actions that belong on the primary screen. *(Never use Lorem Ipsum—if the user only gives a topic, invent realistic domain-accurate copy and label it as draft copy.)*
3. **Spectrum Mode & Graphic Energy Dial:** Where should the visual direction sit?
   - *Options:*
     - *Show me range (Recommended)* — 3 contrasting directions across modes
     - *Gallery Silence (Ultra-minimal, airy)*
     - *Tactile Industrial (Warm, machined, functional)*
     - *Swiss Graphic & Editorial Wayfinding (Crisp white, slim Vignelli bands, numbered tabs, hairline tables)*
     - *Architectural Dark / Split Polarity*
   - Plus optional **Graphic Energy Dial** (`0 = Architectural Restraint`, `1 = Editorial Signal`, `2 = Expressive Graphic Tension`).
4. **Density & Polarity:**
   - *Options:* Airy / Editorial vs. Information-Dense / Utility; Light, Dark, or Surprise Me.

---

### Phase 2: Visual Audition (3 Contrasting Live Mockups)

1. Read [references/grammar-index.json](./references/grammar-index.json) and select **3 genuinely distinct directions** tailored to the user's product type and preferences:
   - **Direction A (Canonical Fit):** The strongest native archetype match for the use case.
   - **Direction B (Contrast Axis):** Shifts polarity, warmth, or graphic restraint dial so the user feels real contrast.
   - **Direction C (Curated Synthesis):** Intentionally pairs complementary component grammars from two archetypes (e.g., *01 Vignelli Unigrid slim header + 06 Rams functional controls*, or *04 Müller-Brockmann Col-5 spine + 02 Restrained Wayfinding numbered tabs & 1px status tags*).
2. Read the corresponding Mode files under `references/archetypes/` and [references/mockup-harness-spec.md](./references/mockup-harness-spec.md).
3. **Match the UI to the actual product type:**
   - If building a **Dashboard / App**, mock real app chrome: navigation, KPI/metric strip, filter bar, data table/list, detail inspector or form—**not** a marketing hero page.
   - If building a **Landing / Marketing / Portfolio** page, mock Masthead, Hero, Showcase/Objects, Proof/Spec Table, Manifesto/Thesis, and CTA/Footer.
   - If building **Docs / Tool**, mock Sidebar/Header, Document Header, Structured Content + Callouts, API/Spec Table, and Action Bar.
4. Build a **single self-contained interactive HTML preview artifact** (using `write_file` in the conversation artifact directory with `UserFacing: true, RequestFeedback: false`) featuring:
   - Direction A / B / C tab switcher
   - **Compare (2×)** side-by-side view
   - **⊞ X-Ray** 12-column grid & component anatomy overlay
   - Compact **Grammar Bar** below/beside each direction explaining its palette, grid, typography, and component moves in plain English
   - **Zero external CDN links** (use CSP-safe native system font stacks) and **zero internal meta-labels** ("Option A", "Vignelli Preset") printed inside the mockups themselves.
5. Present the clickable preview artifact link along with a concise 3-bullet summary naming the grammar logic behind Directions A, B, and C.

---

### Phase 3: Pick or Component-Level Remix

Ask the user how they want to proceed (using `ask_question` when available):
- **Lock Direction A**, **Lock Direction B**, or **Lock Direction C**
- **Remix components across directions** (e.g., *"A's bright white + B's restrained Vignelli grid & open tables + C's reading spine"*)
- **Tune a dial** (*More graphic punch / More ultra-minimal / Denser / Darker*)

If the user remixes or tunes a dial:
1. Consult [references/component-grammar.md](./references/component-grammar.md) to verify the combination stays harmonious (no clashing radii, shadows, or competing accents).
2. Perform **one quick refinement pass** updating the preview artifact with the locked **Final Direction** (labeled cleanly) if the remix changes major structure, OR proceed straight to Phase 4 if the user confirms they're ready for `DESIGN.md`.

---

### Phase 4: Compile Enforceable `DESIGN.md` (+ Optional `AGENTS.md` Rule)

1. Read [references/design-md-template.md](./references/design-md-template.md).
2. Write `DESIGN.md` in the active workspace root (or ask where to save it if no workspace is open) containing all **7 concrete, enforceable sections**:
   - Visual Thesis & Non-Negotiable Invariants
   - Exact Design Tokens (copy-ready CSS custom properties)
   - Grid, Spacing & Typography Rules (with exact scale, tracking, measure, and tabular numeral rules)
   - Component Grammar Contracts (tailored to the project's actual UI components)
   - Interactive & Edge-State Specifications (hover, keyboard focus, active, disabled, loading, empty, error)
   - Hard Anti-Patterns ("What Breaks This Grammar" checklist)
   - Reference CSS Token & Layout Skeleton extracted directly from the winning mockup
3. **Validation Gate before finishing:** Verify `DESIGN.md` contains exact hex values (no vague "light gray"), exact CSS font stacks and scale values, explicit zero-shadow / radius laws, and zero placeholder `[TBD]` fields.
4. Offer to append a concise 4-line enforcement block to the project's `AGENTS.md` (or `GEMINI.md`) so every downstream coding turn automatically reads and obeys `DESIGN.md`.

## Security & Scope Guardrails

- Purely static instructions and templates: do not download remote code, inject external CDN scripts/trackers into generated HTML mockups, or write outside the artifact directory and active workspace root.
- Escape all user-provided strings before rendering them inside HTML or SVG preview templates.

