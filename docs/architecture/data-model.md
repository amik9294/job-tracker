# Data Model

## Current schema (MVP)

The MVP uses a single table, `applications`. The DDL lives in the project `README.md` under "Database Schema" and is the source of truth until migrations are introduced. The choice of Postgres via Supabase is recorded in [ADR 0002](../decisions/0002-supabase-over-custom-backend.md).

```mermaid
erDiagram
    APPLICATIONS {
        uuid id PK
        text company
        text role
        text link
        text_array stack
        integer salary_estimated
        text status
        timestamptz applied_at
        text notes
        timestamptz created_at
        timestamptz updated_at
    }
```

### Columns

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key, `gen_random_uuid()` default |
| `company` | text | Required |
| `role` | text | Required |
| `link` | text | Optional — URL to the job posting |
| `stack` | text[] | Optional — technologies mentioned |
| `salary_estimated` | integer | Optional — user estimate, not scraped |
| `status` | text | Required — constrained to `applied`, `screening`, `interview`, `offer`, `rejected`, `withdrawn` |
| `applied_at` | timestamptz | Defaults to `now()` |
| `notes` | text | Optional |
| `created_at`, `updated_at` | timestamptz | Auto-managed, `updated_at` via trigger |

### Indexes

- `applications_status_idx` on `status`
- `applications_applied_at_idx` on `applied_at DESC`

### Row Level Security

RLS is enabled with a permissive policy (`"Allow all operations for now"`). This is acceptable because the MVP is single-user. It will be replaced when auth is introduced (Level 1).

## Planned evolution

### Level 1 — Auth

- Add `auth.users` (provided by Supabase Auth).
- Add `user_id uuid references auth.users(id)` to `applications`, `not null`.
- Replace the permissive RLS policy with `user_id = auth.uid()`.
- Backfill is trivial during development (drop data or assign to the first user).

### Level 2 — Tags

- New table `tags (id uuid pk, user_id uuid fk, name text)`.
- New join table `application_tags (application_id uuid fk, tag_id uuid fk, pk(application_id, tag_id))`.
- RLS on both: `user_id = auth.uid()` (for `tags`), `user_id = (select user_id from applications where id = application_id)` (for `application_tags`).

### Level 4 — Workspaces

- New table `workspaces (id uuid pk, name text, owner_id uuid fk)`.
- New table `workspace_members (workspace_id uuid fk, user_id uuid fk, role text)`.
- Add `workspace_id uuid fk` to `applications` and make it the basis for RLS instead of `user_id`.
- This is a significant change; plan for a migration phase with backfill.

## Migration strategy

- **Pre-Level-1:** changes are applied directly through the Supabase SQL editor. The repo records them in this doc only.
- **Level 1 onwards:** introduce [`supabase migration new`](https://supabase.com/docs/guides/local-development/cli/getting-started) and check `supabase/migrations/` into git. Every schema change must go through a migration file from that point on.

## Generated types

Whenever the schema changes:

```bash
npx supabase gen types typescript --project-id xxxxx > src/lib/types/database.types.ts
```

This file is committed so that CI and fresh clones have types without needing Supabase credentials.
