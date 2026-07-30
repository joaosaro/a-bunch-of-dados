# A Bunch of Dados

## Technical Architecture

**Status:** current implementation  
**Version:** 0.2  
**Updated:** 30 July 2026

---

## 1. Summary

A Bunch of Dados is currently a file-driven Next.js publication. The public site is built from React Server Components, local TypeScript content modules, local assets and client-side SVG visualisations.

The implementation does not currently require a database, CMS, object storage service, external search service or private admin surface.

## 2. Current Stack

| Area                 | Current choice                         |
| -------------------- | -------------------------------------- |
| Public app           | Next.js App Router + TypeScript        |
| UI runtime           | React                                  |
| Content source       | Local TypeScript and React files       |
| Visualisations       | React + SVG                            |
| Assets               | Static files in `apps/web/public`      |
| Validation/contracts | Shared TypeScript/Zod packages         |
| Hosting target       | Static/server-rendered Next deployment |
| Database             | Not required                           |
| CMS                  | Not required                           |
| Object storage       | Not required                           |

## 3. Runtime Shape

```mermaid
flowchart TD
    A["Repository content<br/>TS, TSX, assets"] --> B["Next.js build"]
    B --> C["Public routes"]
    C --> D["Article pages"]
    C --> E["Index, search, categories, collections"]
    D --> F["Client-side visualisation controls"]
```

## 4. Content

Current content lives in:

- `apps/web/src/app/(public)/content.ts`
- `apps/web/src/app/(public)/publicacoes/*`
- `apps/web/public/*`

The current model is intentionally direct:

- Articles are committed as React pages.
- Article metadata is exported from `content.ts`.
- Category and collection pages derive from the local content objects.
- Search filters the local post list in-process.
- Chart datasets are local TypeScript arrays.

This is appropriate while the project has a small number of articles and one technical/editorial owner comfortable editing code.

## 5. Visualisations

Visualisations are React components rendered inside article pages.

Rules:

- Interaction state belongs client-side unless it changes the page identity.
- Query params may be mirrored for shareable chart states.
- Updating a visualisation mode must not trigger route navigation or scroll reset.
- Every visualisation should have a nearby table or textual explanation for accessibility and non-interactive reading.

The World Cup goals chart follows this model: buttons update React state, and the selected mode is mirrored into `?modo=` with `window.history.pushState`.

## 6. Packages

Current workspace boundaries:

- `apps/web`: public Next.js site.
- `packages/content-contracts`: shared Zod schemas and publication checks.
- `packages/visualisations`: renderer registry/types for future reusable charts.
- `packages/social-renderer`: social rendering package, currently a supporting package rather than a public runtime dependency.
- `packages/ui`: reserved for future shared UI primitives.
- `data-pipelines/shared`: shared helpers for future data pipelines.

Some packages are scaffolding for expected growth. They should stay small until repeated use proves they are needed.

## 7. Deferred CMS And Database

The repository still contains an earlier Payload CMS scaffold. It is not part of the current public implementation.

Do not treat these as current requirements:

- Postgres
- Supabase
- S3-compatible storage
- Payload Admin
- Payload API
- CMS authentication
- scheduled publishing

Reconsider a CMS only when at least one of these becomes a real workflow need:

- non-developer publishing
- drafts and editorial review outside Git
- scheduled publishing
- uploaded media management
- database-backed search
- many articles or multiple editors
- structured content reuse across web and social exports

Until then, the simpler file-driven implementation is the baseline.

## 8. Operational Requirements

Current local development:

```bash
npm install
npm run dev
```

Current verification:

```bash
npm run build
```

No environment variables are required for the current public site.
