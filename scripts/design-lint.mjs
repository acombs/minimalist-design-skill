#!/usr/bin/env node
/**
 * Minimalist Design Studio — Zero-Dependency Static Design Auditor (v2.1.0)
 *
 * Read-only analyzer using ONLY Node built-ins (node:fs, node:path).
 * Zero external packages, zero network calls, zero shell execution, zero writes.
 *
 * Usage:
 *   node scripts/design-lint.mjs <file-or-dir> [options]
 *
 * Options:
 *   --radius-mode strict|bevel|instrument
 *       strict     = 0px everywhere (default)
 *       bevel      = <=6px machined bevels (Braun/Rams 06, Nordic 09)
 *       instrument = <=12px dark cards + 999px pill CTAs (Nocturne Telemetry 25)
 *   --max-sizes <N>              Max distinct font-size values allowed (default: 5, Vignelli Scale Law)
 *   --json                       Output structured JSON report
 */

import fs from "node:fs";
import path from "node:path";

const IGNORE_DIRS = new Set([
  "node_modules", ".git", "dist", "build", ".next", ".nuxt", ".svelte-kit",
  "coverage", ".cache", ".venv", "__pycache__", "vendor", ".turbo"
]);
const ALLOWED_EXTS = new Set([".css", ".scss", ".html", ".htm", ".jsx", ".tsx", ".js", ".ts", ".vue", ".svelte"]);
const MAX_FILE_BYTES = 2 * 1024 * 1024;

function parseArgs(argv) {
  const opts = { target: null, radiusMode: "strict", maxSizes: 5, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--radius-mode" && argv[i + 1]) {
      opts.radiusMode = argv[++i];
    } else if (a === "--max-sizes" && argv[i + 1]) {
      opts.maxSizes = Number(argv[++i]) || 5;
    } else if (a === "--json") {
      opts.json = true;
    } else if (a === "-h" || a === "--help") {
      printUsage();
      process.exit(0);
    } else if (!a.startsWith("-") && !opts.target) {
      opts.target = a;
    }
  }
  return opts;
}

function printUsage() {
  console.log(
    "Usage: node scripts/design-lint.mjs <file-or-dir> [--radius-mode strict|bevel|instrument] [--max-sizes 5] [--json]"
  );
}

function walkFiles(targetPath) {
  const resolved = path.resolve(targetPath);
  if (!fs.existsSync(resolved)) {
    throw new Error(`Target not found: ${resolved}`);
  }
  const stat = fs.statSync(resolved);
  if (stat.isFile()) return [resolved];

  const out = [];
  function recurse(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!IGNORE_DIRS.has(entry.name)) recurse(path.join(dir, entry.name));
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (ALLOWED_EXTS.has(ext)) {
          const full = path.join(dir, entry.name);
          if (fs.statSync(full).size <= MAX_FILE_BYTES) out.push(full);
        }
      }
    }
  }
  recurse(resolved);
  return out.sort();
}

function lineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index && i < text.length; i++) {
    if (text.charCodeAt(i) === 10) line++;
  }
  return line;
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
}

/**
 * Determine whether a CSS box-shadow declaration contains any non-zero blur radius.
 * Flat 0px-blur hairline rules like `inset 0 -3px 0 #c81e1e` are permitted.
 */
function hasBlurredShadow(value) {
  const v = value.trim().toLowerCase();
  if (!v || /^(none|0|inherit|initial|unset)$/.test(v)) return false;
  // Split top-level commas (outside parentheses)
  const parts = [];
  let depth = 0, cur = "";
  for (const ch of v) {
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      parts.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur);

  for (const part of parts) {
    // Strip function calls (rgba/var/hsl/etc.) and hex colors so only lengths remain
    const cleaned = part
      .replace(/\b(?:rgba?|hsla?|oklch|color-mix|var)\([^)]*\)/g, " ")
      .replace(/#[0-9a-f]{3,8}\b/g, " ")
      .replace(/\binset\b/g, " ");
    const lengths = cleaned.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:px|rem|em|vw|vh|%)?|\b0\b/g) || [];
    // CSS box-shadow length order: offset-x, offset-y, [blur-radius], [spread-radius]
    if (lengths.length >= 3) {
      const blurNum = parseFloat(lengths[2]);
      if (!Number.isNaN(blurNum) && blurNum > 0) return true;
    }
  }
  return false;
}

