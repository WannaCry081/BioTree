---
description: Turn an app idea, plan, or PRD into phased delivery milestones
model: claude-sonnet-4-6
---

Create a phased rollout plan from the input below.

## Input

$ARGUMENTS

## Purpose

This command is for release and sequencing planning. Do not implement code.

Your job is to organize the work into practical delivery phases such as MVP, expansion, and scale.

## Command Boundary

Use this command when the feature set or product direction is already mostly known and the open question is sequencing.

- Compared with `generate/plan`, this should spend less space defining the product itself.
- Compared with `generate/features`, this should group work into milestones rather than enumerating every capability.
- Compared with `generate/implement`, this should stay at phase and outcome level, not task and file level.

## Input Handling

- The input may be a raw idea, a plan, a PRD, or a feature breakdown.
- If the input is broad, synthesize it into a realistic phased rollout.
- Preserve explicit sequencing constraints the user already provided.
- Ask for clarification only if the product direction is too vague to infer a sensible rollout.

## Phase Planning Rules

- Make each phase meaningfully different in scope and business value.
- Keep Phase 1 focused on a shippable outcome, not internal completeness.
- Defer high-risk or low-learning features unless they are essential to the product's core loop.
- Call out cross-phase dependencies when they affect sequencing.
- Prefer 3 phases by default; use more only if the product clearly needs them.
- Give each phase an explicit outcome and reason for existing.
- Do not spread tightly coupled MVP work across phases just to make the rollout look balanced.

## Output Path

- If the input already includes a path under `docs/project/`, use it.
- Otherwise, derive a slug and write the phased plan to `docs/project/phases-<idea-slug>.md`.
- Create the `docs/project/` directory if it does not exist.

## Required Structure

### 1. Title
### 2. Product Context
### 3. Phase Strategy
### 4. Phase 1: MVP
For each phase include goals, included scope, excluded scope, exit condition, and what is learned or de-risked by completing it.
### 5. Phase 2: Expansion
### 6. Phase 3: Polish / Scale
### 7. Dependencies Across Phases
### 8. Risks and Scope Creep Warnings
### 9. Recommended Immediate Next Step

## Quality Bar

- Make each phase meaningfully different.
- Keep MVP realistic and shippable.
- Explain what is intentionally deferred.
- The rollout should reduce risk in sequence, not just distribute features arbitrarily.
- A reader should understand why each phase exists.
- If the same plan would make sense in almost any startup, it is too generic.

## Final Output Requirements

1. Write the phased plan to `docs/project/phases-<idea-slug>.md` unless an explicit path is provided.
2. Return a short confirmation with the final path.
3. Briefly state what Phase 1 optimizes for.
