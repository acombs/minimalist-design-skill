# Gold-Standard Specimen: Data Cockpit / Operational Dashboard

**Archetype Lineage:** `01` Vignelli Unigrid + `02` Vignelli Wayfinding (Restrained) · Graphic Energy Dial `1`
**Optical Benchmark:** Strict 5-step type scale (`0.6875rem`, `0.75rem`, `0.875rem`, `1.0625rem`, `clamp(1.5rem, 3cqi, 2.25rem)`), bright `#FFFFFF` ground, `< 2%` surgical vermilion ink, `0px` corners everywhere, zero blurred shadows, zero circles, `2:1` macro-to-micro spacing rhythm.

---

## Reference CSS Skeleton (Strict 5-Scale, Zero-Shadow)

```css
:root {
  /* Surfaces */
  --bg-canvas: #ffffff;
  --bg-surface: #f5f5f4;
  --bg-hover: #f7f7f6;
  --bg-header: #111111;

  /* Ink (All pairs verified >= 4.5:1 WCAG AA on #FFFFFF) */
  --ink-primary: #111111;
  --ink-secondary: #404040;
  --ink-meta: #595959;
  --ink-on-dark: #ffffff;

  /* Rules */
  --rule-subtle: #e0e0de;
  --rule-default: #cccccc;
  --rule-strong: #111111;

  /* Surgical Signal Palette (< 2% viewport area) */
  --accent-primary: #c81e1e;
  --signal-pos: #146c43;
  --signal-neg: #c81e1e;
  --signal-warn: #8a5a00;

  /* Strict 5-Token Modular Type Scale (NO other font-size values allowed) */
  --t-micro: 0.6875rem;                 /* 11px — mono kickers, tags, table th */
  --t-meta: 0.75rem;                    /* 12px — ticker strip, tabs, captions */
  --t-body: 0.875rem;                   /* 14px — prose, table cells, controls */
  --t-sub: 1.0625rem;                   /* 17px — card/story titles, KPI states */
  --t-display: clamp(1.5rem, 3cqi, 2.25rem); /* 24–36px — primary briefing headline */

  --font-sans: "Helvetica Neue", -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif;
  --font-mono: "SF Mono", "Menlo", ui-monospace, monospace;
  --radius: 0px;
  --ease-detent: cubic-bezier(0.2, 0, 0, 1);
}

.cockpit { background: var(--bg-canvas); color: var(--ink-primary); font-family: var(--font-sans); font-size: var(--t-body); line-height: 1.52; }
.nums { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }

/* 1. Slim Masthead Band + Quiet Light Utility Strip */
.masthead-bar {
  background: var(--bg-header);
  color: var(--ink-on-dark);
  border-block-start: 3px solid var(--accent-primary);
  padding: 12px clamp(16px, 3cqi, 36px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}
.masthead-brand { font-size: var(--t-body); font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
.masthead-btn {
  background: transparent; color: var(--ink-on-dark); border: 1px solid rgba(255,255,255,0.36);
  padding: 4px 10px; font-family: var(--font-mono); font-size: var(--t-micro); letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer;
}
.masthead-btn:hover { background: var(--accent-primary); border-color: var(--accent-primary); }
.masthead-btn:focus-visible { outline: 2px solid var(--ink-on-dark); outline-offset: 2px; }

.ticker-strip {
  display: flex; overflow-x: auto; scroll-snap-type: x proximity;
  background: var(--bg-surface); border-block-end: 1px solid var(--rule-subtle);
  padding-inline: clamp(16px, 3cqi, 36px);
}
.ticker-cell { flex: 1 0 auto; min-inline-size: 98px; padding: 10px 12px 10px 0; margin-inline-end: 12px; border-inline-end: 1px solid var(--rule-subtle); scroll-snap-align: start; }
.ticker-cell:last-child { border-inline-end: 0; }

/* 2. Numbered Swiss Tabs (Zero Circles) */
.tab-bar { display: flex; overflow-x: auto; gap: 24px; padding-inline: clamp(16px, 3cqi, 36px); border-block-end: 2px solid var(--rule-strong); }
.tab-btn {
  appearance: none; border: 0; background: transparent; padding: 12px 0; min-block-size: 44px;
  display: inline-flex; align-items: center; gap: 6px; cursor: pointer; white-space: nowrap;
  font-size: var(--t-meta); font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--ink-meta);
}
.tab-btn[aria-selected="true"] { color: var(--ink-primary); box-shadow: inset 0 -3px 0 var(--accent-primary); }

/* 3. Macro Section Rhythm (36px macro vs 12–16px micro) */
.cockpit-body { padding: clamp(24px, 3.6cqi, 40px) clamp(16px, 3cqi, 36px) 48px; display: grid; gap: 36px; }
.sec-head { display: flex; justify-content: space-between; align-items: baseline; padding-block-end: 8px; border-block-end: 2px solid var(--rule-strong); margin-block-end: 16px; }
.sec-title { font-size: var(--t-meta); font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; }

/* 4. Open 2px-Ruled Light Table + 1px Rectangular Micro-Tags */
.swiss-table { width: 100%; border-collapse: collapse; }
.swiss-table thead th {
  text-align: left; font-family: var(--font-mono); font-size: var(--t-micro); font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.08em; color: var(--ink-meta);
  padding: 0 12px 10px 0; border-block-end: 2px solid var(--rule-strong);
}
.swiss-table tbody tr { border-block-end: 1px solid var(--rule-subtle); }
.swiss-table tbody tr:hover { background: var(--bg-hover); }
.swiss-table tbody td { padding: 10px 12px 10px 0; font-size: var(--t-body); }
.swiss-table .r { text-align: right; }

.micro-tag {
  display: inline-block; padding: 1px 6px; border: 1px solid var(--rule-default);
  font-family: var(--font-mono); font-size: var(--t-micro); font-weight: 600;
  letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-secondary);
}
.micro-tag[data-tone="alert"] { border-color: var(--accent-primary); color: var(--accent-primary); }
.micro-tag[data-tone="positive"] { border-color: var(--signal-pos); color: var(--signal-pos); }

/* 5. Zero-Shadow Framed Chart Popover */
.chart-popover {
  background: var(--bg-canvas); border: 2px solid var(--rule-strong);
  border-block-start: 3px solid var(--accent-primary); padding: 14px 16px; inline-size: min(340px, 92vw);
}

@media (max-width: 680px) {
  .hide-sm { display: none; }
}
```

## Micro-Typography Rules Demonstrated Here
- Use true minus signs (`−1.50%`, U+2212) on negative figures and explicit `+` on positive deltas (`+0.80%`).
- Every numeric column sets `.r` + `.nums` (`tabular-nums`) so decimal points align vertically down the page.
- Zero `box-shadow` blur (the single `inset 0 -3px 0` on `.tab-btn[aria-selected="true"]` is a flat `0px`-blur hairline indicator).
