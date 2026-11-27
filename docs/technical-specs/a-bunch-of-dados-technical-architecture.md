# A Bunch of Dados

## Technical Architecture

**Status:** current implementation  
**Version:** 0.3  
**Updated:** 23 November 2026

---

## 1. Summary

A Bunch of Dados is a file-driven Next.js publication. The public site is built from React Server Components, local TypeScript content and data modules, static assets and client-side chart adapters.

It does not need a database, CMS, object storage service, external search service or private admin surface.

## 2. Current Stack

| Area                 | Current choice                                              |
| -------------------- | ----------------------------------------------------------- |
| Public app           | Next.js App Router + TypeScript (`apps/web`)                |
| UI runtime           | React                                                       |
| Content source       | Local TypeScript modules and React pages                    |
| Visualisations       | Observable Plot (standard charts), D3 (transforms, custom)  |
| Assets               | Static files in `apps/web/public`                           |
| Data pipelines       | Python scripts in `scripts/` that write CSV and TS modules  |
| Hosting target       | Vercel (static and server-rendered Next deployment)         |
| Database             | Not required                                                |
| CMS                  | Not required                                                |
| Object storage       | Not required                                                |

The repository is an npm workspace with one app, `apps/web`. There are no shared packages.

## 3. Runtime Shape

```mermaid
flowchart TD
    S["scripts/*.py<br/>official sources"] --> D["Generated data<br/>*-data.ts, public/data/*.csv"]
    D --> L["lib/: domain logic,<br/>formatters, chart creators"]
    L --> P["Article pages<br/>(Server Components)"]
    P --> A["Thin client adapters<br/>PlotChart, TablesTabs, ModeToggle"]
    P --> B["Next.js build"]
    B --> C["Public routes"]
```

## 4. Source Layout

All paths are under `apps/web/src`.

| Path | Holds |
| --- | --- |
| `app/(public)/content.ts` | The list of published posts, categories and collections |
| `app/(public)/publicacoes/<slug>/` | One article: `page.tsx`, optional `dados/` and `metodo/` tabs, `article-data.ts` (post metadata and the numbers the text cites), generated `*-data.ts`, chart adapters, OG image |
| `app/(public)/page.module.css` | Site and shared article styles. Articles with many specific styles have their own module (`LeiRendas.module.css`, `CasaSalarios.module.css`) |
| `components/article/` | Article shell and shared article widgets: `TablesTabs`, `SourceList`, `DownloadList`, `ArticlePhoto`, `ModeToggle`, `GuessQuiz`, `HeroCounter`, `TabNote` |
| `components/charts/` | `ChartContainer` and the `PlotChart` React adapter |
| `components/social/` | Share image rendering |
| `lib/format.ts` | Number, currency, percent, date and list formatting in PT-PT |
| `lib/charts/` | `create*PlotOptions` chart creators, `theme.ts` (colours, margins, `createPlotChart`), `labels.ts`, `svg-line.ts` |
| `lib/article/` | `Post` type, reading time, sections, tabs, `requireValue` |
| `lib/cabaz/`, `lib/housing/`, `lib/rentlaw/` | Domain calculations per topic |
| `lib/social/` | Share metadata and share-chart layout |

Runtime code in `lib/` never imports React or `app/`, so it can run from plain TypeScript and is covered by `npm test`. (Two tests read article data modules from `app/` to check published figures.)

## 5. Content

- Articles are committed as React pages; each article's metadata is a `Post` (`lib/article/post.ts`) exported from its `article-data.ts`.
- Category and collection pages derive from `content.ts`.
- Search filters the local post list in-process.
- Numbers shown on a page come from the article's data modules and `lib/` functions, never from literals typed in JSX.
- Editorial working files (brief, dossier, draft, reviews, status) live in `editorial/<slug>/` and are never published. See `editorial/README.md`.

## 6. Visualisations

- Chart creators in `lib/charts/create-*.ts` return Observable Plot options for a given width: `createXPlotOptions(data, …, { width })`. They don't depend on React; from vanilla TypeScript, call `createPlotChart(createXPlotOptions(...))` and append the result.
- `PlotChart` is the thin React adapter: it measures its container, redraws on resize and cleans up the generated DOM. `ChartContainer` adds the title, controls and caption.
- Interaction state belongs client-side unless it changes the page identity. Query params may mirror shareable chart states (`?modo=` with `window.history.pushState`); changing a mode must not navigate or reset scroll.
- Every chart has a nearby table or text alternative. The `dados` tab renders the article's tables with `TablesTabs`; the tables are built on the server, so the raw datasets are not sent to the browser.
- Two older football charts (`golos-mundiais`, `melhores-marcadores-mundiais`) are hand-drawn SVG; their shared helpers are in `lib/charts/svg-line.ts`.

## 7. Data Pipelines

| Script | Writes |
| --- | --- |
| `scripts/build-cabaz.py` | `public/data/cabaz-inflacao/*` and the cabaz `*-data.ts` modules |
| `scripts/build-casa-salarios.py` | `public/data/casa-em-anos-de-salario/*` and `affordability-data.ts` |
| `scripts/build-lei-das-rendas.py` | `public/data/lei-das-rendas/*` and `rent-law-data.ts` |
| `scripts/fetch-legislacao-arrendamento.py` | `data/lei-das-rendas/artigos.json` |
| `scripts/fetch-percentis.py` | `data/portugal-percentis.csv` and its public copy |
| `scripts/pdf-columns.swift` | `data/lei-das-rendas/lei-31-2012-dr.txt` (run by hand) |

Generated `*-data.ts` files start with a "Generated by … Do not edit by hand" header.

## 8. Deferred CMS And Database

Reconsider a CMS only when at least one of these becomes a real workflow need:

- non-developer publishing
- drafts and editorial review outside Git
- scheduled publishing
- uploaded media management
- database-backed search
- many articles or multiple editors
- structured content reuse across web and social exports

Until then, the file-driven implementation is the baseline.

## 9. Operational Requirements

```bash
npm install
npm run dev        # http://localhost:3000
npm test
npm run lint
npm run typecheck
npm run build
```

The only environment variable to set is the optional `NEXT_PUBLIC_SITE_URL` (see `.env.example`). Without it, a Vercel build uses the production domain from the `VERCEL_PROJECT_PRODUCTION_URL` system variable.
