# Project Documentation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce the complete set of 18 pre-implementation design and planning documents for the Job Tracker project, as specified in `docs/superpowers/specs/2026-04-17-project-documentation-design.md`.

**Architecture:** Documentation-only. No application code is written. All content is derived from `README.md` (source of truth) and the approved design spec. Files are grouped by type (index, architecture, ADRs, MVP specs, level one-pagers) and committed one per task for clean history.

**Tech Stack:** Markdown (GitHub-flavored), Mermaid for diagrams. Everything in English.

---

## File Structure

```
docs/
├── README.md                              # Task 1
├── architecture/
│   ├── overview.md                        # Task 2
│   ├── data-model.md                      # Task 3
│   └── conventions.md                     # Task 4
├── decisions/
│   ├── 0001-nextjs-app-router.md          # Task 5
│   ├── 0002-supabase-over-custom-backend.md # Task 6
│   ├── 0003-shadcn-over-component-library.md # Task 7
│   ├── 0004-server-actions-over-api-routes.md # Task 8
│   └── 0005-zod-for-validation.md         # Task 9
└── specs/
    ├── mvp/
    │   ├── 01-crud-applications.md        # Task 10
    │   ├── 02-status-pipeline.md          # Task 11
    │   ├── 03-filters-and-search.md       # Task 12
    │   ├── 04-stats-dashboard.md          # Task 13
    │   └── 05-rich-fields.md              # Task 14
    ├── level-1-quality-of-life.md         # Task 15
    ├── level-2-advanced-features.md       # Task 16
    ├── level-3-ai-powered.md              # Task 17
    └── level-4-product.md                 # Task 18
```

Task 19 is a final cross-reference pass.

---

## Task 1: Create docs index (`docs/README.md`)

**Files:**
- Create: `docs/README.md`

- [ ] **Step 1: Create the directory tree**

```bash
mkdir -p docs/architecture docs/decisions docs/specs/mvp
```

- [ ] **Step 2: Write `docs/README.md`**

```markdown
# Job Tracker — Documentation

This folder contains the pre-implementation design and planning documentation for the Job Tracker project. It describes what will be built, how, and why — before any application code exists.

## Structure

| Path | Purpose | Audience |
|---|---|---|
| `architecture/overview.md` | System diagram, RSC/Server Action boundaries, request flow | Implementers, reviewers |
| `architecture/data-model.md` | Schema and its planned evolution | Implementers, reviewers |
| `architecture/conventions.md` | File/folder patterns and feature recipe | Implementers |
| `decisions/` | Architecture Decision Records (ADRs) | Reviewers, future contributors |
| `specs/mvp/` | Detailed per-feature specs for the MVP | Implementers |
| `specs/level-1-quality-of-life.md` | One-pager for Level 1 roadmap features | Planners |
| `specs/level-2-advanced-features.md` | One-pager for Level 2 | Planners |
| `specs/level-3-ai-powered.md` | One-pager for Level 3 | Planners |
| `specs/level-4-product.md` | One-pager for Level 4 | Planners |

## Suggested reading order

1. Start with `../README.md` for project overview.
2. Read `architecture/overview.md` to understand the system shape.
3. Read `architecture/data-model.md` for the schema.
4. Skim `decisions/` to understand the technology choices.
5. Pick an MVP spec in `specs/mvp/` when you're ready to implement.
6. Reference the level one-pagers for post-MVP planning.

## Conventions

- All docs are in English.
- MVP specs follow a fixed template (Goal, User stories, UI, Data flow, Validation, Edge cases, Out of scope).
- ADRs follow the MADR format (Context, Options, Decision, Consequences).
- Diagrams use Mermaid.
```

- [ ] **Step 3: Verify the file renders**

Run: `cat docs/README.md | head -20`
Expected: the header and first table rows are visible.

- [ ] **Step 4: Commit**

```bash
git add docs/README.md
git commit -m "docs: add documentation index"
```

---

## Task 2: Architecture overview (`docs/architecture/overview.md`)

**Files:**
- Create: `docs/architecture/overview.md`

- [ ] **Step 1: Write the file with this structure**

Required sections:
- **Purpose** — one paragraph on what the system is and its boundaries (single-user local web app, Supabase-backed, deployed on Vercel).
- **System diagram** — Mermaid `graph LR` showing: Browser → Next.js (App Router) → Server Action → Supabase Postgres. Include the `@supabase/ssr` middleware and RSC rendering path.
- **Read path** — numbered steps for a typical read (e.g., loading the dashboard): RSC fetches via typed query helper → Supabase returns rows → RSC renders HTML → streamed to browser.
- **Write path** — numbered steps for a write (creating an application): client submits form via React Hook Form → Server Action validates with Zod → inserts via Supabase client → calls `revalidatePath('/')` → RSC re-renders.
- **Where code lives** — reference `architecture/conventions.md` for folder layout, don't duplicate.
- **Trade-offs** — link to ADRs 0001 and 0004 for the RSC/Server Action choices.

