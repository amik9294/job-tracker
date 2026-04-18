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
