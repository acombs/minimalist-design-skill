# Gold-Standard Specimen: Nocturne Telemetry (OLED Precision Instrument)

**Archetype Lineage:** `25` Nocturne Telemetry (Mode D · Architectural Dark & Polarity) · Graphic Energy Dial `0–1`
**Linter Mode:** `node scripts/design-lint.mjs <src> --radius-mode instrument --max-sizes 5`
**Optical Benchmark:** Pure `#000000` OLED void, strict 5-step Regular-weight (`400`) type scale, calm sentence-case labels (zero uppercase Swiss shouting), signature `26px` short white bar under every secondary metric, soft `12px` cool-slate obsidian cards (`#080A0D`), tactile `999px` pill CTAs, zero blurred drop shadows, zero glassmorphism, `100%` WCAG AA contrast (`>= 5.5:1`).

---

## Reference CSS Skeleton (Strict 5-Scale, Instrument Mode)

```css
:root {
  /* OLED Void & Cool-Slate Surfaces */
  --bg-canvas: #000000;
  --bg-rail: #040507;
  --bg-surface: #080a0d;
  --bg-active: #14181e;

  /* Ink (All pairs verified >= 5.5:1 WCAG AA on #000000 & #080A0D) */
  --ink-primary: #eef1f5;
  --ink-secondary: #9aa3af;
  --ink-meta: #828b98;
  --ink-on-pill: #0a0b0d;

  /* Rules, Silhouettes & Whisper Accents */
  --rule-subtle: #161a20;
  --rule-card: #191d24;
  --rule-track: #222730;
  --slate-fill: #1b2029;
  --slate-stroke: #47505e;
  --accent-primary: #a69d8e;  /* Warm muted stone (peak / zone highlight) */
  --signal-alert: #cf6b6b;    /* Dusty coral (off-course / depletion threshold only) */
  --cta-silver: #cfd4da;

  /* Strict 5-Token Modular Type Scale (Regular 400 Dominance, Sentence Case) */
  --t-micro: 0.75rem;                            /* 12px — calm sentence-case captions & units */
  --t-meta: 0.8125rem;                           /* 13px — sidebar nav, card titles, pill buttons */
  --t-body: 1.25rem;                             /* 20px — page titles & watch headings */
  --t-sub: 1.625rem;                             /* 26px — secondary KPI numerals */
  --t-display: clamp(3.25rem, 8cqi, 5.5rem);     /* 52–88px — colossal Regular-weight hero metric */

  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Helvetica Neue", sans-serif;
  --radius-card: 12px;
  --radius-nav: 8px;
  --radius-pill: 999px;
  --ease-detent: cubic-bezier(0.2, 0, 0, 1);
}

.nocturne {
  background: var(--bg-canvas); color: var(--ink-primary);
  font-family: var(--font-sans); font-size: var(--t-meta); line-height: 1.45;
}
.nums { font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1; }

/* 1. Quiet Left Navigation Rail */
.nocturne-shell { display: grid; grid-template-columns: 204px minmax(0, 1fr); min-block-size: 100vh; }
.nocturne-rail {
  background: var(--bg-rail); border-inline-end: 1px solid var(--rule-subtle);
  padding: 20px 14px; display: flex; flex-direction: column; gap: 20px;
}
.rail-btn {
  appearance: none; border: 0; background: transparent; border-radius: var(--radius-nav);
  padding: 9px 11px; display: flex; align-items: center; gap: 10px;
  font-size: var(--t-meta); color: var(--ink-meta); cursor: pointer;
}
.rail-btn[aria-current="page"] { background: var(--bg-active); color: var(--ink-primary); }

/* 2. Hero Metric + Signature Progress Hairline */
.hero-metric { display: grid; gap: 10px; }
.hero-value {
  font-size: var(--t-display); font-weight: 400; letter-spacing: -0.04em;
  line-height: 0.9; color: var(--ink-primary);
}
.progress-hairline { position: relative; inline-size: 100%; block-size: 1px; background: var(--rule-track); }
.progress-hairline-fill { position: absolute; inset-block-start: -0.5px; inset-inline-start: 0; block-size: 2px; background: var(--ink-primary); }
.metric-caption { font-size: var(--t-micro); color: var(--ink-meta); }

/* 3. Secondary KPI with Signature 26px Short White Under-Bar */
.kpi-stat { display: grid; gap: 6px; align-content: start; }
.kpi-val { font-size: var(--t-sub); font-weight: 400; letter-spacing: -0.02em; line-height: 1.05; }
.kpi-unit { font-size: var(--t-micro); color: var(--ink-meta); margin-inline-start: 4px; }
.kpi-label { font-size: var(--t-micro); color: var(--ink-secondary); }
.kpi-bar { inline-size: 26px; block-size: 1.5px; background: var(--ink-primary); margin-block-start: 2px; }

/* 4. Soft 12px Obsidian Telemetry Card (Zero Drop Shadows) */
.nocturne-card {
  background: var(--bg-surface); border: 1px solid var(--rule-card);
  border-radius: var(--radius-card); padding: 20px 22px; display: grid; gap: 16px;
}
.card-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.card-title { font-size: var(--t-meta); font-weight: 400; color: var(--ink-primary); }
.card-meta { font-size: var(--t-micro); color: var(--ink-meta); }

/* 5. Tactile Pill CTAs (Hollow Desktop / Silver Mobile-Watch) */
.pill-outline {
  appearance: none; background: transparent; color: var(--ink-primary);
  border: 1px solid var(--rule-track); border-radius: var(--radius-pill);
  padding: 10px 22px; font-size: var(--t-meta); cursor: pointer;
}
.pill-outline:focus-visible { outline: 2px solid var(--ink-primary); outline-offset: 2px; }
.pill-silver {
  appearance: none; border: 0; background: var(--cta-silver); color: var(--ink-on-pill);
  border-radius: var(--radius-pill); padding: 13px 20px; font-size: var(--t-meta); font-weight: 500; cursor: pointer;
}

@media (max-width: 820px) {
  .nocturne-shell { grid-template-columns: 1fr; }
  .nocturne-rail { border-inline-end: 0; border-block-end: 1px solid var(--rule-subtle); }
}
```

## Sculptural Instrument Notes
- **Typography:** Keep `font-weight: 400` on large numbers (`29.6`, `118.6`, `7,940`) and calm sentence case on every label (`Readiness`, `Cols on the route`, `Back to course`). Never add uppercase monospace tracking or Swiss index numbers (`01 ·`).
- **Color Discipline:** 97%+ pure `#000000` / `#080A0D` / cool slate; reserve `#A69D8E` warm stone strictly for peak highlights/endurance zones and `#CF6B6B` dusty coral strictly for depletion or off-course alerts.
