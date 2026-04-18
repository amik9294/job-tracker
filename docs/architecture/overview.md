# Architecture Overview

## Purpose

Job Tracker is a single-user web application for tracking job applications. It runs locally during development and can be deployed to Vercel for personal use. Data is persisted in a managed Postgres database (Supabase). There is no separate backend service — the Next.js App Router handles both rendering and data mutations.

## System diagram

```mermaid
graph LR
    Browser[Browser] -->|HTTP| Next[Next.js App Router]
    Next -->|RSC query| SB[(Supabase Postgres)]
    Browser -->|Server Action| Next
    Next -->|insert/update/delete| SB
    Next -->|revalidatePath| Next
```

## Read path

A typical read — loading the dashboard at `/`:

1. Browser requests `/`.
2. The Next.js route renders an async React Server Component.
3. The RSC calls a typed query helper in `lib/supabase/queries.ts`.
4. The helper uses the server-side Supabase client (`lib/supabase/server.ts`) to run a `select` on the `applications` table.
5. Supabase returns rows typed by `lib/types/database.types.ts`.
6. The RSC renders the table and stats server-side.
7. Next.js streams the HTML to the browser.

No client-side data fetching is involved in reads.

## Write path

A typical write — creating a new application:

1. User submits the `ApplicationForm` on `/applications/new`.
2. React Hook Form hands the values to a Server Action (`app/actions/create-application.ts`).
3. The Server Action validates the payload with a Zod schema from `app/actions/schemas.ts`.
4. On success, it calls the Supabase server client to `insert` a new row.
5. It calls `revalidatePath('/')` so the dashboard re-renders on next view.
6. It redirects back to `/`.

On validation failure, the action returns field errors to the form.

## Where code lives

See `architecture/conventions.md` for the exact folder layout and naming rules.

## Trade-offs

- The choice to use the App Router with RSC + Server Actions is recorded in [ADR 0001](../decisions/0001-nextjs-app-router.md) and [ADR 0004](../decisions/0004-server-actions-over-api-routes.md).
- The choice to use Supabase is recorded in [ADR 0002](../decisions/0002-supabase-over-custom-backend.md).