Full content (write this verbatim):

````markdown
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
````

- [ ] **Step 2: Verify Mermaid renders**

Run: `grep -c 'mermaid' docs/architecture/overview.md`
Expected: `1` (one fenced Mermaid block).

- [ ] **Step 3: Commit**

```bash
git add docs/architecture/overview.md
git commit -m "docs: add architecture overview"
```

---

## Task 3: Data model (`docs/architecture/data-model.md`)

**Files:**
- Create: `docs/architecture/data-model.md`

- [ ] **Step 1: Write the file**

Full content:

````markdown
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
````

- [ ] **Step 2: Verify**

Run: `wc -l docs/architecture/data-model.md`
Expected: ~70+ lines.

- [ ] **Step 3: Commit**

```bash
git add docs/architecture/data-model.md
git commit -m "docs: add data model doc"
```

---

## Task 4: Conventions (`docs/architecture/conventions.md`)

**Files:**
- Create: `docs/architecture/conventions.md`

- [ ] **Step 1: Write the file**

````markdown
# Coding Conventions

## Folder layout

The layout below is what the repo will use — it matches `README.md` §Project Structure. The App Router choice that drives this layout is recorded in [ADR 0001](../decisions/0001-nextjs-app-router.md); the Server Actions and Zod choices that shape `actions/` and `schemas.ts` are in [ADR 0004](../decisions/0004-server-actions-over-api-routes.md) and [ADR 0005](../decisions/0005-zod-for-validation.md).

```
src/
├── app/
│   ├── page.tsx                 # Dashboard (RSC)
│   ├── applications/
│   │   ├── new/page.tsx         # Create form page
│   │   └── [id]/edit/page.tsx   # Edit form page
│   ├── actions/                 # Server Actions only
│   │   ├── create-application.ts
│   │   ├── update-application.ts
│   │   ├── delete-application.ts
│   │   └── schemas.ts           # Zod schemas shared by actions
│   └── components/              # RSC and client components
│       ├── application-form.tsx
│       ├── applications-table.tsx
│       ├── status-badge.tsx
│       ├── stats-cards.tsx
│       └── status-filter.tsx
└── lib/
    ├── supabase/
    │   ├── server.ts            # Server-side client
    │   ├── client.ts            # Browser client
    │   ├── middleware.ts        # Token refresh
    │   └── queries.ts           # Typed query helpers
    └── types/
        └── database.types.ts    # Supabase-generated
```

## Naming

| Thing | Convention | Example |
|---|---|---|
| Files | kebab-case | `application-form.tsx` |
| Components | PascalCase, one per file | `export function ApplicationForm` |
| Server Actions | kebab-case file, verb-noun function | `create-application.ts` → `createApplication` |
| Zod schemas | `<noun>Schema` | `applicationSchema` |
| Query helpers | verb-noun | `getApplications`, `getApplicationById` |

## RSC vs. client components

- **Default to RSC.** Only add `"use client"` when the component needs state, refs, event handlers, or browser APIs.
- **Forms** are client components (React Hook Form needs hooks).
- **Lists and dashboards** are RSC.

## How to add a new feature (recipe)

Follow these steps when adding any feature to the MVP:

1. **Design** — write or update the relevant spec in `docs/specs/mvp/`.
2. **Schema** — if the schema changes, update `docs/architecture/data-model.md` and apply the SQL in Supabase.
3. **Types** — regenerate `src/lib/types/database.types.ts`.
4. **Zod schema** — add or extend schemas in `src/app/actions/schemas.ts`.
5. **Server Action** — add the action file in `src/app/actions/` and import the Zod schema.
6. **Query helper** (if reading) — add to `src/lib/supabase/queries.ts`.
7. **Component** — add or update in `src/app/components/`.
8. **Page** — wire the component into the relevant route in `src/app/`.
9. **Verify** — run `npm run dev` and exercise the feature manually.
10. **Commit** — one commit per logical step when possible.

## Error handling

- **Server Actions:** return `{ ok: false, errors: ZodError | string }` on failure, `{ ok: true, data }` on success. Never throw for expected validation failures.
- **Query helpers:** let Supabase errors propagate. The RSC boundary turns them into a 500.
- **Forms:** display field-level errors from the action response.

## Validation

All user input is validated with Zod at the Server Action boundary. Client-side validation (React Hook Form + the same Zod schema via `@hookform/resolvers/zod`) is a UX nicety, not a security boundary.
````

- [ ] **Step 2: Commit**

```bash
git add docs/architecture/conventions.md
git commit -m "docs: add coding conventions"
```

---

