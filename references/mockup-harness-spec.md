# Phase 2 Mockup Harness Specification (v2.0)

Follow this blueprint when generating the **3-direction interactive HTML preview artifact** in Phase 2.

---

## 1. Delivery & Sandbox Rules (Antigravity Preview Safe)

- Save as a **standalone UserFacing HTML artifact** inside `<Artifact Directory Path>/<project-slug>-mockups.html` using `write_file` with `ArtifactMetadata: { UserFacing: true, RequestFeedback: false, Summary: "..." }`.
- **Zero external CDN links** (no Google Fonts, no external JS/CSS CDNs — CSP blocks them in the preview iframe). Use crisp native system font stacks so typography renders faithfully offline and in the Antigravity preview pane:
  - Neo-Grotesk / Swiss: `"Helvetica Neue", -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif`
  - Geometric / Basel: `"Futura", "Avenir Next", "Helvetica Neue", sans-serif`
  - Darkroom Serif (`23` only): `"Baskerville", "Hoefler Text", "Palatino", Georgia, serif`
  - Monospace: `"SF Mono", "Menlo", ui-monospace, SFMono-Regular, Monaco, monospace`
- Keep workbench shell colors adapted to Antigravity's injected CSS tokens (`var(--background)`, `var(--card)`, `var(--border)`, `var(--foreground)`, `var(--muted-foreground)`), while isolating each live mockup inside `.mockup-canvas[data-dir="a|b|c|before"]` with `container: mockup / inline-size; isolation: isolate;` so each direction's authentic palette and typography never bleed.
- Use CSS `@layer reset, shell, dir-a, dir-b, dir-c, dir-before, tuner, xray, utilities;` with element-scoped resets (no `*` wildcard resets) and `@container mockup (inline-size < 680px)` rules so single-stage, Phone `390px`, and side-by-side 2× Compare render cleanly at any side-pane width.
- **Strict 5-Token Type Scale inside every mockup:** Declare `--t-micro`, `--t-meta`, `--t-body`, `--t-sub`, `--t-display` per direction and reference only those 5 tokens (zero ad-hoc intermediate sizes).

---

## 2. Required Interactive Controls in the Preview Shell

Keep the workbench chrome razor-clean (sticky top bar + collapsible Tuner drawer) with:

1. **View Tabs:**
   - `Direction A` · `Direction B` · `Direction C` (single full-width mockup view)
   - `Before (Current)` *(included automatically in **Existing-App Redesign Mode** to show a faithful snapshot of the current UI's visual debt)*
   - `Compare (2×)` (side-by-side picker for any two directions—including `Before` vs. `A`/`B`/`C`—with synced inner tab selector)
2. **Viewport Switcher:** `Desktop` vs. `Phone 390px` toggle to verify Mobile Swiss Collapse immediately.
3. **Interactive Learning X-Ray (`Key: X`):** Overlays a subtle 12-column grid + dashed red outlines + `attr(data-anatomy)` labels onto the active mockup(s). Clicking or hovering an anatomy region in X-Ray mode surfaces a 1-sentence **Design Critique Tooltip** (`data-lesson="..."`) explaining *why* that proportion, rule weight, or absence of borders works—and what naive edit would break it.
4. **Live Taste Tuner Bar (Phase 2.5 Inline Dialing):** Compact collapsible toolbar letting the user adjust the active direction in real time without chat round-trips:
   - **Ground:** `Auto` · `Pure #FFFFFF` · `Stock #FAF9F6` · `Stone #E4E3DE` · `Sumi #0A0A0A`
   - **Density:** `Airy` · `Standard` · `Compact`
   - **Rule Hierarchy:** `Whisper 1px` · `Editorial 2px` · `Architectural 4px`
   - **Accent Budget:** `Monochrome 0%` · `Hairline <2%` · `Signal <4%`
   - **Type Contrast:** `Calm` · `Vignelli Sharp`
   - **Export Tuned Spec:** Opens a sandbox-safe `<textarea readonly>` with one-click copy (`document.execCommand("copy")` fallback since sandboxed iframes block `navigator.clipboard`) + `.json` Blob download so the user can paste their exact dialed tokens straight into chat for Phase 4.
5. **External Grammar Strip & Rams Scalpel Ledger (outside the mockup bezel):** Displays for the active direction:
   - Archetype lineage & Graphic Energy Dial level (`0`, `1`, or `2`)
   - Palette swatches (hex + semantic role + WCAG ratio)
   - Plain-English **Grid**, **5-Step Type Scale**, **Radius**, and **Signature Move**
   - **Rams Scalpel (What Was Removed):** 2–3 concise bullets stating what visual noise/chrome was subtracted from the screen and what structural move replaced it.

---

## 3. Mockup Authenticity Rules (Non-Negotiable)

- **ZERO meta-labels inside the mockup itself:** Never print `"Direction A"`, `"Option B"`, `"Vignelli Unigrid"`, `"Wildcard"`, `"Mockup"`, or archetype names anywhere inside the simulated page canvas. Put all style explanations strictly in the external workbench chrome/Grammar Strip.
- **Real domain content only:** Use the user's real product name, headline, nav items, metrics, objects, and copy (or real data read from the user's repo in Redesign Mode — never Lorem Ipsum).
- **Match the actual product type:**
  - *Web App / Dashboard:* Render real app navigation, workspace header, filter/action bar, KPI/status strip, structured data table or list, working tab switches, and a zero-shadow detail/chart popover—NOT a generic marketing landing page.
  - *Marketing / Landing Page:* Render Masthead, Hero + bespoke inline geometric SVG visual tailored to the domain, 3-item Showcase/Capabilities, Spec/Proof Table, Manifesto/Thesis, and CTA/Footer.
  - *Portfolio / Editorial:* Render Masthead, Thesis Hero, Selected Works/Essays Index, Provenance/Capabilities Table, and Contact Colophon.
  - *Documentation / Technical Tool:* Render Header/Sidebar, Doc Title + Revision Badge, Structured Guide + Callout, Cellular Parameter/API Spec Table, and Zero-Glow Code Block.
- **Verification before presenting:** Always run a `node -e` check on the generated HTML file verifying:
  1. Balanced `<style>` braces and valid `<script>` syntax
  2. Zero external URLs (`https?://`)
  3. Zero `undefined`/`NaN` and zero meta-label leaks across every direction × tab render
  4. Zero unauthorized circles or blurred shadows inside strict `0px` directions.

---

## 4. Security & Privacy Hygiene

- **Zero external network calls:** Do not load external scripts, stylesheets, webfonts, analytics, or tracking pixels in generated mockups.
- **Safe HTML interpolation:** Always escape user-supplied strings (`&`, `<`, `>`, `"`, `'`) before inserting them into HTML or SVG templates. Never use `eval()`, `new Function()`, or untrusted `innerHTML` execution.
- **Strict file scope:** Only write preview artifacts to the conversation artifact directory and compiled design-system outputs inside the active workspace root (with explicit user confirmation before touching `AGENTS.md` / `GEMINI.md` or application source files).
