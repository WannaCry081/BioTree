---
description: Break an app idea or product plan into a feature set with MVP and later priorities
model: claude-sonnet-4-6
---

Turn the input below into a structured feature breakdown.

## Input

$ARGUMENTS

## Purpose

This command is for feature planning only. Do not implement code, edit application files outside the feature artifact, or run build/test commands.

Your job is to identify the features needed to make the idea work, organize them by priority, and show which features belong in MVP versus later phases.

## Command Boundary

Use this command when the main question is "what capabilities should exist and which matter first?"

- Compared with `generate/plan`, this should spend less space on product narrative.
- Compared with `generate/create-prd`, this should be more capability-oriented and less requirement-oriented.
- Compared with `generate/phases`, this should focus on what features exist, not release milestones.
- Compared with `generate/implement`, this should not describe file edits, endpoints, schemas, or engineering steps.

## Input Handling

- The input may be a raw app idea, a product concept, brainstorming notes, or an existing plan.
- If the input is broad, synthesize it into a coherent feature set.
- If assumptions are required, state them clearly.
- Ask for clarification only if the input is too vague to infer a plausible product.
- Preserve explicit user intent about audience, platform, or monetization when those details are provided.

## Discovery Rules

Before writing the feature plan:

- Inspect the repository only when it helps align the feature set with the current project context.
- Read local planning rules when they materially affect the output.
- Reuse observed product or technical constraints if this repo already contains related work.

## Feature Planning Rules

- Think in terms of user-visible capabilities, not implementation tasks.
- Distinguish clearly between core features, supporting features, and future enhancements.
- Prefer fewer, better-defined features over bloated lists.
- Group related features when it improves clarity.
- Make MVP boundaries explicit.
- Note feature dependencies when they affect delivery order.
- Merge overlapping ideas into a single stronger feature instead of listing thin variants.
- Avoid inventing admin, analytics, AI, social, or collaboration features unless the idea actually calls for them.
- If two features cannot be explained with meaningfully different user value, merge them.
- Prefer features with clear observable outcomes over internal platform work unless the latter is required to ship safely.

## Output Path

Interpret `$ARGUMENTS` as an idea, existing plan, or optional explicit path.

- If the input already includes a path under `docs/project/`, use it.
- Otherwise, derive a slug and write the feature plan to `docs/project/features-<idea-slug>.md`.
- Create the `docs/project/` directory if it does not exist.

## Required Structure

Include all sections below.

### 1. Title

- Clear app or feature-set name

### 2. Product Context

- One short summary of the app or idea

### 3. Feature Strategy

- What makes a feature core versus optional
- How MVP is being defined
- What tradeoffs are being made to keep scope realistic

### 4. MVP Features

For each MVP feature include:

- feature name
- purpose
- primary user value
- important notes or constraints
- suggested priority: P0 or P1

### 5. Supporting Features

- Features that materially improve usability, trust, onboarding, admin control, or operations
- Explain why they matter
- Mark which supporting features are likely needed soon after launch

### 6. Future Features

- Features intentionally deferred beyond MVP
- Include why they are deferred

### 7. Feature Dependencies

- Which features unlock or depend on others
- Which features can be built in parallel

### 8. Priority Order

- Recommended order to design or build the features
- Short reason for the ordering

### 9. Risks and Gaps

- Missing capabilities, over-scoped ideas, or unclear areas
- What should be validated before building

### 10. Suggested Feature Groups

- Group features into a small number of coherent product areas when useful
- If grouping adds no value, say `Not needed`

### 11. Recommended Next Step

- Suggest the best next document to generate
- Use command names when helpful, such as `generate/create-prd`, `generate/phases`, or `generate/implement`

## Quality Bar

- The feature list should feel product-minded, not like a random brainstorm dump.
- Each feature should have a clear reason to exist.
- MVP should be believable and not overloaded.
- Keep the output concise when the idea is small and structured when the idea is large.
- A reader should be able to tell what to build first without guessing.
- If the list reads like backlog inflation, reduce and consolidate it.

## Final Output Requirements

1. Write the feature breakdown to `docs/project/features-<idea-slug>.md` unless an explicit path is provided.
2. Return a short confirmation with the final path.
3. Briefly state how many MVP, supporting, and future features were identified.