const TW_FONT_SIZE_MAP = {
  "text-xs": "12px",
  "text-sm": "14px",
  "text-base": "16px",
  "text-lg": "18px",
  "text-xl": "20px",
  "text-2xl": "24px",
  "text-3xl": "30px",
  "text-4xl": "36px",
  "text-5xl": "48px",
  "text-6xl": "60px",
  "text-7xl": "72px"
};

function normalizeFontSize(rawToken) {
  let t = rawToken.trim().replace(/\s+/g, " ");
  if (TW_FONT_SIZE_MAP[t]) return TW_FONT_SIZE_MAP[t];
  const arb = t.match(/^text-\[([^\]]+)\]$/);
  if (arb) t = arb[1].trim();
  const remM = t.match(/^(\d+(?:\.\d+)?)rem$/i);
  if (remM) {
    const px = Number((parseFloat(remM[1]) * 16).toFixed(2));
    return `${px}px`;
  }
  const pxM = t.match(/^(\d+(?:\.\d+)?)px$/i);
  if (pxM) {
    const px = Number(parseFloat(pxM[1]).toFixed(2));
    return `${px}px`;
  }
  return t;
}

function parsePx(token) {
  const t = token.trim().toLowerCase();
  if (t === "0") return 0;
  const m = t.match(/^([+-]?(?:\d+\.?\d*|\.\d+))(px|rem|em|%)$/);
  if (!m) return null;
  const val = parseFloat(m[1]);
  const unit = m[2];
  if (unit === "px") return val;
  if (unit === "rem" || unit === "em") return val * 16;
  if (unit === "%") return val === 50 ? Infinity : val;
  return null;
}

/* ---------- WCAG 2.1 Contrast Utilities ---------- */
function parseHex(hex) {
  const m = hex.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  return [
    parseInt(h.slice(0, 2), 16) / 255,
    parseInt(h.slice(2, 4), 16) / 255,
    parseInt(h.slice(4, 6), 16) / 255
  ];
}

function relLuminance([r, g, b]) {
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastRatio(hexA, hexB) {
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  if (!a || !b) return null;
  const l1 = relLuminance(a);
  const l2 = relLuminance(b);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function extractCssRegions(filePath, content) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".css" || ext === ".scss") {
    return [{ css: content, baseOffset: 0 }];
  }
  if (ext === ".html" || ext === ".htm" || ext === ".vue" || ext === ".svelte") {
    const regions = [];
    const re = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
    let m;
    while ((m = re.exec(content)) !== null) {
      const innerOffset = m.index + m[0].indexOf(m[1]);
      regions.push({ css: m[1], baseOffset: innerOffset });
    }
    return regions;
  }
  return [];
}

