# ADR 0003: Use shadcn/ui instead of a component library

**Status:** Accepted
**Date:** 2026-04-17

## Context

The project needs accessible, good-looking UI components (buttons, inputs, dialogs, tables) without spending time on primitives. Options split into two camps: install a library and customize it, or copy components into the repo.

## Options considered

- **shadcn/ui** — copy-paste components backed by Radix primitives and Tailwind.
- **Material UI (MUI)** — mature, themable, but its visual identity is strong and hard to escape.
- **Chakra UI** — good DX, but adds a runtime styling layer on top of Tailwind.
- **Build our own on top of Radix** — maximum control, most work.

## Decision

Use **shadcn/ui**.

## Consequences

- Components are part of the repo, editable directly.
- No runtime dependency on the component library — upgrades are explicit copy-paste.
- Works naturally with Tailwind (already in the stack).
- Accessibility is handled by Radix primitives underneath.
- Visual identity is neutral and easy to theme.
- We own the code, which means we also own the bugs; there is no "upgrade the library" path for fixes.
