# Deployment Guide

This project is designed to run as two services:

1. A `Next.js` app on Vercel
2. A background FFmpeg worker on Railway, Render, Fly.io, or another Docker-compatible host

## Architecture

- Vercel hosts the marketing site, editor UI, dashboard, and API routes
- PostgreSQL stores users, subscriptions, jobs, and usage events
- Redis stores the job queue
- S3-compatible object storage stores uploaded videos and completed exports
- The worker consumes queued jobs and runs FFmpeg outside Vercel

## Vercel app deployment

### Required environment variables

- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXT_PUBLIC_APP_URL`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STORAGE_PROVIDER`
- `S3_ENDPOINT`
- `S3_REGION`
- `S3_BUCKET`
- `S3_ACCESS_KEY_ID`
- `S3_SECRET_ACCESS_KEY`
- `REDIS_URL`
- `WORKER_SHARED_SECRET`

### Suggested production providers

- PostgreSQL: Neon
- Redis: Upstash Redis
- Storage: Cloudflare R2
- Worker host: Railway

### Steps

1. Import this repository into Vercel.
2. Confirm the root directory is the repository root.
3. Add all production environment variables in Vercel Project Settings.
4. Set `NEXT_PUBLIC_APP_URL` to your final production URL.
5. Deploy the app.
6. Run `npm run prisma:deploy` against the production database.
7. Configure the Stripe webhook endpoint as:

```text
https://YOUR_DOMAIN/api/stripe/webhook
```

## Worker deployment on Railway

This repository includes [railway.toml](../railway.toml) and [worker/Dockerfile](../worker/Dockerfile).

### Railway environment variables

The worker needs these values:

- `DATABASE_URL`
- `REDIS_URL`
- `STORAGE_PROVIDER`
- `S3_ENDPOINT`
- `S3_REGION`
- `S3_BUCKET`
- `S3_ACCESS_KEY_ID`
- `S3_SECRET_ACCESS_KEY`
- `WORKER_SHARED_SECRET`

### Steps

1. Create a new Railway project from this repository.
2. Configure the service to use the included Dockerfile.
3. Add the worker environment variables.
4. Deploy.

## Important notes

- Do not use `STORAGE_PROVIDER=mock` in production.
- The worker must share the same database, Redis instance, and object storage bucket as the Vercel app.
- Vercel should not be used for long-running FFmpeg job processing.
- Public YouTube URLs are preview-only in this app and are not used for downloadable exports.
