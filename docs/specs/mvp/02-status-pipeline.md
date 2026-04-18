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
