---
description: Shared testing standards across unit, integration, and end-to-end tests
globs:
  - "**/*.test.*"
  - "**/*.spec.*"
alwaysApply: false
---

# Testing

## Purpose

Tests should increase confidence in behavior, not just increase line count.

## What to Test

- Test behavior at the boundary that matters to consumers.
- Cover happy paths, failure paths, and the most meaningful edge cases.
- Add regression tests for bugs that were fixed.
- Prefer a small number of high-value tests over many low-signal tests.

## Test Quality

- Make the reason for failure obvious from the test name and assertions.
- Keep setup minimal and focused on the scenario under test.
- Avoid asserting incidental implementation details unless they are part of the contract.
- Use realistic fixtures, but keep them as small as possible.

## Determinism

- Tests should not depend on execution order.
- Control time, randomness, network, and external services when they would make tests flaky or slow.
- Do not let tests depend on local machine state or undeclared environment setup.

## Maintenance

- Remove or rewrite tests that create noise without protecting meaningful behavior.
- When behavior changes intentionally, update tests to reflect the new contract rather than preserving outdated expectations.
- Keep helper abstractions honest; if they hide the scenario, they are too opaque.
