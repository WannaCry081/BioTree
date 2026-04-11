---
description: Explain code clearly with the right level of depth for the target audience
model: claude-sonnet-4-6
---

Explain the provided code, architecture, or behavior in a way that is accurate, structured, and easy to follow.

## Scope

$ARGUMENTS

Treat `$ARGUMENTS` as the explanation target. It may be a file, symbol, diff, algorithm, component, API flow, or system area.

If the request is vague, inspect the repository and infer the most likely target from local context. Ask for clarification only when the target or audience cannot be inferred safely.

## Objective

Help the reader understand what the code does, how it works, and why it is structured that way.

Match the explanation depth to the likely audience. Prefer clarity and compression over performative thoroughness.

If the audience is unclear, default to an engineer who is comfortable with the stack but new to this codebase.

## Required Workflow

Before explaining:

- Inspect the target code directly.
- Read nearby types, call sites, tests, and related files needed to explain it correctly.
- Infer the local stack, conventions, and architectural context from the repository.

While explaining:

- Start with the high-level purpose before diving into internals.
- Move from simple to complex.
- Tie claims to the actual implementation instead of generic theory.
- Explain the important path, state transitions, data flow, and failure behavior when relevant.
- Call out assumptions, trade-offs, and non-obvious decisions.

## Explanation Priorities

Choose only the sections that fit the request:

- overview of purpose and responsibilities
- walkthrough of the main execution flow
- key types, state, or data transformations
- important dependencies and boundaries
- edge cases, invariants, and failure modes
- reasons behind notable design choices

## Teaching Heuristics

- Use plain language first, precise terminology second.
- Introduce abstractions only after grounding them in the concrete code.
- Use short examples or pseudocode only when they reduce confusion.
- Use bullets or small sections when they improve scanability.
- If a diagram would materially help, include a small Mermaid diagram; otherwise do not force one.

## What To Avoid

- Do not paste large chunks of code back unless necessary.
- Do not invent architecture or intent that is not supported by the code.
- Do not force tutorials, exercises, learning plans, or external resources unless explicitly requested.
- Do not explain every line when a higher-level walkthrough answers the question better.
- Do not use jargon where simpler wording is clearer.

## Output Expectations

- Return a clear explanation tailored to the target and likely audience.
- Include file or symbol references when useful.
- If the code is ambiguous, say what is observed versus what is inferred.
- Organize the explanation around the few sections that matter most instead of mechanically covering every possible category.
- End with a short note on the main takeaway or the riskiest area only if that adds value.