## Task 5: ADR 0001 — Next.js App Router

**Files:**
- Create: `docs/decisions/0001-nextjs-app-router.md`

- [ ] **Step 1: Write the file**

````markdown
# ADR 0001: Use Next.js 15 App Router

**Status:** Accepted
**Date:** 2026-04-17

## Context

Job Tracker needs a web framework that handles both rendering and data mutations for a single-user dashboard, with a low barrier to entry for a solo learning project. Options span the spectrum from static site generators plus a separate backend to fullstack React frameworks.

## Options considered

- **Next.js 15 App Router (RSC + Server Actions)** — fullstack, one project, modern React patterns.
- **Next.js Pages Router** — mature, but diverging from the framework's direction.
- **Vite + separate Node/Express backend** — more flexibility, more moving parts, two deploy targets.
- **Remix** — similar model, smaller ecosystem and hosting story.

## Decision

Use **Next.js 15 App Router** with React Server Components and Server Actions.

## Consequences

- Frontend and backend logic live in one project and one deploy (Vercel).
- Server Components avoid the "fetch-in-effect" pattern entirely for reads.
- Learning curve: RSC + Server Actions is newer and documentation is still evolving.
- Lock-in to Next.js conventions (route file structure, caching semantics).
- Tight integration with Vercel deployment; self-hosting is possible but less smooth.
````

- [ ] **Step 2: Commit**

```bash
git add docs/decisions/0001-nextjs-app-router.md
git commit -m "docs: add ADR 0001 Next.js App Router"
```

---

## Task 6: ADR 0002 — Supabase over custom backend

**Files:**
- Create: `docs/decisions/0002-supabase-over-custom-backend.md`

- [ ] **Step 1: Write the file**

````markdown
# ADR 0002: Use Supabase instead of a custom backend

**Status:** Accepted
**Date:** 2026-04-17

## Context

The app needs a persistent database with authentication in the future. The options range from running Postgres ourselves plus writing an auth layer, to a managed Backend-as-a-Service.

## Options considered

- **Supabase** — managed Postgres with auth, storage, and generous free tier.
- **Self-hosted Postgres + custom auth** — full control, significant operational burden.
- **Firebase** — managed, but NoSQL and less SQL-friendly.
- **PlanetScale + Auth.js** — good but more moving parts; PlanetScale dropped its free tier.

## Decision

Use **Supabase** for Postgres, auth (Level 1), and eventually storage.

## Consequences

- Zero operational burden: no server to maintain, no backups to configure.
- First-party TypeScript types via `supabase gen types`.
- Row Level Security replaces hand-written authorization logic.
- Free tier is generous for a personal project.
- Vendor lock-in: migrating away would mean rewriting auth and RLS policies. Mitigated by the fact that the data itself is plain Postgres.
- Cold-start latency on the free tier when idle.
````

- [ ] **Step 2: Commit**

```bash
git add docs/decisions/0002-supabase-over-custom-backend.md
git commit -m "docs: add ADR 0002 Supabase"
```

---

## Task 7: ADR 0003 — shadcn/ui over a component library

**Files:**
- Create: `docs/decisions/0003-shadcn-over-component-library.md`

- [ ] **Step 1: Write the file**

````markdown
# ADR 0003: Use shadcn/ui instead of a component library

**Status:** Accepted
**Date:** 2026-04-17

## Context

The project needs accessible, good-looking UI components (buttons, inputs, dialogs, tables) without spending time on primitives. Options split into two camps: install a library and customize it, or copy components into the repo.

## Options considered

- **shadcn/ui** — copy-paste components backed by Radix primitives and Tailwind.
- **Material UI (MUI)** — mature, themable, but its visual identity is strong and hard to escape.
- **Chakra UI** — good DX, but adds a runtime styling layer on top of Tailwind.
- **Build our own on top of Radix** — maximum control, most work.

## Decision

Use **shadcn/ui**.

## Consequences

- Components are part of the repo, editable directly.
- No runtime dependency on the component library — upgrades are explicit copy-paste.
- Works naturally with Tailwind (already in the stack).
- Accessibility is handled by Radix primitives underneath.
- Visual identity is neutral and easy to theme.
- We own the code, which means we also own the bugs; there is no "upgrade the library" path for fixes.
````

- [ ] **Step 2: Commit**

```bash
git add docs/decisions/0003-shadcn-over-component-library.md
git commit -m "docs: add ADR 0003 shadcn/ui"
```

---

## Task 8: ADR 0004 — Server Actions over API routes

**Files:**
- Create: `docs/decisions/0004-server-actions-over-api-routes.md`

- [ ] **Step 1: Write the file**

````markdown
# ADR 0004: Use Server Actions instead of API routes

**Status:** Accepted
**Date:** 2026-04-17

## Context

