# Project Rules

Rules in `.claude/rules/` provide persistent guidance for Claude sessions in this repository.
Each rule is a Markdown file with YAML frontmatter.

## Goals

- Keep guidance accurate, specific, and easy to apply during real work.
- Prefer rules that are testable in review over vague style preferences.
- Scope framework-specific advice carefully; do not pretend all projects use the same stack.
- Keep rules small enough to scan, but complete enough to prevent common mistakes.

## Rule Set

| Rule | Scope | Purpose |
|------|-------|---------|
| `compounding-dev-cycle.md` | Always | Defines the default Plan -> Implement -> Verify -> Handoff loop |
| `core-standards.md` | Always | Baseline standards for correctness, maintainability, and clarity |
| `security-and-secrets.md` | Always | Protects credentials, sensitive data, and common trust boundaries |
| `typescript.md` | `**/*.ts`, `**/*.tsx` | Type safety, module boundaries, and API design |
| `react.md` | `**/*.tsx` | Component design, accessibility, state boundaries, and rendering discipline |
| `api-routes.md` | `**/api/**/*.ts`, `**/api/**/*.tsx` | Validation, auth, response contracts, and server-side safety |
| `testing.md` | `**/*.test.*`, `**/*.spec.*` | Shared testing standards for all test layers |
| `e2e-tests.md` | `**/*.spec.ts`, `**/*.spec.tsx` | E2E-specific selector, waiting, isolation, and reliability rules |

## Authoring Rules

- Use `alwaysApply: true` only for rules that are safe in nearly every session.
- Prefer scoped `globs` for framework- or file-type-specific guidance.
- Write rules as defaults and decision criteria, not as inflexible laws with no context.
- Prefer "when X, do Y" wording over generic advice like "write better code."
- Include examples only when they sharpen interpretation or reduce ambiguity.
- Remove or update rules that depend on tools, agents, or frameworks that are not actually present.
- Avoid overlapping rules that repeat the same instruction at different levels unless one clearly narrows or refines the other.
- Prefer fewer high-signal rules over a long rule set with partial duplication.

## Frontmatter

```yaml
---
description: Short summary of the rule
globs:
  - "**/*.ts"
  - "**/*.tsx"
alwaysApply: false
---
```

## Quality Bar

A strong rule should meet all of these:

- Accurate for the repo and its likely usage
- Actionable during implementation and review
- Narrow enough to avoid contradictory advice
- Stable enough not to age badly within a few months
- Worth the model attention it consumes
- Clearly scoped enough that it does not silently apply outside its intended context
