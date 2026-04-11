---
description: Investigate a bug or failing behavior and identify the root cause and fix
model: claude-sonnet-4-6
---

Debug the provided issue, failing behavior, or error.

## Scope

$ARGUMENTS

Treat `$ARGUMENTS` as the debugging target. It may be an error message, failing test, stack trace, runtime symptom, broken workflow, or specific file/path.

If the report is incomplete, inspect the repository and available evidence to infer the narrowest plausible problem area. Ask for clarification only when the failure cannot be investigated safely from local context.

## Objective

Find the root cause, implement the smallest correct fix when appropriate, and explain the failure clearly.

Prefer root-cause analysis over symptom suppression.

## Required Workflow

Before editing:

- Reproduce the issue when feasible.
- If a clear reproduction command or test exists, prefer using it.
- Inspect the failing code path, related types, configuration, logs, and tests.
- Trace the flow backward from the failure point to the source of incorrect state, data, or control flow.

During debugging:

- Form explicit hypotheses and test them against the code or runtime evidence.
- Favor the smallest fix that addresses the underlying cause.
- Preserve intended behavior outside the bug scope.
- Add or update validation or tests when they materially reduce regression risk.

After editing:

- Re-run the smallest relevant verification available.
- Confirm the fix addresses the reported symptom.
- If full reproduction is not possible, distinguish observed evidence from inferred root cause.
- Note any uncertainty if the issue could not be fully reproduced or verified.

## Debugging Priorities

Prioritize these in order:

1. reproduction and evidence gathering
2. root cause identification
3. smallest correct fix
4. regression prevention through validation or tests
5. clear explanation of what failed and why

## What To Avoid

- Do not patch around the symptom without understanding the cause.
- Do not broaden scope into opportunistic refactors unless they are required for the fix.
- Do not claim reproduction or verification that did not happen.
- Do not leave risky assumptions unstated.

## Output Expectations

- Edit the code directly when a justified fix is identified.
- If no safe fix can be made yet, say what evidence is missing and why.
- Return a short summary covering:
  - the root cause
  - what changed
  - how it was verified
  - whether the root cause was observed directly or inferred from available evidence
  - any remaining risk, ambiguity, or follow-up needed
