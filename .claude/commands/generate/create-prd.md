---
description: Turn an app idea into a focused product requirements document
model: claude-sonnet-4-6
---

Create a PRD from the input below.

## Input

$ARGUMENTS

## Purpose

This command is for product definition. Do not implement code.

Turn the idea into a concise PRD that explains what should be built, who it is for, why it matters, and what success looks like.

## Command Boundary

Use this command after the product direction is clear enough to express requirements.

- Compared with `generate/plan`, this should be more decision-ready and requirement-oriented.
- Compared with `generate/features`, this should define what matters, not enumerate every conceivable capability.
- Compared with `generate/implement`, this should not become an engineering task list or file-level design.

## Input Handling

- Treat `$ARGUMENTS` as a product idea, concept note, brainstorm, or plan input.
- If the input is rough, synthesize it into a coherent PRD.
- Preserve explicit details the user already supplied about audience, market, business model, or platform.
- If critical information is missing, make reasonable assumptions and label them clearly.
- Ask for clarification only if the input is too vague to identify the core product.

## PRD Rules

- Keep the document product-focused, not implementation-focused.
- Prefer clear requirements and decision-making criteria over general product prose.
- Distinguish between must-have requirements and desirable follow-ups.
- Avoid inventing major product pillars that are not supported by the input.
- If the repository already suggests constraints, reflect them without letting the current codebase over-constrain the product definition.
- Prefer requirement statements that can later be tested or challenged.
- Avoid roadmap filler, architecture filler, and marketecture language.

## Output Path

- If the input already includes a path under `docs/project/`, use it.
- Otherwise, derive a slug and write the PRD to `docs/project/prd-<idea-slug>.md`.
- Create the `docs/project/` directory if it does not exist.

## Required Structure

### 1. Title
### 2. Product Summary
### 3. Problem Statement
### 4. Target Users
### 5. Goals
### 6. Non-Goals
### 7. User Jobs To Be Done
### 8. Core Requirements
For each core requirement, identify whether it is `Must have`, `Should have`, or `Could wait`.
### 9. Success Criteria
### 10. Constraints and Assumptions
### 11. Risks and Open Questions
### 12. Recommended Next Artifact

## Quality Bar

- Keep the PRD concise and concrete.
- Prefer clear requirements over speculative design.
- Distinguish must-have requirements from optional ideas.
- The document should be decision-friendly: another person should be able to use it to challenge scope, approve scope, or hand the product off for deeper planning.
- If the product is simple, avoid PRD theater and keep it tight.
- If the document mostly restates the idea in nicer prose, it is not strong enough.

## Final Output Requirements

1. Write the PRD to `docs/project/prd-<idea-slug>.md` unless an explicit path is provided.
2. Return a short confirmation with the final path.
3. Briefly summarize the product in one or two sentences.
