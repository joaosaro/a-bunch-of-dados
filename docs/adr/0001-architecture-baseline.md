# ADR 0001: Architecture Baseline

## Status

Partially superseded (23 November 2026). The file-driven content model below still holds. The workspace packages it lists (`packages/content-contracts`, `packages/visualisations`, `packages/social-renderer`, `data-pipelines/shared`) and the Payload CMS scaffold were removed in commit `9a83dde`; the repository now has one app, `apps/web`. See `docs/technical-specs/a-bunch-of-dados-technical-architecture.md` for the current structure.

## Decision

Use an npm workspace with:

- `apps/web` for the Next.js App Router public site.
- `packages/content-contracts` for shared Zod schemas and publication gates.
- `packages/visualisations` for a versioned renderer registry.
- `packages/social-renderer` for social preset configuration and manifests.
- `data-pipelines/shared` for reproducible data helper utilities.

Content is currently file-driven. Published articles, metadata, collection/category lists and chart data live in TypeScript/React files in the repository. Static images and social assets live under `apps/web/public`.

## Consequences

- The current public site does not need a database.
- The current public site does not need a CMS, admin authentication or object storage.
- Publishing happens through code changes.
- Visualisation interactivity is client-side. Shareable visual states may update query params via the browser History API without triggering route navigation.
- A CMS can be reconsidered later if editorial workflow needs justify the operational cost.
