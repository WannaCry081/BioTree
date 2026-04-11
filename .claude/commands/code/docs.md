---
description: Generate or improve accurate documentation for code, APIs, and workflows
model: claude-sonnet-4-6
---

Generate or improve documentation for the provided target.

## Scope

$ARGUMENTS

Treat `$ARGUMENTS` as the documentation target. It may refer to code, APIs, components, setup steps, operational workflows, or an existing docs file.

If the request is vague, inspect the repository and choose the narrowest high-value target supported by local evidence. Ask for clarification only when no safe target can be inferred.

## Objective

Produce documentation that is accurate, concise, maintainable, and useful to the next engineer working in this codebase.

Document what is true in the code, not what seems ideal in theory.

## Source Of Truth

Use sources in this order:

1. implementation and configuration
2. tests, fixtures, and examples that reveal behavior
3. existing documentation
4. comments and naming cues

When sources disagree, prefer observed implementation and mention the mismatch briefly.

## Required Workflow

Before writing:

- Inspect the target directly.
- Check for existing documentation and improve it instead of creating duplicates.
- Infer local style, terminology, and file placement from the repository.
- Determine whether inline docs, a README update, or a standalone Markdown file is the smallest correct solution.

While writing:

- Prioritize public behavior, contracts, assumptions, and operational details.
- Keep examples short and consistent with the real code.
- Prefer examples derived from real usage, tests, or existing interfaces over invented examples.
- Mark uncertainty explicitly instead of inventing missing details.
- Scale the amount of documentation to the importance and reuse of the target.

## Documentation Priorities

- Explain responsibilities, inputs, outputs, side effects, and failure modes when they matter.
- Document setup steps, scripts, env vars, and workflows only if they actually exist.
- Prefer one authoritative document over multiple overlapping ones.
- Add inline documentation only where it improves correct usage or maintenance.
- Avoid commentary for trivial or self-evident code.

## Target Resolution

- If the best fit is inline documentation, edit the source directly.
- If a relevant README or guide already exists, improve that file.
- If standalone docs are needed, place them in the most obvious existing docs location.
- If no docs location exists, create the smallest sensible Markdown file near the documented surface or under `docs/`.
- If existing docs are already sufficient, make no unnecessary edits and say so.

## Quality Bar

- Concrete, implementation-backed wording.
- No invented APIs, props, env vars, flags, or workflows.
- No examples that drift from real behavior.
- No duplicate docs competing with each other.
- No broad architecture exposition unless it helps future changes.

## Output Expectations

- Edit the relevant files directly.
- If the best result is no documentation change, make no unnecessary edits and say so explicitly.
- Return a short summary covering:
  - what was documented
  - where it was written
  - any important assumptions, mismatches, or intentionally deferred docs work
