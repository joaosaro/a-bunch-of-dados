# A Bunch of Dados

File-driven editorial data publication built with Next.js, React and TypeScript.

## Current Stack

- Next.js App Router for the public website (`apps/web`, the only app in the npm workspace).
- Observable Plot for standard charts, with D3 for transforms, scales and custom work.
- Local TypeScript modules for articles, categories, collections and chart data.
- Python scripts in `scripts/` that fetch official data and write the CSV downloads and the generated TypeScript data modules.
- Static assets in `apps/web/public`.

There is no database, CMS, object storage or external search service. The architecture is described in `docs/technical-specs/a-bunch-of-dados-technical-architecture.md`.

## First Run

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

Checks:

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Content Model

- `apps/web/src/app/(public)/content.ts`: the list of published posts, categories and collections.
- `apps/web/src/app/(public)/publicacoes/<slug>/`: one folder per article, with its page, optional `dados` and `metodo` tabs, `article-data.ts` (metadata and the figures the text cites) and generated `*-data.ts` modules.
- `apps/web/public/data/<slug>/`: the CSV files readers can download.
- `editorial/<slug>/`: briefs, dossiers, drafts and reviews. Never published. New articles follow `.claude/skills/artigo-e2e/SKILL.md`.

Articles are committed as code. Interactive state that belongs to a visualisation is handled client-side; URL query params may be mirrored with the browser History API when a shareable state is useful.

## Data

`scripts/build-<slug>.py` regenerates an article's CSV downloads and its `*-data.ts` modules from official sources. Generated files carry a "Do not edit by hand" header; change the script and rerun it instead. Raw inputs that aren't published live in `data/`.

## Visualisations

Chart creators live in `apps/web/src/lib/charts`. They return Observable Plot options for a given width and don't depend on React. `PlotChart` is the thin responsive React adapter; from plain TypeScript:

```ts
import { createPlotChart } from '@/lib/charts/theme'
import { createWageTrendsPlotOptions } from '@/lib/charts/create-wage-trends-chart'

element.append(createPlotChart(createWageTrendsPlotOptions(data, 'nominal', 'monthly', { width: element.clientWidth })))
```

Shared formatting is in `apps/web/src/lib/format.ts`; shared article widgets (tables, sources, toggles, quizzes) are in `apps/web/src/components/article`.

## Deferred CMS Work

Reintroduce a CMS only when the project needs non-developer publishing, drafts outside Git, scheduled publishing, uploaded media workflows or database-backed search.
