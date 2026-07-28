# ADR 0001: Architecture Baseline

## Status

Accepted for initial setup.

## Decision

Use an npm workspace with:

- `apps/web` for Next.js App Router, Payload Admin and Payload API.
- `packages/content-contracts` for shared Zod schemas and publication gates.
- `packages/visualisations` for a versioned renderer registry.
- `packages/social-renderer` for social preset configuration and manifests.
- `data-pipelines/shared` for reproducible data helper utilities.

The setup intentionally excludes analytics, custom admin UI, custom public UI and external search services.

## Consequences

- Payload is the only authentication system for the admin.
- Public reads must explicitly filter for published content.
- Supabase provides managed Postgres and S3-compatible object storage.
- Social exports and visualisations can evolve through shared contracts before the public UI is built.
