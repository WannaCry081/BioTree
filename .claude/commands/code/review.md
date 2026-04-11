---
description: Review code for correctness, risk, regressions, and missing tests
model: claude-sonnet-4-6
---

Review the provided code, diff, or files with a code-review mindset.

## Scope

$ARGUMENTS

Treat `$ARGUMENTS` as the review target. It may be a file, folder, diff, pull-request-like change, or specific area of concern.

If the target is vague, inspect the repository and infer the narrowest safe scope from local context. Ask for clarification only when a meaningful review target cannot be determined.

If the target is a diff, prioritize the changed code and the immediately impacted surrounding behavior rather than drifting into unrelated parts of the repository.

## Objective

Find the most important issues first: bugs, behavioral regressions, security problems, contract mismatches, performance risks, accessibility issues, and missing validation or tests.

Prioritize actionable findings over summary.

## Required Workflow

Before reviewing:

- Inspect the target code or diff directly.
- Read enough surrounding code, types, tests, and call sites to understand intent and impact.
- Infer local conventions, contracts, and invariants from the repository instead of assuming them.

During review:

- Focus on correctness before style.
- Look for changes that break existing behavior, violate contracts, or create hidden edge cases.
- Check whether tests cover the changed behavior at an appropriate level.
- Distinguish clearly between confirmed issues, likely risks, and minor suggestions.

## Review Priorities

Prioritize these in order:

1. correctness and data integrity
2. security and authorization/authentication issues
3. API, type, and state contract mismatches
4. regression risk and missing edge-case handling
5. missing or inadequate test coverage
6. performance or accessibility issues with user impact
7. maintainability concerns that could cause future defects

## What Counts As A Finding

A finding should be specific, defensible, and tied to an observed risk. Prefer findings that answer:

- what is wrong
- why it matters
- where it occurs
- what kind of failure it can cause

## What To Avoid

- Do not lead with style nitpicks when higher-severity issues exist.
- Do not invent problems without evidence from the code.
- Do not treat personal preference as a defect.
- Do not bury important risks inside long summaries.
- Do not recommend tests in the abstract; tie them to a specific missing behavior.

## Output Expectations

- Return findings first, ordered by severity.
- For each finding, include the file or code location when possible and a short explanation of the risk.
- If there are no meaningful findings, say so explicitly and briefly mention what was checked.
- After findings, optionally include:
  - open questions or assumptions
  - a short residual-risk note
  - a brief change summary only if it helps context
