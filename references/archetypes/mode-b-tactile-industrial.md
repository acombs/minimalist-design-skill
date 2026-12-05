# Mode B: Tactile Industrial (Functional & Human Precision)

**Position on Spectrum:** Honest materials, warm tactile neutrals, disciplined engineering utility, clear semantic micro-signals.
**Archetypes Covered:** `06` Braun / Dieter Rams · `09` Nordic / Vitsoe Domestic · `10` Precision Engineering Sheet.

---

## 06. Braun / Dieter Rams Functionalism (Ulm School)

- **Lineage:** Dieter Rams (*Ten Principles for Good Design*), Hans Gugelot, Ulm School of Design.
- **Core Philosophy:** "Less, but better." A calm matte-aluminum hardware chassis where 95% of UI is warm neutral gray and color enters strictly by semantic function (green = live/on, signal orange = primary trigger).

### Design Tokens
```css
--bg: #ecece7;
--surface-chassis: #f4f4f0;
--surface-panel: #edede7;
--surface-recessed: #e6e5df;
--surface-dark: #2b2b29;
--ink: #262624;
--ink-muted: #54544e;
--rule: #d5d4cc;
--rule-strong: #c9c8c0;
--accent-action: #e85d04;   /* Primary action ONLY */
--accent-status: #2e7d32;   /* Active / power LED ONLY */
--radius-frame: 6px;
--radius-control: 3px;      /* Machined bevel, never bubbly */
```

### Grid, Typography & Components
- **Grid:** Contained chassis frame (`border: 1px solid #c9c8c0; border-radius: 6px`) resting inside `#ecece7` aluminum field; balanced 2-col hero, 3-col recessed modules, `1fr / 2fr` technical data bay.
- **Typography:** Display `weight: 600`, restrained human scale (`2–3.1rem`), `-0.03em`. Navigation, labels, table keys, and buttons set in **calm lowercase** (`text-transform: lowercase`) paired with tabular monospace values.
- **Masthead:** Top machined bezel (`#edede7`) with lowercase brand mark + tiny `8px` green status dot (`#2e7d32`).
- **Cards / Modules:** Recessed `#edede7` panels (`border: 1px solid #d1d0c8; border-radius: 4px`) with tiny signal-orange unit codes (`unit 01`).
- **Tables / Specs:** `1fr` lowercase description column + `2fr` horizontal-ruled tabular monospace readouts.
- **Buttons / CTAs:** Single signal-orange (`#e85d04`, `3px` radius) primary trigger + matte stone (`#e3e2dc`) secondary control.
- **App / Dashboard Adaptation:** Ideal for serious software tools, audio/finance apps, and settings panels. Group controls inside recessed hardware bays; use crisp `3px` tactile switches/buttons; reserve orange strictly for the single primary commit action per view.

- **Signature Move:** Encode color strictly by physical function (green LED = active state, signal orange = primary action, matte warm gray = everything else).
- **What Breaks It:** Stark `#FFFFFF` glare, uppercase shouting, decorative colors without semantic meaning, or oversized pill corners.

---

## 09. Nordic / Vitsoe Domestic Minimalism

- **Lineage:** Vitsoe (606 Universal Shelving), Poul Kjærholm, Alvar Aalto, contemporary Scandinavian web craft.
- **Core Philosophy:** Human, inviting minimalism—warming neutrals toward birch/oatmeal and replacing stark `#000000` with deep pine-charcoal so interfaces feel calm and livable.

### Design Tokens
```css
--bg: #f7f5f0;
--surface-card: #ffffff;
--surface-warm: #ede9e0;
--ink: #222621;
--ink-muted: #4c4e48;
--ink-meta: #787166;
--rule: #e2ddd3;
--accent: #2f3b31;          /* Deep Nordic pine */
--radius: 4px;              /* 6px max on large panels */
```

### Grid, Typography & Components
- **Grid:** Calm 50/50 split hero, 3-column shelf (`22px` gutters), `1fr / 2fr` spec layout, unhurried vertical pacing (`36–68px`).
- **Typography:** Display `weight: 500`, warm tracking (`-0.025em`), `line-height: 1.1`. Body `line-height: 1.68` for relaxed reading. Optional warm book serif (`Iowan Old Style` / `Newsreader`) for pull-quotes only.
- **Cards:** Clean `#ffffff` surfaces on `#f7f5f0` birch ground (`1px solid #e7e2d8`, `6px` radius, zero drop shadow).
- **Tables:** Soft `#e5e0d6` row dividers, muted taupe labels (`#6e695f`), generous `12px` vertical padding.
- **Buttons / CTAs:** Deep Nordic pine (`#2f3b31`, `4px` radius) primary button + warm oat (`#ebe6dc`) secondary.
- **App / Dashboard Adaptation:** Great for consumer apps, calm workspaces, knowledge tools, and catalogs where pure Swiss austerity feels too stern. Keeps `4–6px` gentle warmth without ever sliding into bubbly SaaS tropes.

- **Signature Move:** Warm every neutral gray 4–6% toward oat/birch and swap harsh `#000000` for deep charcoal-pine (`#222621`).
- **What Breaks It:** Cold blue-grays, sharp `0px` harsh black borders, dense cramped rows, or loud primary accents.

---

## 10. Precision Engineering Sheet (CAD / Drafting Matrix)

- **Lineage:** Technical hardware documentation, Teenage Engineering web manuals, ISO drafting tables.
- **Core Philosophy:** Transparent engineering rigor—exposed `1px` frame lines over a faint drafting grid, safety-orange revision badges, and cellular specification matrices.

### Design Tokens
```css
--bg: #fafafa;
--grid-line: rgba(0, 0, 0, 0.04); /* 28px background grid */
--surface: rgba(250, 250, 250, 0.94);
--ink: #141414;
--ink-muted: #454545;
--rule: #141414;
--accent: #ff4d00;                /* Safety orange */
--radius: 0px;
--font-mono: "SF Mono", "IBM Plex Mono", Menlo, monospace;
```

### Grid, Typography & Components
- **Grid:** Single continuous `1px solid #141414` outer CAD frame resting on a faint `28px` drafting-grid canvas; subdivided internally with `1px solid #141414` seams (zero floating gaps).
- **Typography:** Bold grotesk display (`-0.035em`) paired heavily with crisp monospace (`0.72–0.8rem`) for nav, badges, indices (`[01]`), and values.
- **Masthead:** Document header (`BRAND // DOC-01`) with a compact safety-orange `REV 4.2` badge and slash-prefixed mono nav links (`/Objects`).
- **Cards / Cells:** Contiguous 3-column framed cells with orange bracketed indices (`[01]`).
- **Tables / Matrix:** Signature **3×2 cellular spec matrix** (`grid-template-columns: repeat(3, 1fr)`) where each cell stacks a tiny uppercase mono key above a bold tabular mono value.
- **Buttons / CTAs:** Safety-orange monospace command button + crisp `1px solid #141414` hollow secondary.
- **App / Dashboard Adaptation:** Exceptional for analytics dashboards, developer tools, hardware configurators, and technical catalogs—KPI strips become crisp 4-column cellular CAD matrices with zero chartjunk.

- **Signature Move:** Replace vertical key-value lists with a contiguous 3-column cellular specification matrix inside a `1px` drafting frame.
- **What Breaks It:** Serif fonts, rounded corners, vague marketing fluff, or soft faded borders.
