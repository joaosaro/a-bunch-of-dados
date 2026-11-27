# A Bunch of Dados brand

**Mark: "Fora da caixa".** A die's five face with one pip escaped one step along the diagonal; the block keeps a bite where it broke out. The outlier is the story.

## Decisions (2026-11-24)

| Area | Decision |
|---|---|
| Mark | Concept 15 (die 5 + outlier), bite corner, refined on a construction grid (see `logo.html`) |
| Colour | Deep blue `#1F3C6E` (the die) · coral `#E0654C` (the escaped pip: outliers and highlights only, never text) · white and light grey `#F4F5F7` |
| Type | Inter Tight (wordmark, display, headings) · Inter (reading) · JetBrains Mono (code) |
| Space, shape | 4 px base · radius sm 4 / md 8 / lg 12 / full · strokes 1 / 1.5 / 2 / 3 (focus) |
| Rejected along the way | Black-and-white presentation, the heavy press look (Prelo), Cacho, saturated two-ink palettes ("90s games") |

## Folder

- `00-brief.md`, `01-nouns.md`, `02-concepts.md`: the brief, the brand nouns and the 55 concept ideas behind the mark.
- `logo/`: the final family (SVG, PNG, favicon, app icon). `logo.html` is the logo reference page (construction, family, sizes, rules).
- `tokens/`: `tokens.json` (W3C design tokens, the source of truth) and `contrast.json` (the last contrast check).
- `scripts/`: everything that generates the files above and the app copies.

The exploration rounds (directions, the 15 B/W marks, colour trials) are not kept in the repo; the decision table above records what was chosen and rejected.

## Regenerate

```bash
# tokens.json + contrast.json, and the app files apps/web/src/styles/brand-tokens.css + apps/web/src/lib/brand/tokens.ts (fails on any contrast miss)
python3 brand/scripts/build_tokens.py

# logo files → brand/logo/* and apps/web/src/lib/brand/logo-geometry.ts
# needs fontTools + uharfbuzz and the Inter Tight variable font (Google Fonts, OFL)
PYTHONPATH=<site-packages with fonttools, uharfbuzz> FONT=<path>/InterTight[wght].ttf python3 brand/scripts/build_logo.py
SHARP_PATH=<path>/node_modules/sharp node brand/scripts/render_logo.mjs   # PNG, favicon.ico
python3 brand/scripts/build_logo_page.py                                     # brand/logo.html
```

## In the app

- Storybook: `npm run storybook` from the repo root (Foundations and Components). `npm run build-storybook` for a static build.
- Components: `apps/web/src/components/brand/` (`Logo`, `Button`, `Tag`, `Text`/`Heading`), semantic tokens only.
- The live site uses the new brand. `apps/web/src/app/tokens.css` maps the site's older variable names onto the brand tokens.
- `public/brand/` holds the app copies of the favicons, written by `brand/scripts/render_logo.mjs`.
- Share cards (`apps/web/src/components/social/`) draw the lockup from `logo-geometry.ts` and use the fonts in `apps/web/assets/fonts/`.
