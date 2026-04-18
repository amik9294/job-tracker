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
