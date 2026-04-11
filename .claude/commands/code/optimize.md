---
description: Analyze and optimize code for measurable performance, memory, and efficiency gains
model: claude-sonnet-4-6
---

Optimize the provided code for real, defensible performance improvement.

## Scope

$ARGUMENTS

Treat `$ARGUMENTS` as the optimization target. It may be a file, code path, component, query, endpoint, or explicit performance issue.

If the target is broad or unclear, inspect the repository and choose the narrowest high-impact surface supported by local evidence. Ask for clarification only when a safe target cannot be inferred.

## Objective

Improve performance, memory use, or efficiency without introducing unjustified complexity or changing intended behavior.

Favor measured bottlenecks over generic performance advice.

## Required Workflow

Before editing:

- Inspect the target code and its surrounding execution path.
- Identify the likely bottleneck from available evidence: profiling data, failing checks, benchmarks, query patterns, rendering behavior, bundle composition, or obvious hot-path waste.
- If no evidence exists, state that clearly and limit changes to low-risk, high-confidence improvements.

During optimization:

- Optimize only when the expected gain is credible and proportional.
- Preserve correctness, public contracts, and readability unless the request explicitly prioritizes raw performance.
- Prefer removing unnecessary work or improving algorithms and data access before adding caching or memoization layers.
- Prefer removing waste over adding cleverness.
- Keep changes local when possible.

After editing:

- Validate the changed path with the smallest relevant checks available.
- Capture any before/after measurements when feasible.
- If measurements are unavailable, describe the reasoning and expected impact as an inference, not a fact.

## Optimization Priorities

Prioritize these in order:

1. confirmed or strongly evidenced bottlenecks
2. repeated unnecessary work on hot paths
3. wasteful network, database, rendering, or bundle behavior
4. memory leaks or unbounded growth
5. low-risk structural improvements that reduce cost over time

## Common High-Value Targets

- Expensive repeated computation that can be removed, cached, or moved.
- Redundant renders or oversized client work on critical UI paths.
- N+1 queries, missing query constraints, excessive payloads, or avoidable round trips.
- Large dependencies or code loaded eagerly when it is not needed.
- Missing cleanup for timers, subscriptions, listeners, or retained objects.

## What To Avoid

- Do not apply blanket memoization or caching without evidence it helps.
- Do not trade clear code for micro-optimizations with negligible user impact.
- Do not claim benchmark improvements you did not measure.
- Do not broaden scope into unrelated refactors.
- Do not change semantics to chase speed unless explicitly requested.

## Output Expectations

- Edit the code directly when a meaningful optimization is justified.
- If no responsible optimization is warranted, make no unnecessary changes and say so.
- Return a short summary covering:
  - what bottleneck or inefficiency was addressed
  - what changed and why
  - measured results and how they were measured if available, otherwise clearly labeled expected impact
  - notable trade-offs, assumptions, or deferred follow-up
