# Environment Setup

## Required Secrets

- `PAYLOAD_SECRET`
- `DATABASE_URI`
- `S3_ENDPOINT`
- `S3_REGION`
- `S3_BUCKET`
- `S3_ACCESS_KEY_ID`
- `S3_SECRET_ACCESS_KEY`

## Environment Boundaries

Use separate Supabase projects for staging and production. Preview deployments must not write to production data.

## Local Startup

```bash
npm install
cp .env.example .env
npm run dev
```

Run Payload commands through:

```bash
npm run payload
```
