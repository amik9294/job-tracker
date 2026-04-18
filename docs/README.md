# Job Tracker — Documentation

This folder contains the pre-implementation design and planning documentation for the Job Tracker project. It describes what will be built, how, and why — before any application code exists.

## Structure

| Path | Purpose | Audience |
|---|---|---|
| `architecture/overview.md` | System diagram, RSC/Server Action boundaries, request flow | Implementers, reviewers |
| `architecture/data-model.md` | Schema and its planned evolution | Implementers, reviewers |
| `architecture/conventions.md` | File/folder patterns and feature recipe | Implementers |
| `decisions/` | Architecture Decision Records (ADRs) | Reviewers, future contributors |
| `specs/mvp/` | Detailed per-feature specs for the MVP | Implementers |
| `specs/level-1-quality-of-life.md` | One-pager for Level 1 roadmap features | Planners |
| `specs/level-2-advanced-features.md` | One-pager for Level 2 | Planners |
| `specs/level-3-ai-powered.md` | One-pager for Level 3 | Planners |
| `specs/level-4-product.md` | One-pager for Level 4 | Planners |

## Suggested reading order

1. Start with `../README.md` for project overview.
2. Read `architecture/overview.md` to understand the system shape.
3. Read `architecture/data-model.md` for the schema.
4. Skim `decisions/` to understand the technology choices.
5. Pick an MVP spec in `specs/mvp/` when you're ready to implement.
6. Reference the level one-pagers for post-MVP planning.

## Conventions

- All docs are in English.
- MVP specs follow a fixed template (Goal, User stories, UI, Data flow, Validation, Edge cases, Out of scope).
- ADRs follow the MADR format (Context, Options, Decision, Consequences).
- Diagrams use Mermaid.
