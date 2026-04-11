---
description: Default work loop for planning, implementation, verification, and handoff
alwaysApply: true
---

# Compounding Development Cycle

Use a disciplined loop:

1. Clarify
2. Plan
3. Implement
4. Verify
5. Handoff or iterate

The point is not paperwork. The point is to prevent scope drift, shallow fixes, and broken handoffs.

## 1. Clarify

Enter this phase when scope, constraints, or success criteria are incomplete.

Required outputs:

- Clear problem statement
- In-scope and out-of-scope boundaries
- Constraints and assumptions
- Acceptance criteria that a reviewer can verify

Do not start coding while core requirements are still guesswork.

## 2. Plan

Produce a lightweight plan before non-trivial changes.

A good plan includes:

- What will change
- Why this approach fits the codebase
- Key files or areas likely to change
- Risks, migrations, or edge cases
- How success will be verified

The plan should be detailed enough that implementation does not invent scope on the fly.

## 3. Implement

Implement against the plan, not against a moving target.

Implementation rules:

- Solve the requested problem completely, but do not expand scope casually.
- Keep behavior changes explicit.
- Add or update tests in the same change when practical.
- If the plan turns out to be wrong, update the plan and continue from the revised version.

## 4. Verify

Verification is required before considering work complete.

Check these explicitly:

- Acceptance criteria are satisfied
- Changed behavior is covered by appropriate tests or manual validation
- Obvious regressions, edge cases, and failure paths were considered
- Relevant project rules were followed

If you cannot verify something, say so directly.

## 5. Handoff or Iterate

End each cycle with a concise handoff artifact:

- What changed
- How it was verified
- Remaining risks, assumptions, or follow-ups

If critical issues remain, start another cycle with those issues as the new scope.

## Severity Model for Review

Use these labels consistently:

- `Critical`: Must be fixed before the change is considered ready
- `Suggestion`: Credible improvement or moderate risk worth addressing soon, but not a release blocker
- `Nice to have`: Optional improvement with low immediate risk

Do not hide critical issues inside vague feedback.
When no issue rises above `Nice to have`, say so explicitly instead of manufacturing severity.

## When to Skip Formal Planning

A short or implicit plan is acceptable for very small, low-risk changes if all of the following are true:

- Scope is obvious
- The change is localized
- Verification is straightforward
- There is little risk of collateral damage

Even then, still clarify the goal, verify the result, and provide a clean handoff.
