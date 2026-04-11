---
description: TypeScript conventions for reliable, explicit code
globs:
  - "**/*.ts"
  - "**/*.tsx"
alwaysApply: false
---

# TypeScript

## Type Design

- Prefer precise types over broad types.
- Avoid `any`. Use `unknown` at trust boundaries, then narrow deliberately.
- Use `type` or `interface` based on clarity; do not cargo-cult one over the other.
- Model nullable and optional values explicitly; do not blur `undefined`, `null`, and empty values.
- Prefer discriminated unions for state machines and variant behavior.

## Boundaries

- Validate untrusted input before treating it as an application type.
- Keep transport shapes, persistence shapes, and domain shapes distinct when they differ meaningfully.
- Do not use type assertions to skip validation that should exist at runtime.
- If an assertion is truly required, keep it local and make the assumption obvious.

## APIs and Functions

- Type all exported functions, public APIs, and non-trivial callbacks explicitly.
- Prefer return types that make failure or absence visible to the caller.
- Use small parameter objects when a function has multiple related arguments or likely growth.
- Avoid boolean parameter traps on exported APIs; prefer descriptive options or separate functions.

## Mutability

- Default to immutable data flow unless mutation is materially simpler and still safe.
- Use `readonly` where it communicates intent and protects shared data.
- Do not mutate function inputs unless the contract clearly says so.

## Imports and Modules

- Use `import type` for type-only imports.
- Avoid circular dependencies; they usually indicate a boundary problem.
- Keep related types close to the code that owns them unless they are intentionally shared contracts.
- Prefer narrow module surfaces over large "utils" dumping grounds.

## Examples

```ts
type ParseUserIdResult =
  | { ok: true; userId: string }
  | { ok: false; reason: "invalid_type" | "empty_value" };

export function parseUserId(input: unknown): ParseUserIdResult {
  if (typeof input !== "string") {
    return { ok: false, reason: "invalid_type" };
  }

  const value = input.trim();
  if (!value) {
    return { ok: false, reason: "empty_value" };
  }

  return { ok: true, userId: value };
}
```