Mutations (create, update, delete an application) need a transport from client to server. The App Router offers two patterns: traditional `route.ts` API handlers, or Server Actions — async functions marked with `"use server"` that are callable directly from client components.

## Options considered

- **Server Actions** — import a function, call it, Next.js handles the RPC and `revalidatePath`.
- **API routes (`route.ts`)** — classic REST endpoints, `fetch` from the client.
- **tRPC** — typed RPC, adds a dependency and a schema layer parallel to Zod.

## Decision

Use **Server Actions** for all mutations.

## Consequences

- End-to-end type safety with no extra tooling.
- Built-in integration with `revalidatePath` / `revalidateTag` for cache invalidation.
- Progressive enhancement: forms work without JavaScript.
- Harder to consume from non-Next.js clients (e.g., a future mobile app) — would need to add API routes then.
- Debugging is less direct than a REST endpoint you can `curl`.
````

- [ ] **Step 2: Commit**

```bash
git add docs/decisions/0004-server-actions-over-api-routes.md
git commit -m "docs: add ADR 0004 Server Actions"
```

---

## Task 9: ADR 0005 — Zod for validation

**Files:**
- Create: `docs/decisions/0005-zod-for-validation.md`

- [ ] **Step 1: Write the file**

````markdown
# ADR 0005: Use Zod for validation

**Status:** Accepted
**Date:** 2026-04-17

## Context

User input from forms must be validated before hitting the database. TypeScript types describe shape but not runtime values, so we need a runtime validator.

## Options considered

- **Zod** — schema-first, great TypeScript inference, widely adopted.
- **Yup** — older, less TS-native.
- **Valibot** — newer, lighter bundle, smaller ecosystem.
- **Manual validation** — zero dependency, a lot of repeated code.

## Decision

Use **Zod**, with schemas colocated in `src/app/actions/schemas.ts`.

## Consequences

- One schema powers both client-side form validation (`@hookform/resolvers/zod`) and server-side Action validation.
- Inferred TS types via `z.infer<typeof schema>` — no parallel type definitions.
- Bundle size is non-trivial; acceptable for a dashboard app.
- Zod errors are the input format the forms expect; no adapter code needed.
````

- [ ] **Step 2: Commit**

```bash
git add docs/decisions/0005-zod-for-validation.md
git commit -m "docs: add ADR 0005 Zod"
```

---

## Task 10: MVP spec — CRUD applications

**Files:**
- Create: `docs/specs/mvp/01-crud-applications.md`

- [ ] **Step 1: Write the file**

````markdown
# MVP 01 — CRUD Applications

## Goal

Let the user create, read, update, and delete job applications from the dashboard.

## User stories

- As a user, I want to add a new application so that I can track a role I just applied to.
- As a user, I want to see all my applications in one place.
- As a user, I want to edit an application when details change (e.g., salary was updated).
- As a user, I want to delete an application I added by mistake.

## UI

- **Dashboard (`/`)** — table of all applications, with a primary "New application" button top-right.
- **New application page (`/applications/new`)** — single-column form with fields for every column in the schema.
- **Edit page (`/applications/[id]/edit`)** — same form pre-filled with the current row.
- **Delete** — triggered from a row action (menu or icon button) in the dashboard table, with a confirmation dialog.

The form is a shared component (`ApplicationForm`) used by both create and edit.

## Data flow

**Create**
1. Client submits `ApplicationForm` (React Hook Form + Zod resolver).
2. Action `createApplication` validates with `applicationSchema`.
3. Action inserts into `applications`.
4. Action calls `revalidatePath('/')` and redirects to `/`.

**Read**
- RSC on `/` calls `getApplications()` from `lib/supabase/queries.ts`.

**Update**
- Same flow as create, using `updateApplication(id, values)`.

**Delete**
- `deleteApplication(id)` action deletes the row and revalidates.

## Validation

`applicationSchema` (in `app/actions/schemas.ts`):
- `company`: non-empty string
- `role`: non-empty string
- `link`: optional URL
- `stack`: optional string[], may be empty
- `salary_estimated`: optional positive integer
- `status`: enum of allowed statuses, default `'applied'`
- `applied_at`: optional ISO date, defaults to now
- `notes`: optional string

## Edge cases

- Empty applications list → show an empty state with a call to action.
- Network/Supabase failure on insert → form surfaces a generic error message.
- Concurrent edits → last write wins; this is acceptable for a single-user app.
- Deletion of a non-existent id → action returns success (idempotent).

## Out of scope

- Bulk create, import, or export.
- Soft delete / archive.
- Undo delete.
- Audit log of changes.
````

- [ ] **Step 2: Commit**

```bash
git add docs/specs/mvp/01-crud-applications.md
git commit -m "docs: add MVP spec 01 CRUD"
```

---

