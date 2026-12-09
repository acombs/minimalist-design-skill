# Personal Taste Profile Template (User-Local, Gitignored)

Store the user's calibrated modernist preferences in `.taste-profile.local.md` inside the installed skill directory (explicitly gitignored via `.gitignore` so personal calibration stays local and never enters public skill repositories).

Read `.taste-profile.local.md` silently at the start of Phase 1 if it exists. Whenever the user locks a Phase 3 direction or expresses a strong recurring preference (e.g., *"always brighter white"*, *"never circular subway badges"*), offer to append/update `.taste-profile.local.md`.

---

## Template Structure

```markdown
# Minimalist Design Studio — Personal Taste Profile

> User-local aesthetic calibration. Loaded automatically before Phase 1 intake.
> Override freely per project whenever exploring new territory.

## Calibrated Polarity & Ground Preferences
- **Light Mode Ground:** e.g., `#FFFFFF` (bright crisp Swiss white preferred over warm cream `#FAF9F6`)
- **Secondary Surface Band:** e.g., `#F5F5F4` (quiet neutral step with crisp `#E0E0DE` hairlines)
- **Dark Mode Ground:** e.g., `#0A0A0A` sumi ink with `#F0F0EC` warm chalk (zero glow, light 300 display)

## Structural & Component Instincts
- **Favorite Primary Grammar:** e.g., `01` Vignelli Unigrid + `02` Restrained Vignelli Wayfinding (Dial 1)
- **Favorite Dark Grammar:** e.g., `13` Zen Ink Monochrome + `04` Müller-Brockmann Col-5 spine
- **Masthead Preference:** e.g., Slim `#111111` top bar crowned by a `3px` vermilion hairline (`#C81E1E`)
- **Tables:** e.g., Open `2px` bottom-ruled light headers (never solid black header slabs)
- **Tags & Indicators:** e.g., `1px` sharp `0px`-radius rectangular micro-tags; numbered `01–05` tabs

## Personal Hard Bans (Allergies)
- e.g., Zero circular subway/route discs or literal NYC MTA pastiche
- e.g., Zero blurred drop shadows, zero bubbly rounded cards, zero neon SaaS dark mode
- e.g., Accent ink strictly `< 2%` of viewport area on utility apps

## Past Locked Projects (Reference Lineage)
- `<project-name>` — `<archetype/remix>` (`<date>`)
```
