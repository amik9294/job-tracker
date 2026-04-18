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
