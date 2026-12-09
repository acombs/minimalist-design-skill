# Gold-Standard Specimen: Product Catalog / Object Showcase

**Archetype Lineage:** `17` Gallery White Cube (Pure Museum Clarity) or `09` Nordic / Vitsoe (Warm Domestic) · Graphic Energy Dial `0–1`
**Optical Benchmark:** Strict 5-step type scale, unbordered neutral plinths paired with structured **museum wall labels**, calm specification matrix, zero floating card drop-shadows, zero noisy badge clutter.

---

## Reference CSS Skeleton (White Cube Plinth & Wall Label)

```css
:root {
  --bg-canvas: #ffffff;     /* Swap to #f7f5f0 for Nordic 09 warmth */
  --bg-plinth: #f5f5f4;     /* Swap to #ede9e0 for Nordic 09 linen */
  --ink-primary: #111111;   /* Swap to #222621 for Nordic 09 charcoal */
  --ink-secondary: #404040;
  --ink-meta: #595959;
  --rule-subtle: #e5e5e3;
  --rule-strong: #111111;
  --accent-primary: #111111; /* Swap to #2f3b31 pine for Nordic 09 */
  --radius: 0px;            /* Swap to 4px ONLY if using Nordic 09 */

  /* Strict 5-Token Scale */
  --t-micro: 0.6875rem;
  --t-meta: 0.75rem;
  --t-body: 0.875rem;
  --t-sub: 1.0625rem;
  --t-display: clamp(1.75rem, 3.6cqi, 2.75rem);

  --font-sans: "Helvetica Neue", -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif;
  --font-mono: "SF Mono", "Menlo", ui-monospace, monospace;
}

.catalog {
  background: var(--bg-canvas); color: var(--ink-primary); font-family: var(--font-sans);
  padding: clamp(24px, 4.5cqi, 64px); display: grid; gap: 56px;
}

/* Exhibition 7/5 Featured Object Hero */
.hero-object { display: grid; grid-template-columns: 7fr 5fr; gap: clamp(24px, 4cqi, 56px); align-items: end; padding-block-end: 40px; border-block-end: 1px solid var(--rule-subtle); }
.hero-plinth { background: var(--bg-plinth); aspect-ratio: 4 / 3; border-radius: var(--radius); display: grid; place-items: center; }
.hero-meta { display: grid; gap: 16px; }
.hero-h1 { font-size: var(--t-display); font-weight: 500; line-height: 1.04; letter-spacing: -0.035em; }
.hero-desc { font-size: var(--t-body); line-height: 1.62; color: var(--ink-secondary); max-inline-size: 42ch; }

/* 3-Up Plinth Grid with Structured Museum Wall Labels */
.plinth-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; }
.plinth-card { display: grid; gap: 14px; align-content: start; }
.plinth-stage { background: var(--bg-plinth); aspect-ratio: 1 / 1; border-radius: var(--radius); display: grid; place-items: center; }
.wall-label { display: grid; gap: 4px; padding-block-start: 10px; border-block-start: 1px solid var(--rule-subtle); }
.wall-row { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
.wall-title { font-size: var(--t-sub); font-weight: 600; letter-spacing: -0.015em; }
.wall-price { font-family: var(--font-mono); font-size: var(--t-body); font-variant-numeric: tabular-nums; }
.wall-dims { font-family: var(--font-mono); font-size: var(--t-micro); color: var(--ink-meta); letter-spacing: 0.04em; }

/* Quiet Primary Action */
.action-btn {
  justify-self: start; appearance: none; background: var(--accent-primary); color: #ffffff;
  border: 1px solid var(--accent-primary); border-radius: var(--radius); padding: 10px 18px;
  font-size: var(--t-meta); font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer;
}
.action-btn:hover { background: transparent; color: var(--accent-primary); }

@media (max-width: 720px) {
  .hero-object, .plinth-grid { grid-template-columns: 1fr; }
}
```