## Task 11: MVP spec — Status pipeline

**Files:**
- Create: `docs/specs/mvp/02-status-pipeline.md`

- [ ] **Step 1: Write the file**

````markdown
# MVP 02 — Status Pipeline

## Goal

Give every application a status that reflects where it is in the hiring process, and let the user change it quickly.

## User stories

- As a user, I want each application to show its current stage at a glance.
- As a user, I want to move an application forward (e.g., from Screening to Interview) without opening the full edit form.
- As a user, I want to mark an application as Rejected or Withdrawn to keep my active list clean.

## UI

- **Status badge** (`StatusBadge` component) — colored pill, one color per status (e.g., Applied = gray, Screening = blue, Interview = amber, Offer = green, Rejected = red, Withdrawn = muted).
- **Inline status change** — clicking the badge opens a dropdown (shadcn `DropdownMenu`) with the allowed statuses; selecting one fires `updateApplicationStatus(id, status)`.
- **Full pipeline** is visible in the stats cards (see MVP 04).

## Data flow

1. User clicks the badge → shadcn menu opens.
2. On select, client calls the Server Action `updateApplicationStatus(id, status)`.
3. Action validates `status` against the Zod enum, updates the row, calls `revalidatePath('/')`.

## Validation

`updateStatusSchema`:
- `id`: uuid
- `status`: `z.enum(['applied', 'screening', 'interview', 'offer', 'rejected', 'withdrawn'])`

## Edge cases

