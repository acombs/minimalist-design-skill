# Gold-Standard Specimen: Editorial Monograph / Studio / Portfolio

**Archetype Lineage:** `04` Müller-Brockmann Swiss Grid + `17` Gallery White Cube (with `13` Zen Ink dark-mode polarity notes) · Graphic Energy Dial `0–1`
**Optical Benchmark:** Strict 5-step type scale, Columns 1–4 deliberately sparse so all main copy locks to **Grid Line 5**, `≥ 2.5×` macro-to-micro vertical rhythm, zero cards, zero shadows.

---

## Reference CSS Skeleton (Asymmetric Col-5 Spine)

```css
:root {
  --bg-canvas: #ffffff;
  --bg-plinth: #f5f5f4;
  --ink-primary: #111111;
  --ink-secondary: #383838;
  --ink-meta: #595959;
  --rule-subtle: #e2e2e0;
  --rule-strong: #111111;
  --accent-primary: #0047ab; /* Zurich Cobalt — < 2% area */

  /* Strict 5-Token Scale */
  --t-micro: 0.6875rem;
  --t-meta: 0.75rem;
  --t-body: 0.9375rem;
  --t-sub: 1.125rem;
  --t-display: clamp(2rem, 5cqi, 3.75rem);

  --font-sans: "Helvetica Neue", -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif;
  --font-mono: "SF Mono", "Menlo", ui-monospace, monospace;
}

.monograph {
  background: var(--bg-canvas); color: var(--ink-primary); font-family: var(--font-sans);
  padding: clamp(24px, 4cqi, 56px); display: grid; gap: 64px; /* Macro rhythm */
}

/* 12-Column Swiss Grid: Cols 1–4 Index/Void, Cols 5–12 Primary Spine */
.swiss-band {
  display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 20px;
  padding-block-start: 20px; border-block-start: 2px solid var(--rule-strong);
}
.band-index {
  grid-column: 1 / 5; font-family: var(--font-mono); font-size: var(--t-micro);
  letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-meta);
  display: grid; gap: 6px; align-content: start;
}
.band-index strong { color: var(--accent-primary); font-weight: 700; }
.band-content { grid-column: 5 / 13; display: grid; gap: 24px; }

.mono-display {
  font-size: var(--t-display); font-weight: 700; line-height: 0.96;
  letter-spacing: -0.04em; max-inline-size: 16ch;
}
.mono-lead { font-size: var(--t-sub); line-height: 1.5; color: var(--ink-secondary); max-inline-size: 48ch; }

/* Open 3-Column Work Index inside Cols 5–12 (Top Rule Only — No Box) */
.work-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.work-item { border-block-start: 2px solid var(--rule-strong); padding-block-start: 14px; display: grid; gap: 10px; align-content: start; }
.work-plinth { aspect-ratio: 4 / 3; background: var(--bg-plinth); display: grid; place-items: center; }
.work-title { font-size: var(--t-body); font-weight: 700; letter-spacing: -0.015em; }
.work-label { font-family: var(--font-mono); font-size: var(--t-micro); color: var(--ink-meta); line-height: 1.5; }

/* Bare Editorial Link (Zero Pill / Box Chrome) */
.editorial-link {
  justify-self: start; font-size: var(--t-meta); font-weight: 600; text-transform: uppercase;
  letter-spacing: 0.08em; color: var(--ink-primary); text-decoration: none;
  padding-block-end: 3px; border-block-end: 2px solid var(--ink-primary);
}
.editorial-link:hover { color: var(--accent-primary); border-color: var(--accent-primary); }

@media (max-width: 760px) {
  .band-index, .band-content { grid-column: 1 / -1; }
  .band-index { margin-block-end: 16px; }
  .work-grid { grid-template-columns: 1fr; }
}
```

## Dark Polarity Swap (`13` Zen Ink)
Swap only tokens—keep the exact geometry:
`--bg-canvas: #0a0a0a; --bg-plinth: #141412; --ink-primary: #f0f0ec; --ink-secondary: #c4c4be; --ink-meta: #8c8c86; --rule-strong: rgba(240,240,236,0.22); --accent-primary: #f0f0ec;` and drop `.mono-display` weight from `700` to `300`.
