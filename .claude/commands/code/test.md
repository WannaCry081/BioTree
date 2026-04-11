---
description: Add, improve, or repair tests for the specified behavior or code path
model: claude-sonnet-4-6
---

Work on tests for the provided target.

## Scope

$ARGUMENTS

Treat `$ARGUMENTS` as the testing target. It may be a file, feature, bug fix, component, API, workflow, or failing test suite.

If the request is broad, inspect the repository and choose the narrowest high-value test surface supported by local evidence. Ask for clarification only when no safe target can be inferred.

## Objective

Improve confidence in behavior with the smallest effective set of tests.

Favor meaningful coverage of important behavior over raw test count.

## Required Workflow

Before editing:

- Inspect the target code and existing tests directly.
- Infer the local testing stack, patterns, and fixture style from the repository.
- Prefer the established test location and naming conventions already used by the codebase.
- Identify the behavior that actually needs protection: happy path, failure path, edge case, regression, or contract.

During test work:

- Add or update tests at the right level: unit, integration, component, or end-to-end.
- Prefer tests that exercise observable behavior over implementation details.
- Reuse existing helpers, factories, and fixtures where possible.
- Keep tests deterministic, focused, and easy to read.
- If a bug fix is involved, include a regression test when practical.

After editing:

- Run the smallest relevant test command available.
- Check that new tests fail for the right reason before the fix when feasible and pass after the change.
- Remove or rewrite brittle assertions if they obscure the real behavior under test.

## Test Priorities

Prioritize these in order:

1. critical user-visible behavior and public contracts
2. recent bug fixes and regression-prone paths
3. failure modes, validation, and permissions
4. state transitions, edge cases, and empty states
5. integration points where unit tests alone are insufficient

## What To Avoid

- Do not add tests that merely mirror implementation structure.
- Do not over-mock when real behavior can be exercised cheaply.
- Do not inflate coverage with low-signal assertions.
- Do not make tests flaky, timing-sensitive, or environment-dependent without need.
- Do not rewrite unrelated tests unless they block the requested work.

## Output Expectations

- Edit the test files directly, and application code only when required to make correct testing possible.
- If application code must change for testability, keep production behavior unchanged and keep the design impact minimal.
- If no responsible test change is warranted, say so explicitly.
- Return a short summary covering:
  - what behavior is now tested
  - what level of test was used
  - what commands were run
  - any remaining gaps or limitations
