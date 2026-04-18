# Coding Conventions

## Folder layout

The layout below is what the repo will use — it matches `README.md` §Project Structure. The App Router choice that drives this layout is recorded in [ADR 0001](../decisions/0001-nextjs-app-router.md); the Server Actions and Zod choices that shape `actions/` and `schemas.ts` are in [ADR 0004](../decisions/0004-server-actions-over-api-routes.md) and [ADR 0005](../decisions/0005-zod-for-validation.md).

```
src/
├── app/
│   ├── page.tsx                 # Dashboard (RSC)
│   ├── applications/
│   │   ├── new/page.tsx         # Create form page
│   │   └── [id]/edit/page.tsx   # Edit form page
│   ├── actions/                 # Server Actions only
│   │   ├── create-application.ts
│   │   ├── update-application.ts
│   │   ├── delete-application.ts
│   │   └── schemas.ts           # Zod schemas shared by actions
│   └── components/              # RSC and client components
│       ├── application-form.tsx
│       ├── applications-table.tsx
│       ├── status-badge.tsx
│       ├── stats-cards.tsx
│       └── status-filter.tsx
└── lib/
    ├── supabase/
    │   ├── server.ts            # Server-side client
    │   ├── client.ts            # Browser client
    │   ├── middleware.ts        # Token refresh
    │   └── queries.ts           # Typed query helpers
    └── types/
        └── database.types.ts    # Supabase-generated
```

## Naming

| Thing | Convention | Example |
|---|---|---|
| Files | kebab-case | `application-form.tsx` |
| Components | PascalCase, one per file | `export function ApplicationForm` |
| Server Actions | kebab-case file, verb-noun function | `create-application.ts` → `createApplication` |
| Zod schemas | `<noun>Schema` | `applicationSchema` |
| Query helpers | verb-noun | `getApplications`, `getApplicationById` |

## RSC vs. client components

- **Default to RSC.** Only add `"use client"` when the component needs state, refs, event handlers, or browser APIs.
- **Forms** are client components (React Hook Form needs hooks).
- **Lists and dashboards** are RSC.

## How to add a new feature (recipe)

Follow these steps when adding any feature to the MVP:

1. **Design** — write or update the relevant spec in `docs/specs/mvp/`.
2. **Schema** — if the schema changes, update `docs/architecture/data-model.md` and apply the SQL in Supabase.
3. **Types** — regenerate `src/lib/types/database.types.ts`.
4. **Zod schema** — add or extend schemas in `src/app/actions/schemas.ts`.
5. **Server Action** — add the action file in `src/app/actions/` and import the Zod schema.
6. **Query helper** (if reading) — add to `src/lib/supabase/queries.ts`.
7. **Component** — add or update in `src/app/components/`.
8. **Page** — wire the component into the relevant route in `src/app/`.
9. **Verify** — run `npm run dev` and exercise the feature manually.
10. **Commit** — one commit per logical step when possible.

## Error handling

- **Server Actions:** return `{ ok: false, errors: ZodError | string }` on failure, `{ ok: true, data }` on success. Never throw for expected validation failures.
- **Query helpers:** let Supabase errors propagate. The RSC boundary turns them into a 500.
- **Forms:** display field-level errors from the action response.

## Validation

All user input is validated with Zod at the Server Action boundary. Client-side validation (React Hook Form + the same Zod schema via `@hookform/resolvers/zod`) is a UX nicety, not a security boundary.
