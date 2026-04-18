# Project Documentation — Design Spec

**Date:** 2026-04-17
**Status:** Approved (pending user review)
**Author:** Henrique Borges da Silva (with Claude Code)

---

## 1. Goal

Produce a complete set of pre-implementation design and planning documents for the Job Tracker project. The documentation must serve as a blueprint for building the MVP and a living reference for the four-level roadmap in the README.

The docs must be written **before any application code exists**. They are intended to be the first artifact a future contributor (or future Henrique) reads to understand what is being built and why.

## 2. Scope

### In scope
- Per-feature detailed specs for every MVP feature listed in `README.md`.
- One-pager design outlines for every feature across roadmap Levels 1–4.
- Cross-cutting architecture documentation: system overview, data model, coding conventions.
- Architecture Decision Records (ADRs) for the major technology choices already made.
- An index (`docs/README.md`) explaining the structure and where to start.

### Out of scope
- Any application code (no scaffolding, no `src/` files).
- End-user documentation (the dashboard does not exist yet).
- Auto-generated API reference (nothing to generate from).
- Contributor scaffolding such as `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md` — these are deferred until the project is ready to accept contributions.
- `LICENSE` file creation (the README references one, but this spec does not include it).

## 3. Non-goals / Constraints

- **Language:** all documentation is in English, matching the existing `README.md`.
- **Depth:** tiered on purpose. MVP specs are detailed because they will drive imminent work. Level 1–4 one-pagers are intentionally shallow because those features are months-to-years away and detailed specs would rot before use.
- **No speculative engineering:** docs describe the current plan, not hypothetical alternatives. Trade-offs live in ADRs; specs commit to a direction.

## 4. Folder Structure

```
docs/
├── README.md                              # Index and reading order
├── architecture/
│   ├── overview.md                        # System diagram, RSC/SA boundaries, data flow
│   ├── data-model.md                      # Schema + evolution (auth, tags, workspaces)
│   └── conventions.md                     # File/folder patterns, naming, feature recipe
├── decisions/                             # ADRs, one per decision (MADR format)
│   ├── 0001-nextjs-app-router.md
│   ├── 0002-supabase-over-custom-backend.md
│   ├── 0003-shadcn-over-component-library.md
│   ├── 0004-server-actions-over-api-routes.md
│   └── 0005-zod-for-validation.md
└── specs/
    ├── mvp/                               # Detailed per-feature specs
    │   ├── 01-crud-applications.md
    │   ├── 02-status-pipeline.md
    │   ├── 03-filters-and-search.md
    │   ├── 04-stats-dashboard.md
    │   └── 05-rich-fields.md
    ├── level-1-quality-of-life.md         # One-pager grouping all L1 features
    ├── level-2-advanced-features.md       # One-pager for L2
    ├── level-3-ai-powered.md              # One-pager for L3
    └── level-4-product.md                 # One-pager for L4
```

Total files: **18** (1 index + 3 architecture + 5 ADRs + 5 MVP specs + 4 level one-pagers).

Note: the README lists 6 MVP bullets, but "Persistence in Postgres" is an implementation detail rather than a user-facing feature. It is covered in `architecture/data-model.md`, not as its own spec — hence 5 MVP specs, not 6.

## 5. Document Templates

### 5.1 MVP feature spec (~1–2 pages each)

Target length: 300–600 words. Each file follows this structure:

- **Goal** — what the feature does, one-sentence user-facing outcome.
- **User stories** — short "As a user, I want to..." list (2–5 items).
- **UI** — pages/components involved, layout described in words (no images).
- **Data flow** — client → Server Action → Supabase query → revalidation path.
- **Validation** — Zod schema shape, error cases.
- **Edge cases** — empty states, network failures, permission errors.
- **Out of scope** — what this spec intentionally does NOT cover.

### 5.2 Level 1–4 one-pager (~200–400 words each)

Target length: one screen's worth of reading. Structure:

- **Theme** — one paragraph: what ties these features together at this level.
- **Features** — for each feature in the level: 2–3 sentences on what and why, plus explicit dependencies (e.g., "requires auth from Level 1").
- **Open questions** — decisions that must be made before implementing any feature in this level.

### 5.3 ADR (~1 page each, MADR format)

- **Context** — the problem or decision being made, why it matters now.
- **Options considered** — 2–3 alternatives with a sentence each.
- **Decision** — what was chosen.
- **Consequences** — trade-offs accepted, what this closes off.

### 5.4 Architecture docs (free-form, 1–2 pages each)

- **`overview.md`** — high-level system diagram (Mermaid), request flow for a typical read and a typical write, where Server Components / Server Actions / Supabase client sit.
- **`data-model.md`** — current `applications` table schema, planned evolution (auth FK, tags table, workspaces table), ER diagram (Mermaid), migration approach.
- **`conventions.md`** — folder layout rationale, naming conventions (files, components, server actions, schemas), a step-by-step "how to add a new feature" recipe.

### 5.5 `docs/README.md` (index)

- One paragraph on what `docs/` contains.
- A suggested reading order for someone new to the project.
- A table mapping each doc to its audience (contributor, implementer, reviewer).

## 6. Content Source

Every doc draws content from the existing `README.md` as the source of truth. Where the README is ambiguous (e.g., "advanced analytics" in the Post-MVP list), the spec either picks a concrete interpretation and marks it as an assumption, or lists it as an open question in the relevant level one-pager — never leaves it vague.

## 7. Acceptance Criteria

The documentation set is complete when:

1. All 18 files listed in the folder structure exist and contain their full content (no placeholders, no TODOs).
2. Every MVP feature listed in `README.md` has a corresponding spec in `docs/specs/mvp/`.
3. Every roadmap feature in Levels 1–4 is mentioned by name in its level's one-pager.
4. Every cross-cutting doc (`overview.md`, `data-model.md`, `conventions.md`) references the relevant ADRs.
5. `docs/README.md` lists every file in the tree with a one-line description.
6. All files are valid Markdown and render correctly on GitHub.

## 8. Open Questions

None blocking. All decisions captured during brainstorming are committed in sections 2–6 above.

## 9. Next Step

Invoke the `writing-plans` skill to produce an implementation plan that sequences the creation of these 18 files.
