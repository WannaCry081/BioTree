---
description: End-to-end test patterns for stable, user-centric automation
globs:
  - "**/*.spec.ts"
  - "**/*.spec.tsx"
alwaysApply: false
---

# E2E Tests

## Scope

Use this rule for browser or full-stack end-to-end tests. If the project uses Playwright, the waiting guidance below applies directly.

## Selectors

- Prefer selectors that reflect user-visible semantics: role, label, text, placeholder, alt text.
- Add `data-testid` only when semantic selectors are insufficient or too brittle for the workflow.
- Avoid deep CSS selectors, DOM-order selectors, and layout-coupled selectors.

## Waiting and Timing

- Rely on built-in auto-waiting where the framework provides it.
- Wait for meaningful states, not arbitrary time.
- Do not use fixed sleeps except as a last-resort diagnostic aid that is removed before merge.
- Synchronize on UI state, navigation state, or network behavior that actually defines readiness.

## Test Design

- Each test must be runnable in isolation and in parallel unless there is a documented reason otherwise.
- Seed, reset, or namespace test data so tests do not interfere with one another.
- Assert user-observable outcomes, not implementation detail.
- Keep each test focused on one scenario and one primary failure reason.

## Reliability

- Eliminate flakiness as product debt, not as an acceptable cost of testing.
- Capture trace, screenshot, or video artifacts on failure when supported.
- Avoid hidden dependencies on local machine timing, timezone, viewport, or existing account state.
- Make retries a debugging aid, not the primary stability strategy.

## Abstractions

- Extract helpers for repeated workflows when duplication hurts readability.
- Do not build a heavy page object layer unless it clearly improves maintenance for the suite.
