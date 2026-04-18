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
