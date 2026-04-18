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
