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
