# Mode D: Architectural Dark & Polarity

**Position on Spectrum:** Dramatic, zero-glow architectural dark modes and decisive dark-vs-light spatial splits.
**Archetypes Covered:** `13` Zen Ink Monochrome · `23` Editorial Darkroom · `24` Split-Canvas 50/50.

---

## 13. Zen Ink Monochrome (Sumi-e Dark Gallery)

- **Lineage:** Yusaku Kamekura, contemporary Tokyo dark gallery design.
- **Core Philosophy:** Meditative architectural dark mode with **zero glow, zero neon, and zero blur**—pure sumi void black (`#0A0A0A`), chalk-white light typography, and a rotated vertical margin index.

### Design Tokens
```css
--bg: #0a0a0a;
--surface: #0a0a0a;
--ink: #f0f0ec;
--ink-muted: #a3a39d;
--ink-meta: #7d7d77;
--rule: rgba(240, 240, 236, 0.14);
--rule-strong: rgba(240, 240, 236, 0.25);
--accent: #f0f0ec;
--radius: 0px;
```

### Grid, Typography & Components
- **Grid:** Dedicated `56px` vertical margin column (`writing-mode: vertical-rl`) anchoring an open 2-column gallery hero and spacious top-ruled 3-column shelf.
- **Typography:** Light `300` display (`2.1–3.6rem`, `-0.02em`) and light `300` body (`line-height: 1.75`) so white text never glares harshly on black. Wide-tracked wordmark (`0.34em`) + vertical monospace chapter labels.
- **Cards:** Borderless columns crowned by a crisp `1px solid rgba(240, 240, 236, 0.25)` top rule and subtle monospace index.
- **Tables:** Faint `10%` opacity horizontal rules pairing dim ash keys with light chalk values.
- **Buttons / CTAs:** Solid chalk-white (`#f0f0ec` with `#0a0a0a` ink) tracked uppercase rectangle + `30%` chalk-outline secondary.
- **App / Dashboard Adaptation:** Ideal for creative studios, photography/video tools, or focus-first dark workspaces that reject neon SaaS clichés. Keep active elements crisp chalk-white and inactive chrome muted ash.

- **Signature Move:** Use `font-weight: 300`, warm chalk `#F0F0EC` (never glaring `#FFFFFF`), a vertical rotated margin marker, and zero glows/gradients.
- **What Breaks It:** Glowing gradients, neon purple/cyan accents, heavy bold glare, or rounded glass cards.

---

## 23. Editorial Darkroom (A24 / Architectural Cinema Dark)

- **Lineage:** Olson Kundig, Snøhetta, A24, luxury architectural dark sites.
- **Core Philosophy:** Warm, cultural, timeless dark minimalism—the **only** archetype in this canon that pairs dark surfaces with a light classical serif display (`Baskerville` / `Cormorant`) and muted architectural bronze (`#B59E7D`).

### Design Tokens
```css
--bg: #131210;                      /* Warm espresso-black */
--surface: #1a1916;                 /* Matte darkroom surface */
--ink: #eae5dc;                     /* Warm bone ivory */
--ink-muted: #b3aba0;
--ink-meta: #9c9589;
--rule: rgba(234, 229, 220, 0.14);
--accent: #b59e7d;                  /* Muted architectural bronze */
--radius: 0px;
--font-display: "Baskerville", "Cormorant Garamond", Georgia, serif;
--font-body: "Helvetica Neue", Inter, sans-serif;
```

### Grid, Typography & Components
- **Grid:** Spacious `1.1fr / 0.9fr` split hero + 3-column bronze-topped index + full-width horizontal chapter hairlines (`padding: clamp(28px, 5cqi, 64px)`).
- **Typography:** Classical serif Light/Regular (`2.5–4.4rem`, `line-height: 1.0`) for headlines, card titles, spec values, and italic pull-quotes; paired with quiet wide-tracked uppercase sans (`0.16–0.2em`) for nav, eyebrows, and table keys.
- **Cards:** Borderless columns crowned by a slender `1px solid rgba(181, 158, 125, 0.45)` bronze top rule and italic serif numbering.
- **Buttons / CTAs:** Solid muted bronze (`#b59e7d` with `#131210` ink) tracked uppercase rectangle + subtle bone-outline secondary.
- **App / Dashboard Adaptation:** Best reserved for cultural platforms, editorial publications, architectural/hospitality sites, or dark-mode media curators rather than heavy transactional spreadsheets.

- **Signature Move:** Shift black toward warm espresso (`#131210`), white toward warm bone (`#EAE5DC`), and anchor hierarchy with muted bronze hairlines and a light classical serif.
- **What Breaks It:** Cold slate/blue blacks (`#0f172a`), pure `#FFFFFF` glare, or rounded tech badges.

---

## 24. Split-Canvas 50/50 (Dual-Polarity Studio)

- **Lineage:** Pentagram, Collins, contemporary architectural studio portfolios & split-pane web apps.
- **Core Philosophy:** Divide the viewport decisively along a sharp vertical seam into two contrasting worlds—an anchored obsidian narrative/navigation pane on the left (`42%`) and a luminous ivory object/data workspace on the right (`58%`).

### Design Tokens
```css
--bg-left: #101010;
--ink-left: #f6f6f2;
--ink-left-muted: #b6b6af;
--rule-left: #2b2b2b;
--bg-right: #f9f9f6;
--surface-right: #ffffff;
--ink-right: #111111;
--ink-right-muted: #555555;
--rule-right: #e2e2dc;
--radius: 0px;
```

### Grid, Typography & Components
- **Grid:** `grid-template-columns: 42% 58%` (collapsing cleanly to `1fr` below `700px`). Zero seam border—pure black-against-ivory polarity draws the line automatically.
- **Typography:** Tight bold grotesk display (`-0.035em`, `line-height: 0.98`) anchoring the dark left wall; crisp regular sans + tabular monospace indices (`01`, `02`, `03`) organizing the bright right pane.
- **Left Pane (`42%`):** Hosts Masthead + Nav at top, Primary Thesis/Headline + CTA in middle, and Manifesto/Footnotes at bottom (can be `position: sticky; block-size: 100dvb` in full-page builds!).
- **Right Pane (`58%`):** Hosts primary artwork/preview frame, clean horizontal-ruled index rows, right-aligned spec table, and colophon.
- **Buttons / CTAs:** Crisp inverted ivory-on-obsidian primary button (`#f6f6f2` on `#101010`) + charcoal-outline secondary inside the dark pane.
- **App / Dashboard Adaptation:** Super effective for onboarding wizards, checkout/configuration flows, documentation explorers, and master-detail apps—putting navigation/context/summary permanently in the dark left rail while keeping dense tables/forms bright and high-legibility on the right.

- **Signature Move:** Separate "Why / Navigation / Context" (obsidian left pane) from "Content / Catalog / Data" (luminous ivory right pane) with zero seam border.
- **What Breaks It:** Putting heavy competing visuals on both sides, breaking vertical balance, or adding borders/shadows along the center split.
