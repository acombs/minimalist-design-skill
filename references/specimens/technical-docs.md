# Gold-Standard Specimen: Technical Documentation / Developer Tool

**Archetype Lineage:** `10` Precision Engineering Sheet + `02` Vignelli Wayfinding (Restrained) · Graphic Energy Dial `1`
**Optical Benchmark:** Strict 5-step type scale, sticky left numbered TOC rail (`220px`), `1px` CAD cellular parameter matrix, crisp zero-glow code blocks, `< 2%` safety-orange or vermilion revision signals.

---

## Reference CSS Skeleton (Drafting Rail + Cellular Spec Matrix)

```css
:root {
  --bg-canvas: #ffffff;
  --bg-surface: #f7f7f6;
  --ink-primary: #141414;
  --ink-secondary: #3d3d3d;
  --ink-meta: #5c5c5c;
  --rule-subtle: #dededc;
  --rule-strong: #141414;
  --accent-primary: #c81e1e; /* Or #ff4d00 for CAD spec sheets */

  /* Strict 5-Token Scale */
  --t-micro: 0.6875rem;
  --t-meta: 0.75rem;
  --t-body: 0.875rem;
  --t-sub: 1.0625rem;
  --t-display: clamp(1.5rem, 2.8cqi, 2.125rem);

  --font-sans: "Helvetica Neue", -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif;
  --font-mono: "SF Mono", "Menlo", ui-monospace, monospace;
}

.docs-shell {
  background: var(--bg-canvas); color: var(--ink-primary); font-family: var(--font-sans);
  display: grid; grid-template-columns: 220px minmax(0, 1fr); min-block-size: 100vh;
}

/* Sticky Left Technical Rail */
.docs-rail {
  border-inline-end: 1px solid var(--rule-strong); padding: 24px 18px;
  display: grid; gap: 20px; align-content: start;
}
.rail-id { font-family: var(--font-mono); font-size: var(--t-micro); letter-spacing: 0.08em; text-transform: uppercase; padding-block-end: 12px; border-block-end: 2px solid var(--rule-strong); }
.rail-link {
  display: flex; gap: 8px; padding: 6px 0; text-decoration: none;
  font-size: var(--t-meta); color: var(--ink-meta); border-block-end: 1px solid var(--rule-subtle);
}
.rail-link[aria-current="page"] { color: var(--ink-primary); font-weight: 700; box-shadow: inset 3px 0 0 var(--accent-primary); padding-inline-start: 8px; }

/* Document Reading Spine */
.docs-main { padding: clamp(24px, 3.6cqi, 44px); display: grid; gap: 36px; max-inline-size: 78ch; align-content: start; }
.doc-head { border-block-end: 2px solid var(--rule-strong); padding-block-end: 20px; display: grid; gap: 10px; }
.doc-rev {
  justify-self: start; padding: 2px 6px; border: 1px solid var(--accent-primary); color: var(--accent-primary);
  font-family: var(--font-mono); font-size: var(--t-micro); font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
}
.doc-h1 { font-size: var(--t-display); font-weight: 700; line-height: 1.08; letter-spacing: -0.03em; }

/* 3x2 Cellular CAD Specification Matrix */
.spec-matrix {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
  border-block-start: 1px solid var(--rule-strong); border-inline-start: 1px solid var(--rule-strong);
}
.spec-cell {
  padding: 12px 14px; border-inline-end: 1px solid var(--rule-strong); border-block-end: 1px solid var(--rule-strong);
  display: grid; gap: 4px;
}
.spec-key { font-family: var(--font-mono); font-size: var(--t-micro); text-transform: uppercase; letter-spacing: 0.08em; color: var(--ink-meta); }
.spec-val { font-family: var(--font-mono); font-size: var(--t-body); font-weight: 700; font-variant-numeric: tabular-nums; }

/* Zero-Glow Monospace Code Panel */
.code-panel {
  background: var(--bg-surface); border: 1px solid var(--rule-strong);
  border-inline-start: 3px solid var(--rule-strong); padding: 14px 16px;
  font-family: var(--font-mono); font-size: var(--t-meta); line-height: 1.6; overflow-x: auto;
}

@media (max-width: 760px) {
  .docs-shell { grid-template-columns: 1fr; }
  .docs-rail { border-inline-end: 0; border-block-end: 2px solid var(--rule-strong); }
  .spec-matrix { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
```
