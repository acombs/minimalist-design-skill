# Phase 2 Mockup Harness Specification

Follow this blueprint when generating the **3-direction interactive HTML preview artifact** in Phase 2.

---

## 1. Delivery & Sandbox Rules (Antigravity Preview Safe)

- Save as a **standalone UserFacing HTML artifact** inside `<Artifact Directory Path>/<project-slug>-mockups.html` using `write_file` with `ArtifactMetadata: { UserFacing: true, RequestFeedback: false, Summary: "..." }`.
- **Zero external CDN links** (no Google Fonts, no external JS/CSS CDNs — CSP blocks them in the preview iframe). Use crisp native system font stacks so typography renders faithfully offline and in the Antigravity preview pane:
  - Neo-Grotesk / Swiss: `"Helvetica Neue", -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif`
  - Geometric / Basel: `"Futura", "Avenir Next", "Helvetica Neue", sans-serif`
  - Darkroom Serif (`23` only): `"Baskerville", "Hoefler Text", "Palatino", Georgia, serif`
  - Monospace: `"SF Mono", "Menlo", ui-monospace, SFMono-Regular, Monaco, monospace`
- Keep workbench shell colors adapted to Antigravity's injected CSS tokens (`var(--background)`, `var(--card)`, `var(--border)`, `var(--foreground)`, `var(--muted-foreground)`), while isolating each live mockup inside `.mockup-canvas[data-dir="a|b|c"]` with `container: mockup / inline-size; isolation: isolate;` so each direction's authentic palette and typography never bleed.
- Use CSS `@layer reset, shell, mockups, xray, utilities;` with element-scoped resets (no `*` wildcard resets) and `@container mockup (inline-size < 680px)` rules so both single-stage and side-by-side 2× Compare render cleanly at any side-pane width.

---

## 2. Required Interactive Controls in the Preview Shell

Keep the chrome razor-clean (single sticky top bar) with:
1. **View Tabs:**
   - `Direction A` · `Direction B` · `Direction C` (single full-width mockup view)
   - `Compare (2×)` (side-by-side picker for any two directions + compact 3-row Grammar Diff bar)
2. **⊞ X-Ray Toggle (`Key: X`):** Overlays a subtle 12-column grid + dashed red outlines + `attr(data-anatomy)` labels onto the active mockup(s) so the user can inspect the underlying skeleton.
3. **Compact Grammar Strip (outside the mockup bezel):** Displays for the active direction:
   - Archetype lineage & Graphic Energy Dial level (`0`, `1`, or `2`)
   - Clickable palette swatches (hex + semantic role)
   - Plain-English summary of **Grid**, **Typography**, **Lines/Radius**, and **Signature Move**
   - Component-level quick list (`Masthead`, `Hero/Header`, `Cards/List`, `Table/Specs`, `Buttons/CTAs`) so the user can easily say *"Take A's masthead + B's palette + C's table."*

---

## 3. Mockup Authenticity Rules (Non-Negotiable)

- **ZERO meta-labels inside the mockup itself:** Never print `"Direction A"`, `"Option B"`, `"Vignelli Unigrid"`, `"Wildcard"`, `"Mockup"`, or archetype names anywhere inside the simulated page canvas. Put all style explanations strictly in the external workbench chrome/Grammar Strip.
- **Real domain content only:** Use the user's real product name, headline, nav items, metrics, objects, and copy (or domain-authentic draft copy when they provided only a topic—never Lorem Ipsum).
- **Match the actual product type:**
  - *Web App / Dashboard:* Render real app navigation, workspace header, filter/action bar, KPI/status strip, structured data table or list, and a realistic side detail panel or form—NOT a generic marketing landing page.
  - *Marketing / Landing Page:* Render Masthead, Hero + bespoke inline geometric SVG visual tailored to the domain, 3-item Showcase/Capabilities, Spec/Proof Table, Manifesto/Thesis, and CTA/Footer.
  - *Portfolio / Editorial:* Render Masthead, Thesis Hero, Selected Works/Essays Index, Provenance/Capabilities Table, and Contact Colophon.
  - *Documentation / Technical Tool:* Render Header/Sidebar, Doc Title + Version Badge, Structured Guide + Callout, Parameter/API Spec Table, and Interactive Action/Code Block.
- **Interactive touches inside the mockups:** Buttons, tabs, filter pills, or clickable table rows inside the mockups should have real CSS hover/focus states (strictly obeying zero-shadow rules!) and either toggle lightweight local state (e.g., active filter/tab) or show a subtle non-intrusive status toast.
- **Verification before presenting:** Always run a quick `node -e` syntax/brace validation on the generated HTML file's `<style>` and `<script>` blocks so there are zero runtime errors on open.

---

## 4. Security & Privacy Hygiene

- **Zero external network calls:** Do not load external scripts, stylesheets, webfonts, analytics, or tracking pixels in generated mockups.
- **Safe HTML interpolation:** Always escape user-supplied strings (`&`, `<`, `>`, `"`, `'`) before inserting them into HTML or SVG templates. Never use `eval()`, `new Function()`, or untrusted `innerHTML` execution.
- **Strict file scope:** Only write preview artifacts to the conversation artifact directory and `DESIGN.md` (plus optional `AGENTS.md` pointer, with user confirmation) inside the active workspace root.

