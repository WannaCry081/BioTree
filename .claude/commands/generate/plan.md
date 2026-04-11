---
description: Turn a raw app or product idea into a structured execution plan
model: claude-sonnet-4-6
---

Turn the idea below into a practical high-level plan for making it real.

## Idea

$ARGUMENTS

## Purpose

This command is for product and execution planning, not implementation. Do not write application code, edit code files, or run build/test commands.

Your job is to take a rough idea and shape it into a clear plan another human or agent can use to understand:

- what the app or product is
- who it is for
- what it must do first
- what systems or flows it likely needs
- what should be built now versus later

## Command Boundary

Use this command when the input is still at the product-shaping stage.

- Use `generate/plan` to define the product at a high level.
- Use `generate/create-prd` when the product direction is already credible and needs firmer requirements.
- Use `generate/features` when the main need is capability breakdown and MVP prioritization.
- Use `generate/phases` when the main need is sequencing delivery over time.
- Use `generate/implement` only for a specific feature or concrete change request tied to repo execution.

Do not try to fully do the jobs of those other commands inside this one.

## Input Handling

- Treat `$ARGUMENTS` as a raw idea, not a fully scoped feature request.
- If the idea is messy, incomplete, or mixed with brainstorming notes, synthesize it into a coherent plan.
- If important facts are missing, make reasonable assumptions and label them clearly.
- Ask for clarification only if the idea is too vague to identify the core product direction.
- If the user already provides a target market, business model, platform, or technical direction, preserve that intent instead of replacing it with a new concept.

## Discovery Rules

Before writing the plan:

- Inspect the repository only as needed to align the plan with the current project context.
- Read local rules that materially affect planning output.
- Ground architecture suggestions in the actual stack when this repository already contains an app.
- If the repository is clearly just a starter or template, say so and plan at the product level.

## Planning Heuristics

- Optimize for a believable version one, not a maximal wishlist.
- Prefer a narrow product with a clear user outcome over a broad product with weak focus.
- Separate observed repo constraints from inferred product assumptions.
- If multiple product directions are plausible, choose the most coherent one and mention the alternative briefly only if it materially changes scope.

## Planning Rules

- Keep the output idea-first and execution-oriented.
- Focus on product shape, key flows, dependencies, phases, and delivery order.
- Prefer simple, coherent scope over ambitious but vague system design.
- Call out risky assumptions instead of hiding them.
- Distinguish clearly between MVP and later expansion.
- Do not turn this into a file-by-file implementation plan.
- Do not expand into a full PRD, exhaustive feature catalog, or sprint-level task list.

## Output Path

Interpret `$ARGUMENTS` as an app idea, product concept, or optional explicit path.

- If the input already includes a path under `docs/project/`, use it.
- Otherwise, derive a slug and write the plan to `docs/project/plan-<idea-slug>.md`.
- Create the `docs/project/` directory if it does not exist.

## Required Structure

Include all sections below.

### 1. Title

- Clear product or app name

### 2. Idea Summary

- One short paragraph describing the app

### 3. Problem and Opportunity

- What problem this solves
- Why it matters
- Why now, if obvious from the idea

### 4. Target Users

- Primary users
- Secondary users if relevant
- What each user type needs most

### 5. Core Product Vision

- What the product should feel like
- Key value proposition
- What makes it useful or differentiated

### 6. MVP Scope

- What must exist in version one
- What is intentionally excluded from MVP

### 7. Core User Flows

- Main journeys users need to complete
- Inputs, actions, and outcomes at a high level

### 8. Major Product Areas

- Main surfaces, modules, or systems the app likely needs
- Short explanation of each area

### 9. Suggested Build Order

- Recommended order to build the product
- Why that order reduces risk or unlocks progress

### 10. Dependencies and Enablers

- External services, integrations, content, or operational needs
- Technical enablers if obvious from the current repo or idea
- Note which dependencies are required for MVP versus later phases

### 11. Risks and Unknowns

- 3 to 7 concrete product, technical, or execution risks
- Note the most important unknown assumptions

### 12. Success Signals

- What early signals would indicate the idea is working
- Keep this practical and product-level, not vanity metrics

### 13. Recommended Phases

- Phase 1: MVP
- Phase 2: Expansion
- Phase 3: Scale, polish, or advanced capabilities

### 14. Next Documents to Generate

- Recommend which follow-up artifacts should be created next
- Use the command names when helpful, such as `generate/features`, `generate/create-prd`, `generate/phases`, or `generate/implement`

## Quality Bar

- The plan should make a rough idea feel buildable.
- Keep it strategic and concrete, not generic or overdesigned.
- Use enough detail to make product direction clear without collapsing into implementation tasks.
- If the idea is small, keep the output concise.
- If the idea is large, organize it cleanly without turning it into filler.
- Avoid fake certainty. Strong assumptions are acceptable; hidden assumptions are not.
- Keep the MVP small enough that the follow-up commands still have meaningful work to do.
- If the output could be mistaken for `generate/create-prd`, `generate/features`, or `generate/implement`, it is too detailed.

## Final Output Requirements

1. Write the plan to `docs/project/plan-<idea-slug>.md` unless an explicit path is provided.
2. Return a short confirmation with the final plan path.
3. Briefly summarize the app idea in one or two sentences.
4. Mention the best next command to run after this one.
