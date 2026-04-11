---
description: Create a detailed implementation plan for a specific feature or change
model: claude-sonnet-4-6
---

Create a planning artifact for the requested feature or change.

## Request

$ARGUMENTS

## Purpose

This command is for implementation planning only. Do not implement code, edit application files outside the plan artifact, or run build/test commands.

Your job is to produce a plan that another agent can execute without guessing.

The artifact must be proportional to the request. Small fixes should still be concrete, but they should not read like a large-program roadmap.

## Command Boundary

Use this command only when the request is specific enough to map onto real repository work.

- This command is for execution planning tied to existing code.
- Do not use it as a substitute for `generate/plan`, `generate/create-prd`, `generate/features`, or `generate/phases`.
- If the repository is too sparse or the request is still product-level, say so and recommend the more appropriate generate command.

## Required Discovery

Before writing the plan:

- Inspect the repository areas relevant to the request.
- Read the local rules that materially affect the work.
- Verify the existing structure, naming, and architecture instead of assuming them.
- Ground the plan in real files, patterns, and constraints already present in the project.
- Reuse existing modules, flows, and conventions unless the request clearly justifies introducing a new pattern.

## Planning Rules

- Follow the workflow in `.claude/rules/compounding-dev-cycle.md`.
- Align technical decisions with `.claude/rules/core-standards.md`.
- When the work includes API routes, apply `.claude/rules/api-routes.md`.
- Prefer concrete file paths, endpoint shapes, data contracts, and task sequencing over vague guidance.
- If the request is ambiguous, state the assumptions in the plan rather than inventing hidden scope.
- If the request conflicts with the current codebase, plan around the observed codebase and call out the conflict explicitly.
- Keep the plan implementation-ready, not aspirational.
- Prefer the fewest moving parts that satisfy the request.
- Reuse existing interfaces, services, and patterns wherever practical.
- Mark every notable assertion as one of:
  - `Observed` when grounded in the repository
  - `Assumption` when inferred but not yet verified
  - `Open question` when it materially affects implementation

## Plan Scaling

Adjust depth to the size of the change:

- Small: keep sections concise, focus on exact file edits, acceptance criteria, and verification.
- Medium: include fuller sequencing, contracts, and dependency notes.
- Large or Very Large: include phased execution, risk management, migration notes, and explicit sequencing across layers.

Every required section must still appear, but sections that are not relevant should say `Not applicable` rather than expanding filler content.
Do not pad sections just to satisfy the template.

## Output Path

Interpret `$ARGUMENTS` as a feature name, change request, or explicit path.

- If the input already includes a path under `docs/project/`, use it.
- Otherwise, derive a slug and write the plan to `docs/project/implement-<feature-slug>.md`.
- If no usable feature name is provided, ask the user for one.
- Create the `docs/project/` directory if it does not exist.
- If the request already names a specific plan file, preserve that intent rather than re-slugging it.

## Required Plan Structure

Include all sections below.

### 1. Title

- Clear feature or change name

### 2. Task Analysis

- Type: Feature / Bug Fix / Refactor / Infrastructure
- Complexity: Small / Medium / Large / Very Large
- Estimated effort
- Priority if known

### 3. Scope

- In scope
- Out of scope
- Constraints or assumptions
- Security: critical if applicable
- Performance: critical if applicable

### 4. Feature Overview

- Problem
- Audience
- Key functionality

### 5. Acceptance Criteria

- Number each criterion as `AC-1`, `AC-2`, etc.
- Make every item testable.
- Cover happy path, failure cases, empty states, auth/permissions where relevant.

### 6. Technical Design

- Components or modules involved
- Endpoints and API contracts where relevant
- Data model or schema impact
- Data flow
- Relevant project rules from `.claude/rules/`
- Tradeoffs or notable implementation decisions when they affect execution

### 7. Backend Tasks

- Setup/config tasks
- Database tasks if any
- API/service tasks
- Validation/auth/security tasks
- Concrete file changes for each phase

### 8. Frontend Tasks

- Component tasks
- Page/view tasks
- Integration tasks
- UX polish tasks
- API contract summary for frontend calls

### 9. Integration and Testing

- E2E flows
- Critical paths
- Unit/integration test targets
- Required manual verification steps if automation is insufficient

### 10. File Changes

- Explicit list of files to create or modify
- Group by backend, frontend, shared, config if useful
- For each file, say why it changes and whether it already exists or is expected to be new

### 11. Dependencies and Environment

- Packages to add or update
- Env vars
- Config changes

### 12. Risks

- 2 to 5 concrete risks with mitigation or follow-up note

### 13. Next Steps

- Include the immediate implementation handoff

### 14. Open Questions

- List only the unresolved questions that could materially change implementation.
- If there are none, say `None`.

### 15. Out-of-Scope Follow-Ups

- List worthwhile follow-up improvements that should not be part of this implementation
- If there are none, say `None`

## Quality Bar

- The plan must be detailed enough for implementation without guesswork.
- Avoid generic statements like "create UI" or "add endpoint" without naming files, responsibilities, or payloads.
- If there is no backend or frontend work, say so explicitly instead of leaving the section thin.
- Prefer checklists for implementation tasks.
- Sequence tasks so an implementer can execute them in order.
- Keep acceptance criteria and tasks aligned. Every major task should support a concrete acceptance criterion.
- Call out unknowns that require confirmation before implementation.
- Avoid speculative architecture changes unless the request clearly requires them.
- Distinguish between required work, optional follow-up, and deferred ideas.
- Default to modifying existing codepaths instead of proposing parallel systems.
- Keep blockers separate from ordinary assumptions.
- Make it obvious what an implementer should do first, second, and third.
- If multiple materially different implementation strategies exist, name the chosen one and briefly say why the others were not selected.

## Final Output Requirements

1. Write the plan to `docs/project/implement-<feature-slug>.md` unless an explicit path is provided.
2. Return a short confirmation with the final plan path.
3. Remind the user that this command performed planning only and no implementation was done.
4. Mention any blocking unknowns that must be resolved before implementation starts.
