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
