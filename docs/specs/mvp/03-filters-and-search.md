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
