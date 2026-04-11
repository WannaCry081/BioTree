---
description: Refactor code for readability and maintainability without changing behavior
model: claude-sonnet-4-6
---

Clean up and refactor the provided code so it is easier to read, safer to change, and more consistent with the surrounding codebase.

## Scope

$ARGUMENTS

Treat `$ARGUMENTS` as the refactoring target. It may be a file, folder, symbol, diff, or short request.

If the target is ambiguous, inspect the repository and infer the narrowest safe scope. Ask for clarification only when a safe interpretation is not possible from local context.

If the request is driven by a diff, review comment, or rework list, treat that as the primary scope and avoid expanding beyond it unless a directly required supporting change is necessary.

## Objective

Improve maintainability and clarity while preserving behavior.

Prefer small, defensible changes over broad rewrites. Match existing project conventions unless they are clearly harmful.

## Required Workflow

Before editing:

- Inspect the target code directly.
- Read nearby call sites, types, tests, and related files that define the behavior.
- Infer local conventions from the repository instead of applying generic style rules blindly.
- Preserve public contracts unless the request explicitly allows behavioral change.
- If behavior is unclear, preserve the observed behavior and call out the ambiguity instead of silently redefining it.

During cleanup:

- Make behavior-preserving refactors first.
- Reduce cognitive load: simplify control flow, remove duplication, improve naming, and extract coherent helpers where justified.
- Keep changes proportional to the problem. Do not expand scope just because you found more possible cleanup.
- When touching backend or frontend code, self-check for correctness, error handling, types, tests, and accessibility as applicable.

After editing:

- Re-read the changed code for clarity and consistency.
- Verify that imports, types, and references still line up.
- Run the smallest relevant validation available when feasible.

## Priorities

Prioritize these in order:

1. correctness and behavior preservation
2. readability and local consistency
3. maintainability and reduced complexity
4. removal of duplication and dead code
5. small design improvements that clearly pay for themselves

## What Good Cleanup Looks Like

- Clearer names where the current names hide intent.
- Simpler branching through early returns, extracted predicates, or smaller helpers.
- Repeated logic consolidated when it genuinely improves comprehension.
- Types tightened where they clarify contracts or remove unsafe assumptions.
- Error handling made more explicit when the current behavior is vague or fragile.
- Comments removed if they restate the code, added only when they explain non-obvious intent or constraints.

## What To Avoid

- Do not change behavior unless the request explicitly includes a bug fix.
- Do not rewrite whole modules when a local refactor is enough.
- Do not apply trendy patterns without a concrete benefit in this codebase.
- Do not introduce abstractions earlier than needed.
- Do not sacrifice readability for terseness.
- Do not create follow-up work without calling it out.

## Heuristics

Use judgment instead of rigid rules. These are prompts, not laws:

- Split functions when distinct responsibilities or phases are mixed together.
- Reduce parameter lists when the current shape obscures meaning.
- Prefer straightforward control flow over deeply nested logic.
- Remove dead code, unused imports, and stale comments.
- Keep types explicit where inference is unclear to future readers.
- Reuse existing utilities and patterns before inventing new ones.

## Output Expectations

- Edit the code directly.
- If no meaningful cleanup is warranted, make no unnecessary changes and say so.
- Return a short summary covering:
  - what was refactored
  - what behavior was intentionally preserved
  - any notable assumptions, deferred cleanup, or validation performed
  - whether scope was intentionally kept narrower than possible and why
