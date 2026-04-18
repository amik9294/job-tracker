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
