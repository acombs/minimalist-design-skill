# Mode A: Gallery Silence (Ultra-Minimalist)

**Position on Spectrum:** Ultra-minimalist, maximum negative space (*Ma*), light typographic poise, museum calm.
**Archetypes Covered:** `11` Japanese *Ma* · `17` Gallery White Cube · `08` Architectural Concrete.

---

## 11. Japanese Ma (間 — Radical Negative Space)

- **Lineage:** Kenya Hara (*Designing Design*), Ikko Tanaka.
- **Core Philosophy:** Negative space (`65%+` of viewport) is the primary visual material. Strip away borders, fills, and shadows so emptiness alone commands focus.

### Design Tokens
```css
--bg: #ffffff;
--surface: #ffffff;
--ink: #1c1c1c;
--ink-muted: #5c5c5c;
--ink-meta: #8f8f8f;
--rule: #ebebeb;
--accent: #1c1c1c;
--radius: 0px;
--font-display: "Helvetica Neue", Inter, Arial, sans-serif;
--font-body: "Helvetica Neue", Inter, Arial, sans-serif;
```

### Grid, Typography & Components
- **Grid:** Centered single-axis void (`max-inline-size: 620px` hero/specs, `820px` 3-col open gallery) with generous outer padding (`clamp(28px, 6cqi, 72px)` vertical, `clamp(24px, 7cqi, 92px)` horizontal).
- **Typography:** Display `weight: 300`, `letter-spacing: 0.08em`, `line-height: 1.35`, modest scale (`1.7–2.5rem`). Body `weight: 300`, `line-height: 1.85–1.9`, measure `46ch`. Micro-labels uppercase `0.24–0.42em` tracking.
- **Masthead:** Ultra-tracked wordmark (`0.42em`) opposite quiet spaced uppercase links; `margin-block-end: 80–110px`.
- **Objects / Cards:** Borderless 3-column open shelf with `44px` gutters and zero boxes.
- **Tables / Specs:** Narrow centered list (`560px`) with subtle uppercase keys left and light right-aligned tabular values—no outer border, optional faint `#ebebeb` separators.
- **Buttons / CTAs:** Bare bottom-hairline text link (`border-block-end: 1px solid #1c1c1c`) — zero filled boxes.
- **App / Dashboard Adaptation:** Keep toolbars whisper-thin on pure white; separate views with generous vertical spacing and faint `1px #ebebeb` rules; hide secondary actions until hover/focus; use wide row padding (`16px+`) in tables.

- **Signature Move:** Double/triple vertical section padding and remove card boxes + filled buttons so silence carries the hierarchy.
- **What Breaks It:** Bold/heavy display weights, boxed primary buttons, tight vertical padding, or decorative icons.

---

## 17. Gallery White Cube (MoMA / Dia Art Foundation)

- **Lineage:** Contemporary museum web design (MoMA, Tate, Dia Art Foundation).
- **Core Philosophy:** Treat the viewport like a sunlit white gallery wall where neutral plinths frame content and structured "wall labels" deliver crisp metadata.

### Design Tokens
```css
--bg: #ffffff;
--surface-plinth: #f6f6f6;
--ink: #111111;
--ink-muted: #555555;
--ink-meta: #666666;
--rule: #e6e6e6;
--accent: #111111;
--radius: 0px;
```

### Grid, Typography & Components
- **Grid:** Generous wall margins (`clamp(28px, 5.5cqi, 68px)`), asymmetric `7fr / 5fr` exhibition hero, clean 3-up plinth grid (`32px` gaps).
- **Typography:** Display `weight: 500`, tight `-0.04em` tracking, `line-height: 1.02`, bold museum entrance scale (`2.4–4.6rem`). Body structured in crisp `SemiBold` title + `Regular` wall-label metadata.
- **Masthead:** Borderless gallery header floating cleanly in white space (`margin-block-end: 56px`).
- **Cards / Plinths:** Soft `#f6f6f6` rectangular plinth (`aspect-ratio: 4 / 3`, `0px` radius) with clean artwork/media inside and flush-left wall label (`Title`, `Year / Category`, `Materials / Meta`) directly underneath—never overlay text on the artwork.
- **Tables / Provenance:** Faint `#efefef` horizontal rows, muted medium-weight keys (`38%`), crisp regular values.
- **Buttons / CTAs:** Crisp bottom-underlined editorial links (`border-block-end: 2px solid #111` primary, `1px solid #999` secondary).
- **App / Dashboard Adaptation:** Frame primary charts/canvases inside clean `#f6f6f6` unbordered plinth regions with crisp museum-label captions below; keep controls minimal along a single clean top rule.

- **Signature Move:** Pair every visual/product with a structured museum wall label and use thick bottom-underlined links instead of heavy boxed buttons.
- **What Breaks It:** Overlaying badges/text onto images, busy colored pills, or drop-shadowed cards.

---

## 08. Architectural Concrete (Tadao Ando / Mies van der Rohe)

- **Lineage:** Tadao Ando, Ludwig Mies van der Rohe, Peter Zumthor.
- **Core Philosophy:** Monolithic tonal planes in cool cast-concrete neutrals, light-weight typography, and subtle architectural drafting coordinates.

### Design Tokens
```css
--bg: #e4e3de;
--surface-recessed: #d5d4ce;
--surface-slab: #d9d8d2;
--ink: #1c1d1b;
--ink-muted: #464742;
--ink-meta: #5e5f59;
--rule: #b5b4ad;
--accent: #1c1d1b;
--radius: 0px;
--font-mono: "SF Mono", "IBM Plex Mono", Menlo, monospace;
```

### Grid, Typography & Components
- **Grid:** Monolithic `5fr / 7fr` hero massing + 3-column slab shelf (`20px` gaps), all divided by continuous `1px #b5b4ad` formwork seams.
- **Typography:** Display `weight: 300`, `-0.03em` tracking, calm architectural poise (`2.1–3.4rem`). All navigation, section headers, and elevation markers set in tracked uppercase monospace (`0.72–0.74rem`, `+0.1em`).
- **Cards / Slabs:** Cast `#d9d8d2` tonal blocks crowned with a `2px solid #1c1d1b` top structural ledge (`padding: 24px 20px`).
- **Tables / Schedules:** Monospace uppercase keys (`40%`) + regular sans values separated by `1px #c3c2bb` joints.
- **Buttons / CTAs:** Solid matte charcoal (`#1c1d1b`) uppercase monospace rectangle + stone-bordered (`#7c7d76`) outline secondary.
- **App / Dashboard Adaptation:** Use `#e4e3de` workspace ground with `#d9d8d2` sidebar/inspector slabs and `2px` charcoal top ledges on active panels—completely eliminates eye-straining white glare while staying luminous.

- **Signature Move:** Replace pure `#FFFFFF` with cast-concrete stone (`#E4E3DE`) and build depth purely through 2–3 closely stepped neutral planes and `2px` charcoal top ledges.
- **What Breaks It:** Saturated colors, heavy bold display fonts, rounded corners, or drop shadows.
