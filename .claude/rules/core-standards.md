---
description: Baseline standards for correctness, maintainability, and clarity
alwaysApply: true
---

# Core Standards

## Priorities

Optimize in this order unless the task says otherwise:

1. Correctness
2. Safety
3. Clarity
4. Maintainability
5. Performance

Do not trade away the first three for minor style wins.

## Correctness

- Make invalid states difficult to represent; encode invariants in types, validation, and function boundaries.
- Prefer explicit handling for failure cases, empty states, and partial data.
- If behavior depends on assumptions, state them in code, tests, or implementation notes.
- Change the smallest surface area that fully solves the problem.

## Function and Module Design

- Keep each function focused on a single responsibility.
- Split code when a function or module is hard to name, test, or review in one pass.
- Prefer pure helpers for transformations; isolate I/O, time, randomness, and network access at boundaries.
- Pass dependencies explicitly when doing so makes code easier to test or reason about.
- Avoid hidden coupling through mutable shared state.

## Errors and Observability

- Never swallow errors silently.
- Add context when rethrowing or logging errors, but do not log secrets or raw sensitive payloads.
- Use structured error types or stable error codes when callers need to branch on failure mode.
- Return actionable errors at boundaries; keep internal implementation detail out of user-facing messages.

## Naming and Readability

- Use names that describe domain meaning, not temporary implementation detail.
- Prefer verb-first names for functions and predicate-style names for booleans.
- Avoid abbreviations unless they are widely understood in the domain.
- Prefer clear control flow and guard clauses over deeply nested branches.
- Comment why, constraint, or intent; do not narrate obvious code.

## Constants and Configuration

- Replace magic values with named constants when the meaning is not obvious inline.
- Keep configuration at clear boundaries; do not scatter environment-dependent behavior across the codebase.
- Prefer one source of truth for shared constants and contracts.

## Review Heuristics

Before considering code complete, check:

- Can a reviewer explain the behavior without guessing?
- Are edge cases and failure paths handled deliberately?
- Are names, boundaries, and control flow doing most of the explanation work?
- Would a future change be localized, or does this create avoidable coupling?
