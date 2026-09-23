# A Bunch of Dados

File-driven editorial data publication built with Next.js, React and TypeScript.

## Current Stack

- Next.js App Router for the public website.
- Observable Plot for standard charts, with D3 for lower-level visualisation utilities and custom work.
- Local TypeScript content files for articles, categories, collections and chart data.
- Static assets in `apps/web/public`.
- Shared TypeScript/Zod packages for future validation and visualisation contracts.

The current public implementation does not require a database, CMS, object storage or external search service.

## First Run

```bash
npm install
npm run dev
```

Then open:

- Public site: `http://localhost:3000`

## Content Model

Current published content lives in:

- `apps/web/src/app/(public)/content.ts`
- `apps/web/src/app/(public)/publicacoes/*`
- `apps/web/public/*`

Articles are committed as code. Interactive state that belongs to a visualisation should be handled client-side; URL query params may be mirrored with the browser History API when a shareable state is useful.

## Visualisations

Shared chart code lives in `apps/web/src/lib/charts`. Chart creators return Observable Plot's native DOM output and do not depend on React; `PlotChart` is the thin responsive React adapter.

```ts
const chart = createReadershipTrendChart(data, { width: element.clientWidth, compact: false })
element.append(chart)
```

The integrated example is available at `/visualizacoes/exemplo`.

## Deferred CMS Work

The repository still contains an earlier Payload CMS scaffold. It is not used by the current public pages and should not be treated as an operational requirement. Reintroduce a CMS only when the project needs non-developer publishing, drafts, scheduled publishing, uploaded media workflows or database-backed search.
