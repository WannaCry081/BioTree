---
description: React component patterns with emphasis on accessibility and state discipline
globs: "**/*.tsx"
alwaysApply: false
---

# React

## Scope

Apply this rule only to React component code. If the project does not use React Server Components, ignore RSC-specific guidance.

## Component Design

- Components should have a clear job: render UI, coordinate state, or bridge to a boundary.
- Split components when they mix unrelated concerns or become hard to review.
- Prefer composition over prop proliferation.
- Avoid deeply nested prop drilling when composition, context, or a state boundary would express intent better.

## State

- Keep state as local as possible, but no closer than correctness allows.
- Derive values during render when they can be computed from props/state cheaply and deterministically.
- Use effects only for synchronization with external systems, not to emulate ordinary data flow.
- Treat server state, form state, and ephemeral UI state as different concerns.

## Rendering Discipline

- Optimize only after identifying a real render or interaction problem.
- Do not add `useMemo`, `useCallback`, or `memo` by default; use them when they protect a measured hotspot or a clearly expensive path.
- Avoid unstable object or function identities only when they materially affect behavior or performance.
- Keep expensive work out of render paths when it can be precomputed, deferred, or moved to a better boundary.

## Accessibility

- Prefer semantic HTML before ARIA.
- Every interactive control must have an accessible name.
- Form inputs need associated labels, clear errors, and keyboard-usable flows.
- Use buttons for actions and links for navigation.
- Preserve visible focus states and keyboard navigation.

## Data and Boundaries

- Fetch or prepare data at the highest level that keeps dependencies clear and avoids redundant work.
- If using server components, prefer them for non-interactive UI and keep client components focused on interactivity.
- Keep presentation components free of transport-specific knowledge when possible.

## Testing Hooks

- Prefer accessible queries in tests.
- Add `data-testid` only when semantic queries are insufficient or unstable.
