# ADR 0005: Use Zod for validation

**Status:** Accepted
**Date:** 2026-04-17

## Context

User input from forms must be validated before hitting the database. TypeScript types describe shape but not runtime values, so we need a runtime validator.

## Options considered

- **Zod** — schema-first, great TypeScript inference, widely adopted.
- **Yup** — older, less TS-native.
- **Valibot** — newer, lighter bundle, smaller ecosystem.
- **Manual validation** — zero dependency, a lot of repeated code.

## Decision

Use **Zod**, with schemas colocated in `src/app/actions/schemas.ts`.

## Consequences

- One schema powers both client-side form validation (`@hookform/resolvers/zod`) and server-side Action validation.
- Inferred TS types via `z.infer<typeof schema>` — no parallel type definitions.
- Bundle size is non-trivial; acceptable for a dashboard app.
- Zod errors are the input format the forms expect; no adapter code needed.
