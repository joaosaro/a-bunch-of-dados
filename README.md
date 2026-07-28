# A Bunch of Data

Setup-only scaffold for the editorial data publication architecture.

## Stack

- Next.js App Router and TypeScript for the public app and Payload Admin/API.
- Payload CMS for auth, drafts, versions, scheduling and editorial collections.
- Supabase Postgres through Payload's PostgreSQL adapter.
- Supabase Storage through the S3-compatible endpoint.
- Shared Zod contracts for visualisations, datasets and publication gates.
- Package boundaries for visualisation registry, social rendering and future UI primitives.

## First Run

```bash
npm install
cp .env.example .env
npm run dev
```

Then open:

- Public placeholder: `http://localhost:3000`
- Payload Admin: `http://localhost:3000/admin`

## Notes

- This repo intentionally contains no custom public UI yet.
- The homepage is only a setup placeholder.
- Analytics and third-party monitoring are intentionally absent for MVP setup.
- Public routes must always filter for published content explicitly.
- Admin authentication is Payload's built-in auth through the `users` collection.
