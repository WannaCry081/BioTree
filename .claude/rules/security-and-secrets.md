---
description: Security baseline for secrets, sensitive data, and trust boundaries
alwaysApply: true
---

# Security and Secrets

## Secrets

- Never hardcode API keys, tokens, passwords, private keys, or connection strings.
- Read secrets from approved secret storage or environment configuration.
- Never print secrets to logs, test output, screenshots, or error messages.
- If a secret might have been exposed, treat it as compromised and rotate it.

## Trust Boundaries

- Treat user input, webhook payloads, request headers, env vars, and third-party responses as untrusted until validated.
- Validate data at the boundary closest to where it enters the system.
- Do not rely on client-side validation for security decisions.

## Access Control

- Check authorization for the specific operation being performed.
- Use least privilege for service credentials, database roles, and external integrations.
- Do not expose administrative or internal-only actions by accident through shared handlers or weak routing.

## Data Handling

- Minimize collection, storage, and logging of sensitive data.
- Mask or redact secrets and personal data in logs and debug output.
- Be explicit about retention, deletion, and export behavior when handling user data.

## Common Failure Modes

- Avoid string-building for SQL, shell commands, or other interpreters when untrusted input is involved.
- Treat file paths, URLs, redirects, and HTML rendering as attack surfaces.
- Be cautious with deserialization, markdown/HTML rendering, and dynamic code execution.

## Review Questions

Before shipping, ask:

- What inputs cross a trust boundary here?
- What data would be harmful if logged or leaked?
- What permission is required for this action?
- What is the most likely abuse or misconfiguration path?