function analyze(opts) {
  const files = walkFiles(opts.target);
  const rootDir = fs.statSync(path.resolve(opts.target)).isDirectory()
    ? path.resolve(opts.target)
    : path.dirname(path.resolve(opts.target));

  const errors = [];
  const warnings = [];
  const fontSizes = new Map(); // normalized size -> Set of "rel:line"
  const contrastResults = [];
  let hasTableMarkup = false;
  let hasTabularNums = false;

  const addIssue = (list, rule, file, line, message, snippet) => {
    list.push({ rule, file: path.relative(rootDir, file) || path.basename(file), line, message, snippet: snippet.trim().slice(0, 110) });
  };

  for (const file of files) {
    const raw = fs.readFileSync(file, "utf8");
    const rel = path.relative(rootDir, file) || path.basename(file);

    if (/<table\b|<thead\b/i.test(raw)) hasTableMarkup = true;
    if (/tabular-nums/i.test(raw)) hasTabularNums = true;

    /* 1. CSS Analysis */
    const cssRegions = extractCssRegions(file, raw);
    for (const { css, baseOffset } of cssRegions) {
      const clean = stripCssComments(css);

      // 1a. Blurred box-shadow
      for (const m of clean.matchAll(/box-shadow\s*:\s*([^;{}]+);/gi)) {
        if (hasBlurredShadow(m[1])) {
          addIssue(errors, "no-drop-shadow", file, lineNumberAt(raw, baseOffset + m.index),
            "Blurred box-shadow violates Zero Drop Shadows invariant (use hairline rules or tonal stepping).", m[0]);
        }
      }

      // 1b. filter: drop-shadow(...)
      for (const m of clean.matchAll(/filter\s*:\s*[^;{}]*drop-shadow\([^)]*\)/gi)) {
        addIssue(errors, "no-drop-shadow", file, lineNumberAt(raw, baseOffset + m.index),
          "CSS drop-shadow() filter violates Zero Drop Shadows invariant.", m[0]);
      }

      // 1c. backdrop-filter blur (glassmorphism)
      for (const m of clean.matchAll(/backdrop-filter\s*:\s*[^;{}]*blur\([^)]*\)/gi)) {
        addIssue(errors, "no-glassmorphism", file, lineNumberAt(raw, baseOffset + m.index),
          "Glassmorphism backdrop-filter blur violates Anti-Slop guardrail.", m[0]);
      }

      // 1d. Gradients
      for (const m of clean.matchAll(/\b(?:linear|radial|conic)-gradient\s*\(/gi)) {
        addIssue(errors, "no-gradients", file, lineNumberAt(raw, baseOffset + m.index),
          "Decorative CSS gradient violates flat modernist surface grammar.", m[0]);
      }

      // 1e. Zebra striping in CSS
      for (const m of clean.matchAll(/:nth-(?:child|of-type)\(\s*(?:even|odd|2n|2n\s*\+\s*1)\s*\)[^{]*\{[^}]*background/gi)) {
        addIssue(errors, "no-zebra-striping", file, lineNumberAt(raw, baseOffset + m.index),
          "Zebra-striped rows violate clean horizontal hairline table grammar.", m[0]);
      }

      // 1f. Radius law
      for (const m of clean.matchAll(/border(?:-[a-z-]+)?-radius\s*:\s*([^;{}]+);/gi)) {
        const val = m[1].trim();
        if (/^var\(/.test(val)) continue;
        const tokens = val.split(/[\s/]+/).filter(Boolean);
        const contextBefore = clean.slice(Math.max(0, m.index - 120), m.index);
        const isHardwareLed = /led\b/i.test(contextBefore);
        let violated = false;
        let reason = "";
        for (const tok of tokens) {
          const px = parsePx(tok);
          if (px === null) continue;
          if (px === Infinity) {
            if (!isHardwareLed && opts.radiusMode !== "instrument") {
              violated = true;
              reason = "50% circle radius is banned outside tiny Rams hardware LEDs (no subway/route discs).";
            }
          } else if (opts.radiusMode === "strict" && px > 0) {
            violated = true;
            reason = `Non-zero border-radius (${tok}) violates strict 0px radius law.`;
          } else if (opts.radiusMode === "bevel" && px > 6) {
            violated = true;
            reason = `border-radius (${tok}) exceeds 6px machined bevel ceiling.`;
          } else if (opts.radiusMode === "instrument" && px > 12 && px < 999) {
            violated = true;
            reason = `border-radius (${tok}) violates instrument mode (<=12px cards or 999px pill CTAs only).`;
          }
        }
        if (violated) {
          addIssue(errors, "radius-law", file, lineNumberAt(raw, baseOffset + m.index), reason, m[0]);
        }
      }

      // 1g. Font sizes (count literal CSS declarations and --t-*/--text-* token definitions; skip var() references)
      for (const m of clean.matchAll(/(?:font-size|--(?:t|text)-[a-z0-9-]+)\s*:\s*([^;{}]+);/gi)) {
        const val = m[1].trim().replace(/\s+/g, " ");
        if (/^var\(|inherit|initial|unset/i.test(val)) continue;
        // Skip non-size --text-* color tokens (hex, rgb, hsl)
        if (/^(#|rgb|hsl|oklch|transparent|currentcolor)/i.test(val)) continue;
        if (!/\d/.test(val)) continue;
        const norm = normalizeFontSize(val);
        if (!fontSizes.has(norm)) fontSizes.set(norm, new Set());
        fontSizes.get(norm).add(`${rel}:${lineNumberAt(raw, baseOffset + m.index)}`);
      }

      // 1h. WCAG 2.1 Contrast audit per CSS variable block
      for (const block of clean.matchAll(/([^{};]+)\{([^{}]+)\}/g)) {
        const selector = block[1].trim();
        const body = block[2];
        const vars = {};
        for (const vm of body.matchAll(/(--[a-z0-9-]+)\s*:\s*(#[0-9a-f]{3,6})\b/gi)) {
          vars[vm[1].toLowerCase()] = vm[2].toLowerCase();
        }
        const bgKeys = Object.keys(vars).filter((k) => /^--bg(?:-canvas|-surface)?$|^--bg$/.test(k));
        const inkKeys = Object.keys(vars).filter((k) => /^--ink-(?:primary|secondary|meta)$|^--ink(?:-muted)?$/.test(k));
        const accentKeys = Object.keys(vars).filter((k) => /^--accent(?:-primary)?$/.test(k));

        for (const bk of bgKeys) {
          for (const ik of inkKeys) {
            const ratio = contrastRatio(vars[bk], vars[ik]);
            if (ratio !== null) {
              const passAA = ratio >= 4.5;
              const passAAA = ratio >= 7.0;
              contrastResults.push({
                file: rel, selector: selector.slice(0, 40),
                pair: `${ik} (${vars[ik]}) on ${bk} (${vars[bk]})`,
                ratio: Number(ratio.toFixed(2)),
                status: passAAA ? "AAA" : passAA ? "AA" : "FAIL"
              });
              if (!passAA) {
                addIssue(errors, "wcag-contrast", file, lineNumberAt(raw, baseOffset + block.index),
                  `Contrast ${ratio.toFixed(2)}:1 fails WCAG AA (4.5:1) for ${ik} (${vars[ik]}) on ${bk} (${vars[bk]}).`,
                  `${ik}: ${vars[ik]} / ${bk}: ${vars[bk]}`);
              }
            }
          }
          for (const ak of accentKeys) {
            const ratio = contrastRatio(vars[bk], vars[ak]);
            if (ratio !== null) {
              const passUI = ratio >= 3.0;
              const passText = ratio >= 4.5;
              contrastResults.push({
                file: rel, selector: selector.slice(0, 40),
                pair: `${ak} (${vars[ak]}) on ${bk} (${vars[bk]})`,
                ratio: Number(ratio.toFixed(2)),
                status: passText ? "AA" : passUI ? "AA-LARGE" : "FAIL"
              });
              if (!passUI) {
                addIssue(warnings, "wcag-contrast", file, lineNumberAt(raw, baseOffset + block.index),
                  `Accent contrast ${ratio.toFixed(2)}:1 is below 3.0:1 UI threshold for ${ak} (${vars[ak]}) on ${bk} (${vars[bk]}).`,
                  `${ak}: ${vars[ak]} / ${bk}: ${vars[bk]}`);
              }
            }
          }
        }
      }
    }

    /* 2. Utility Class & Markup Analysis (Tailwind / HTML / JSX / TSX) */
    const classMatches = [...raw.matchAll(/(?:className|class)\s*=\s*(?:"([^"]+)"|'([^']+)'|\{`([^`]+)`\})/g)];
    for (const cm of classMatches) {
      const clsStr = cm[1] || cm[2] || cm[3] || "";
      const line = lineNumberAt(raw, cm.index);
      const tokens = clsStr.split(/\s+/).filter(Boolean);

      for (const tok of tokens) {
        // Strip responsive/state prefixes (md:, hover:, dark:, etc.)
        const base = tok.replace(/^(?:[a-z0-9-]+:)+/, "");

        // Shadows
        if (/^(?:shadow|shadow-(?:xs|sm|md|lg|xl|2xl|inner)|drop-shadow(?:-[a-z0-9-]+)?)$/.test(base) && base !== "shadow-none") {
          addIssue(errors, "no-drop-shadow", file, line,
            `Tailwind shadow utility "${tok}" violates Zero Drop Shadows invariant.`, tok);
        }

        // Glassmorphism
        if (/^backdrop-blur/.test(base) && base !== "backdrop-blur-none") {
          addIssue(errors, "no-glassmorphism", file, line,
            `Tailwind glassmorphism utility "${tok}" violates Anti-Slop guardrail.`, tok);
        }

        // Gradients
        if (/^bg-(?:gradient|linear|radial|conic)-to-/.test(base)) {
          addIssue(errors, "no-gradients", file, line,
            `Tailwind gradient utility "${tok}" violates flat surface grammar.`, tok);
        }

        // Zebra striping
        if (/^(?:even|odd):bg-/.test(tok)) {
          addIssue(errors, "no-zebra-striping", file, line,
            `Tailwind zebra-striping utility "${tok}" violates hairline table grammar.`, tok);
        }

        // Radii
        if (/^rounded/.test(base) && base !== "rounded-none" && base !== "rounded-[0px]" && base !== "rounded-[0]") {
          const isAllowedBevel = opts.radiusMode === "bevel" && /^(?:rounded-xs|rounded-sm|rounded|rounded-md|rounded-\[[1-6]px\])$/.test(base);
          const isAllowedInstrument = opts.radiusMode === "instrument" && /^(?:rounded-xs|rounded-sm|rounded|rounded-md|rounded-lg|rounded-xl|rounded-full|rounded-\[(?:[1-9]|1[0-2]|999|9999)px\])$/.test(base);
          if (!isAllowedBevel && !isAllowedInstrument) {
            const modeLabel = opts.radiusMode === "strict" ? "0px strict" : opts.radiusMode === "bevel" ? "<=6px bevel" : "<=12px card / pill instrument";
            addIssue(errors, "radius-law", file, line,
              `Tailwind radius utility "${tok}" violates ${modeLabel} radius law.`, tok);
          }
        }

        // Font-size scale tracking
        if (/^text-(?:xs|sm|base|lg|xl|[2-9]xl|\[\d+(?:\.\d+)?(?:px|rem|em)\])$/.test(base)) {
          const norm = normalizeFontSize(base);
          if (!fontSizes.has(norm)) fontSizes.set(norm, new Set());
          fontSizes.get(norm).add(`${rel}:${line}`);
        }

        // Neon/AI slop Tailwind colors
        if (/^(?:bg|text|border|from|via|to)-(?:purple|fuchsia|violet|cyan|pink|indigo)-\d{2,3}/.test(base)) {
          addIssue(warnings, "no-slop-palette", file, line,
            `Generic SaaS/AI palette class "${tok}" — verify against neutral + surgical accent budget.`, tok);
        }

        // Transit cosplay pastiche
        if (/^(?:mta-disc|subway-disc|subway-badge|route-bullet)$/.test(base)) {
          addIssue(errors, "no-transit-pastiche", file, line,
            `Class "${tok}" signals literal NYC subway pastiche — replace with 1px rectangular micro-tags.`, tok);
        }
      }
    }
  }

  /* 3. Aggregate Checks */
  const distinctSizes = [...fontSizes.keys()].sort();
  if (distinctSizes.length > opts.maxSizes) {
    errors.push({
      rule: "vignelli-type-scale",
      file: "(project-wide)",
      line: 0,
      message: `Found ${distinctSizes.length} distinct font sizes (max ${opts.maxSizes} under Vignelli Scale Law): ${distinctSizes.join(", ")}`,
      snippet: distinctSizes.slice(0, 8).join(" · ")
    });
  }

  if (hasTableMarkup && !hasTabularNums) {
    warnings.push({
      rule: "tabular-nums",
      file: "(project-wide)",
      line: 0,
      message: "Table markup detected without `tabular-nums` (add `font-variant-numeric: tabular-nums` or Tailwind `tabular-nums`).",
      snippet: "<table> without tabular-nums"
    });
  }

  return {
    ok: errors.length === 0,
    summary: {
      target: path.resolve(opts.target),
      filesScanned: files.length,
      radiusMode: opts.radiusMode,
      maxSizes: opts.maxSizes,
      distinctFontSizeCount: distinctSizes.length,
      distinctFontSizes: distinctSizes,
      errors: errors.length,
      warnings: warnings.length,
      contrastPairsChecked: contrastResults.length
    },
    contrastResults,
    errors,
    warnings
  };
}

function formatTextReport(res) {
  const s = res.summary;
  const lines = [];
  lines.push("================================================================");
  lines.push(`MINIMALIST DESIGN AUDIT — ${res.ok ? "PASS" : "FAIL"}`);
  lines.push("================================================================");
  lines.push(`Target:       ${s.target}`);
  lines.push(`Files:        ${s.filesScanned} scanned | Radius Mode: ${s.radiusMode}`);
  lines.push(`Type Scale:   ${s.distinctFontSizeCount} distinct size(s) (limit: ${s.maxSizes})`);
  if (s.distinctFontSizes.length) {
    lines.push(`              ${s.distinctFontSizes.join(", ")}`);
  }
  lines.push(`Result:       ${s.errors} hard invariant error(s), ${s.warnings} warning(s)`);

  if (res.contrastResults.length) {
    lines.push("");
    lines.push("WCAG 2.1 Contrast Audit:");
    for (const c of res.contrastResults) {
      lines.push(`  [${c.status.padEnd(8)}] ${String(c.ratio).padStart(5)}:1  ${c.pair} (${c.file})`);
    }
  }

  if (res.errors.length) {
    lines.push("");
    lines.push(`Hard Invariant Violations (${res.errors.length}):`);
    for (const e of res.errors.slice(0, 40)) {
      const loc = e.line ? `${e.file}:${e.line}` : e.file;
      lines.push(`  [ERROR][${e.rule}] ${loc}`);
      lines.push(`         ${e.message}`);
    }
    if (res.errors.length > 40) {
      lines.push(`  ... and ${res.errors.length - 40} more error(s). Run with --json for full list.`);
    }
  }

  if (res.warnings.length) {
    lines.push("");
    lines.push(`Warnings (${res.warnings.length}):`);
    for (const w of res.warnings.slice(0, 20)) {
      const loc = w.line ? `${w.file}:${w.line}` : w.file;
      lines.push(`  [WARN ][${w.rule}] ${loc} — ${w.message}`);
    }
    if (res.warnings.length > 20) {
      lines.push(`  ... and ${res.warnings.length - 20} more warning(s).`);
    }
  }

  return lines.join("\n");
}

try {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.target) {
    printUsage();
    process.exit(2);
  }
  const report = analyze(opts);
  if (opts.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(formatTextReport(report));
  }
  process.exit(report.ok ? 0 : 1);
} catch (err) {
  console.error(`design-lint error: ${err.message}`);
  process.exit(2);
}
