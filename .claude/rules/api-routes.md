---
description: API route conventions for validation, contracts, and server-side safety
globs:
  - "**/api/**/*.ts"
  - "**/api/**/*.tsx"
alwaysApply: false
---

# API Routes

## Boundary Rules

- Treat every request as untrusted input.
- Validate params, query, headers, and body before business logic.
- Fail fast on malformed input, unsupported content types, or oversized payloads.
- Keep route handlers thin; move domain logic into services or use-case modules.

## Authentication and Authorization

- Authenticate before doing protected work.
- Authorize against the specific action and resource, not just the presence of a user.
- Return `401` when identity is missing or invalid, `403` when identity is valid but not allowed.
- Do not leak resource existence through authorization errors unless that behavior is intentional.

## Response Contracts

- Use a stable success shape and a stable error shape across the API surface.
- Return machine-usable error codes in addition to human-readable messages.
- Do not expose stack traces, raw database errors, filesystem paths, or internal identifiers unless explicitly intended.
- If an endpoint has no body on success, use `204` and return no payload.

## Status Codes

| Code | Use case |
|------|----------|
| 200 | Successful read or update with response body |
| 201 | Resource created |
| 204 | Successful operation with no response body |
| 400 | Validation or malformed request failure |
| 401 | Authentication required or invalid |
| 403 | Authenticated but not authorized |
| 404 | Resource does not exist or is intentionally hidden |
| 409 | Conflict with current state |
| 422 | Syntactically valid request that fails domain validation |
| 429 | Rate limited |
| 500 | Unexpected server failure |

## Data Safety

- Use parameterized queries or safe ORM APIs; never concatenate untrusted input into queries.
- Make write operations explicit about idempotency and conflict behavior.
- Avoid partial writes where a transaction or compensating strategy is required.
- Sanitize or encode output only for the target sink; do not mix storage and presentation concerns.

## Observability

- Log unexpected failures with enough context to debug the operation.
- Do not log secrets, tokens, raw credentials, or unnecessary personal data.
- Emit request IDs or correlation IDs when the platform supports them.

## Documentation

- Document endpoint purpose, auth requirements, inputs, outputs, and notable failure modes.
- Keep docs and code aligned when the contract changes.