- Clicking a status that's already current → no-op (the action still runs but writes the same value; acceptable).
- Network failure → badge reverts visually and shows a toast.
- Unknown status value (shouldn't happen in practice) → action returns a validation error.

## Out of scope

- Kanban drag-and-drop reordering (Level 1).
- Custom user-defined statuses.
- Status change history/timeline (Level 2).
- Automation (e.g., "mark stale after 30 days") (Level 2).
````

- [ ] **Step 2: Commit**

```bash
git add docs/specs/mvp/02-status-pipeline.md
git commit -m "docs: add MVP spec 02 status pipeline"
```

---

## Task 12: MVP spec — Filters and search

**Files:**
- Create: `docs/specs/mvp/03-filters-and-search.md`

- [ ] **Step 1: Write the file**

````markdown
# MVP 03 — Filters and Search

## Goal

Let the user narrow the application list by status and by free-text search on company/role.

## User stories

- As a user, I want to filter the dashboard to only Interview-stage applications.
- As a user, I want to search for an application by company name.
- As a user, I want the filter/search state to persist in the URL so I can share or bookmark a view.

## UI

- **Status filter** (`StatusFilter` component) — segmented control with one option per status plus "All". Clicking a segment updates the URL (`?status=interview`).
- **Search input** — text input above the table (`?q=foo`); debounced 300ms before pushing to the URL.
- **Active filter pill** appears to the right of the search box when either filter is set; clicking it clears all filters.

## Data flow

1. Page `/` reads `searchParams` (`status`, `q`).
2. It passes those to `getApplications({ status, q })`.
3. The query helper applies `eq('status', status)` if present and `ilike('company', '%q%')` (or extended to `role`) if present.
4. Results are rendered in the table.

Filter changes update the URL via `router.replace` (no history entry).

## Validation

`filtersSchema` (used only for URL parsing):
- `status`: optional enum (same values as the status pipeline) + `'all'`
- `q`: optional string, trimmed, max 100 chars

Invalid URL params are ignored, not rejected.

## Edge cases

- Empty result set → show "No applications match these filters" with a reset link.
- Search query with special characters → use `ilike` with proper escaping (Supabase client handles this).
- Very large number of applications — pagination is not needed for the MVP (single-user, realistic N < 500).

## Out of scope

- Multi-select status filter.
- Search by notes, stack, or salary range.
- Saved views / presets (Level 2).
- Sort order UI (applications are sorted by `applied_at DESC` in the MVP).
````

- [ ] **Step 2: Commit**

```bash
git add docs/specs/mvp/03-filters-and-search.md
git commit -m "docs: add MVP spec 03 filters and search"
```

---

## Task 13: MVP spec — Stats dashboard

**Files:**
- Create: `docs/specs/mvp/04-stats-dashboard.md`

- [ ] **Step 1: Write the file**

````markdown
# MVP 04 — Stats Dashboard

## Goal

Show the user a quick at-a-glance summary of their job search: totals per status and an overall response rate.

## User stories

- As a user, I want to see how many applications I have in each stage.
- As a user, I want to know my response rate (non-Applied / total) to gauge whether my CV is landing.
- As a user, I want the stats to reflect whatever filters are active on the dashboard.

## UI

- **Row of metric cards** (`StatsCards` component) above the applications table.
- One card per status with: status label, count, color matching the status badge.
- One additional card: **Response rate** = `(screening + interview + offer + rejected) / total`, shown as a percentage.
- Cards are compact (shadcn `Card`, medium density).

## Data flow

1. RSC on `/` calls `getApplicationStats({ status, q })` alongside `getApplications(...)`.
2. The stats helper runs a grouped query: `select status, count(*) from applications [where q matches] group by status`.
3. Helper returns an object `{ applied: n, screening: n, ..., total: n, responseRate: m }`.
4. `StatsCards` renders one card per status entry.

The stats queries respect the same `q` filter as the table, but NOT the `status` filter (otherwise the selected status would show 100% of total).

## Validation

No user input beyond the existing filter URL params.

## Edge cases

- No applications → all counts are 0, response rate shows "—" (not "0%", to distinguish "no data" from "nobody has responded").
- Supabase returns fewer rows than expected (e.g., a status with 0 applications) → helper fills in zeros for all known statuses.

## Out of scope

- Time-series charts (Level 2).
- Comparison to previous period (Level 2).
- Conversion funnel between stages (Level 3 — advanced analytics).
- Export the stats (Level 2).
````

- [ ] **Step 2: Commit**

```bash
git add docs/specs/mvp/04-stats-dashboard.md
git commit -m "docs: add MVP spec 04 stats dashboard"
```

---

## Task 14: MVP spec — Rich fields

**Files:**
- Create: `docs/specs/mvp/05-rich-fields.md`

- [ ] **Step 1: Write the file**

````markdown
# MVP 05 — Rich Fields

## Goal

Capture enough structured detail per application that the user can use the tool as a single source of truth — not just "company + status".

## User stories

- As a user, I want to store the job posting URL so I can revisit the description.
- As a user, I want to record the tech stack mentioned in the role so I can see patterns across applications.
- As a user, I want to note an estimated salary so I can compare offers.
- As a user, I want a free-form notes field for anything else (recruiter name, conversation summary, etc.).

## UI (form inputs)

- **Company** — text input, required.
- **Role** — text input, required.
- **Link** — URL input, validated as a URL if present.
- **Stack** — tag-style input (shadcn `Input` + comma/enter to split), produces `string[]`. Stored as Postgres `text[]`.
- **Salary (estimated)** — integer input with a currency prefix (display only; no multi-currency support).
- **Applied at** — date picker (shadcn `Calendar` + `Popover`), defaults to today.
- **Notes** — textarea, plain text (Markdown support is Level 1).

## Data flow

Same as MVP 01 (CRUD). This spec defines what the form captures and how the values map to columns.

Mapping:

| Form field | Column | Notes |
|---|---|---|
| Company | `company` | — |
| Role | `role` | — |
| Link | `link` | — |
| Stack | `stack` | Stored as Postgres `text[]` |
| Salary | `salary_estimated` | Integer, user-interpreted currency |
| Applied at | `applied_at` | Date → `timestamptz` at midnight user time |
| Notes | `notes` | — |

## Validation

See `applicationSchema` in MVP 01. This spec adds:
- `link` uses `z.string().url()` when non-empty.
- `stack` max 20 items, each trimmed and max 50 chars.
- `salary_estimated`: positive integer, max 10,000,000 (sanity bound).
- `notes`: max 10,000 chars.

## Edge cases

- User pastes a URL with whitespace → trimmed before validation.
- Stack contains duplicate entries → deduplicated (case-insensitive) before save.
- Salary entered as `"120k"` → form rejects with "Enter a whole number"; future enhancement could parse this (not in scope).

## Out of scope

- Currency selection.
- Salary ranges (min/max).
- Markdown in notes (Level 1).
- File attachments (Level 2).
````

- [ ] **Step 2: Commit**

```bash
git add docs/specs/mvp/05-rich-fields.md
git commit -m "docs: add MVP spec 05 rich fields"
```

---

## Task 15: Level 1 one-pager

**Files:**
- Create: `docs/specs/level-1-quality-of-life.md`

- [ ] **Step 1: Write the file**

````markdown
# Roadmap Level 1 — Quality of Life

## Theme

Level 1 makes the MVP usable day-to-day by the solo developer. The focus is removing friction from frequent actions and making the tool feel responsive and personal: multi-user separation, dark mode, faster interactions, and nicer notes.

## Features

### Auth with Supabase
Add email/password or GitHub auth via Supabase. Every row in `applications` is scoped to a `user_id`. RLS enforces the isolation. **Dependencies:** none. **Must come first** — it is the gate for every other Level 1+ feature.

### Dark mode toggle
`next-themes` + Tailwind `dark:` variants. Toggle in a header menu, persisted in `localStorage`. **Dependencies:** none.

### Keyboard shortcuts
Global handler with a small registry: `N` to create a new application, `/` to focus search, `G D` to go to dashboard. Show a help dialog with `?`. **Dependencies:** none.

### Kanban view (drag-and-drop status change)
Alternative view at `/board` using `dnd-kit`. Columns per status, cards per application. Drag moves the card and fires `updateApplicationStatus`. **Dependencies:** MVP 02 (status pipeline). The MVP status change action is reused unchanged.

### Markdown notes with preview
Replace the plain textarea with a split editor (write / preview) using a lightweight renderer (e.g., `react-markdown`). Stored content is plain Markdown. **Dependencies:** MVP 05.

## Open questions

- **Auth providers:** email/password only, or also GitHub? GitHub is easier for the single-user case but adds a setup step.
- **Kanban persistence:** should the user's preferred view (table vs board) be remembered per device or per user? Server-side preference requires a new table.
- **Markdown sanitization:** which renderer (pick one that sanitizes HTML by default).
````

- [ ] **Step 2: Commit**

```bash
git add docs/specs/level-1-quality-of-life.md
git commit -m "docs: add Level 1 roadmap one-pager"
```

---

## Task 16: Level 2 one-pager

**Files:**
- Create: `docs/specs/level-2-advanced-features.md`

- [ ] **Step 1: Write the file**

````markdown
# Roadmap Level 2 — Advanced Features

## Theme

Level 2 expands the tool beyond a pure tracker into a small productivity system: automation (scraping, reminders), time-aware views (calendar, timeline), and organization (tags, export).

## Features

### Job URL scraping
Paste a job posting URL; a Server Action fetches the page and extracts `company`, `role`, `stack`, `salary_estimated`. Implementation uses simple HTML parsing with graceful fallbacks; different sites will need different extractors over time. **Dependencies:** Level 1 auth (rate-limiting per user).

### Follow-up reminders
Optional `follow_up_at timestamptz` column on `applications`. Dashboard shows an "Overdue" bucket. Email reminders via Supabase Edge Functions on a cron. **Dependencies:** Level 1 auth (needs an email address).

### Interview calendar
Dedicated `interviews` table (one-to-many from applications). Calendar view at `/calendar` using a library (e.g., `react-big-calendar`). **Dependencies:** MVP 02 (interview status).

### Per-application timeline
Append-only `application_events` table: status changes, interviews, notes updates. Rendered as a vertical timeline on the edit page. **Dependencies:** Level 1 auth.

### Custom tags
`tags` and `application_tags` tables (see `architecture/data-model.md` §Level 2). Tag filter joins the existing status filter. **Dependencies:** Level 1 auth.

### CSV / JSON export
Server Action streams a CSV or JSON dump of the user's applications. File is generated on the fly, no storage. **Dependencies:** Level 1 auth.

## Open questions

- **Scraping targets:** start with LinkedIn, Indeed, and the user's own company careers pages, or generic only? The anti-bot surface is significant.
- **Reminder delivery:** email only, or also push / in-app toasts?
- **Tag color:** user-chosen, auto-derived from tag name, or from a fixed palette?
- **Export format:** CSV only, or also JSON / Markdown? JSON is useful for re-import.
````

- [ ] **Step 2: Commit**

```bash
git add docs/specs/level-2-advanced-features.md
git commit -m "docs: add Level 2 roadmap one-pager"
```

---

## Task 17: Level 3 one-pager

**Files:**
- Create: `docs/specs/level-3-ai-powered.md`

- [ ] **Step 1: Write the file**

````markdown
# Roadmap Level 3 — AI-Powered

## Theme

Level 3 introduces AI features that sit on top of the structured data in the tracker. The user's applications, CV, and job descriptions become context for tailored outputs: tailored CVs, interview prep, offer analysis, and drafting help.

## Features

### CV Tailor
Upload or paste a base CV; select an application; an AI model produces a tailored version that emphasizes relevant stack and role keywords. Output is Markdown, editable before export. **Dependencies:** Level 2 scraping (to have rich job context).

### Interview prep
For a given application, the model produces likely interview questions grouped by category (behavioral, technical, system design) based on the stack and role. **Dependencies:** Level 2 scraping.

### Offer analysis
When an application reaches the Offer stage, show benchmark ranges for the stack/role/location based on a reference dataset (e.g., `levels.fyi` scraped or manually curated). The AI component is a natural-language summary of where the offer sits. **Dependencies:** MVP 02.

### Email templates per stage
AI drafts a follow-up email tailored to the application's current stage, role, and stack. Templates are editable and savable for reuse. **Dependencies:** Level 2 reminders (nice integration point).

### ATS score
Given the user's CV and a job description, estimate how well the CV would pass a naive keyword-based ATS filter. Implemented without AI (TF-IDF or similar), but labeled under AI because the explanation text is AI-generated. **Dependencies:** Level 2 scraping.

## Open questions

- **Model provider:** Anthropic (Claude), OpenAI, or pluggable? User-supplied API key vs. server-held?
- **Cost control:** cache results per application + CV hash; expose a monthly budget?
- **CV storage:** stored as plain text in Postgres, or as a file in Supabase Storage?
- **Privacy:** CVs and job descriptions are sensitive; ensure no training opt-in, no third-party telemetry.
````

- [ ] **Step 2: Commit**

```bash
git add docs/specs/level-3-ai-powered.md
git commit -m "docs: add Level 3 roadmap one-pager"
```

---

## Task 18: Level 4 one-pager

**Files:**
- Create: `docs/specs/level-4-product.md`

- [ ] **Step 1: Write the file**

````markdown
# Roadmap Level 4 — Product

## Theme

Level 4 transforms Job Tracker from a personal tool into a product: shared workspaces, payments, distribution (extension, mobile), and external integrations. Every item here assumes multi-user auth (Level 1) and a mature MVP.

## Features

### Multi-user workspaces
`workspaces` + `workspace_members` tables (see `architecture/data-model.md` §Level 4). RLS switches from `user_id` to `workspace_id`. Invitation flow via email. **Dependencies:** Level 1 auth, substantial data model migration.

### Paid subscription (Stripe)
Free tier caps (e.g., 50 active applications, no AI features). Pro tier unlocks everything. Stripe Checkout + Customer Portal. Supabase Edge Function for webhook handling. **Dependencies:** Level 1 auth.

### Chrome extension
Small extension that, on any job posting page, lets the user click "Save to Job Tracker" → opens the New Application form pre-filled via Level 2 scraping. **Dependencies:** Level 1 auth, Level 2 scraping.

### Mobile app (PWA or React Native)
Start as a PWA (zero additional code, just a manifest and service worker). Escalate to React Native only if needed. **Dependencies:** Level 1 auth.

### LinkedIn integration
Two-way sync: import applications from LinkedIn's "Applied jobs"; push status updates. Uses LinkedIn's API (availability is a known constraint). **Dependencies:** Level 1 auth.

## Open questions

- **Pricing:** monthly vs. annual, single tier vs. two tiers, team pricing?
- **Workspace migration:** do existing single-user accounts become a default personal workspace, or do they stay flat?
- **Extension distribution:** Chrome only, or also Firefox and Edge?
- **PWA vs. React Native:** is there user demand for features that only RN can deliver (e.g., widgets, notifications beyond what PWAs allow)?
- **LinkedIn API:** confirm current availability and terms before scoping.
````

- [ ] **Step 2: Commit**

```bash
git add docs/specs/level-4-product.md
git commit -m "docs: add Level 4 roadmap one-pager"
```

---

## Task 19: Final cross-reference pass

**Files:**
- Modify: `docs/README.md` (if any file names drifted during implementation).

- [ ] **Step 1: List the docs tree**

Run: `find docs -type f -name "*.md" | sort`
Expected output (exact 19 entries, including the spec and plan already in `docs/superpowers/`):

```
docs/README.md
docs/architecture/conventions.md
docs/architecture/data-model.md
docs/architecture/overview.md
docs/decisions/0001-nextjs-app-router.md
docs/decisions/0002-supabase-over-custom-backend.md
docs/decisions/0003-shadcn-over-component-library.md
docs/decisions/0004-server-actions-over-api-routes.md
docs/decisions/0005-zod-for-validation.md
docs/specs/level-1-quality-of-life.md
docs/specs/level-2-advanced-features.md
docs/specs/level-3-ai-powered.md
docs/specs/level-4-product.md
docs/specs/mvp/01-crud-applications.md
docs/specs/mvp/02-status-pipeline.md
docs/specs/mvp/03-filters-and-search.md
docs/specs/mvp/04-stats-dashboard.md
docs/specs/mvp/05-rich-fields.md
docs/superpowers/plans/2026-04-17-project-documentation.md
docs/superpowers/specs/2026-04-17-project-documentation-design.md
```

(Count: 20 including the spec and plan; 18 new docs from this plan.)

- [ ] **Step 2: Verify every doc has a title**

Run: `grep -L '^# ' docs/**/*.md`
Expected: no output (every file has a `# Title` line).

- [ ] **Step 3: Verify internal links resolve**

Run: `grep -rhoE '\[[^\]]+\]\(\.\.?/[^\)]+\)' docs/ | sort -u`
For each link, check the target file exists. (Expected links: ADR references from `architecture/overview.md` and `architecture/data-model.md`.)

- [ ] **Step 4: Final commit if any fixes were made**

```bash
git add docs/
git commit -m "docs: final cross-reference pass"
```

If no changes were needed, skip the commit.

---

## Done

All 18 documentation files exist, are internally consistent, and are committed.
