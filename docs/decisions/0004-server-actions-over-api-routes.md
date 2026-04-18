# ADR 0004: Use Server Actions instead of API routes

**Status:** Accepted
**Date:** 2026-04-17

## Context

Mutations (create, update, delete an application) need a transport from client to server. The App Router offers two patterns: traditional `route.ts` API handlers, or Server Actions — async functions marked with `"use server"` that are callable directly from client components.

## Options considered

- **Server Actions** — import a function, call it, Next.js handles the RPC and `revalidatePath`.
- **API routes (`route.ts`)** — classic REST endpoints, `fetch` from the client.
- **tRPC** — typed RPC, adds a dependency and a schema layer parallel to Zod.

## Decision

Use **Server Actions** for all mutations.

## Consequences

- End-to-end type safety with no extra tooling.
- Built-in integration with `revalidatePath` / `revalidateTag` for cache invalidation.
- Progressive enhancement: forms work without JavaScript.
- Harder to consume from non-Next.js clients (e.g., a future mobile app) — would need to add API routes then.
- Debugging is less direct than a REST endpoint you can `curl`.
