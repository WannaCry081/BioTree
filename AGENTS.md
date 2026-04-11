# AGENTS.md

Guidance for AI agents working in this repository and projects derived from it.

---

## Overview

This repository is a **Claude Code workflow starter** for modern React ecosystem projects. It provides engineering rules, structured commands, and pre-installed skills — not application code.

**What it is:**
- A starting point for React, Next.js, React Native, and TypeScript projects
- A set of Claude Code rules, commands, and skills that travel with every derived project
- Opinionated about workflow and conventions, not about application architecture

**What it is not:**
- A monorepo or workspace root
- A boilerplate with pre-written components or demo code
- End-user documentation

**Typical derived projects:** Next.js web apps, TypeScript libraries, backend/API services, React Native (Expo) apps. Common dependencies include Tailwind CSS, TanStack React Query, Supabase, Convex, and Drizzle ORM.

---

## Tech Stack

| Concern | Choice |
|---------|--------|
| Language | TypeScript (strict mode) |
| Frameworks | React, Next.js, React Native (Expo), Vite |
| Package manager | **pnpm** — always check for `pnpm-lock.yaml` to confirm |
| Unit/integration tests | Vitest |
| E2E tests | Playwright |
| Component tests | React Testing Library |
| Lint | ESLint |
| Format | Prettier |
| Deployment | Vercel, Supabase (hosted), Convex (hosted), Docker/self-hosted |
| Local backend | `supabase start`, `npx convex dev`, Docker Compose |

---

## Dependencies and Library Preferences

### Banned — never add these

| Library | Use instead |
|---------|-------------|
| `axios` | Native `fetch` API |
| `moment` | `date-fns` or `dayjs` |
| `lodash` | Native JS or a targeted single utility |
| `styled-components`, `emotion` | Tailwind CSS |

### Banned patterns

- Class-based React components — use functional components with hooks only.

### Adding a dependency

Agents may add a dependency **only if clearly justified**: the library is well-maintained, the alternative would require significant custom code, and the bundle size is appropriate. Always confirm with the user before adding any package not already in `package.json`.

**Default position:** prefer a proven library over rebuilding complex logic in-house.

---

## Coding Conventions

### Naming

| Context | Convention |
|---------|------------|
| React components, TS types/interfaces | `PascalCase` |
| Variables, functions, object keys | `camelCase` |
| File names and directories | `kebab-case` (e.g. `user-profile.tsx`) |
| Top-level constants, env var references | `SCREAMING_SNAKE_CASE` |

### File organization

Type-first layout:

```
/components/    — all React components regardless of domain
/hooks/         — all custom React hooks
/utils/         — shared utility functions
/types/         — shared TypeScript types
/lib/           — service wrappers and third-party integrations
```

### Error handling

Let errors propagate through internal code. Catch and handle at system boundaries — route handlers, API wrappers, and error boundaries. Return actionable, stable error shapes from API routes; keep implementation detail out of user-facing messages.

### Comments and documentation

- Default to minimal comments — clear naming and structure should convey intent.
- Add JSDoc to exported functions, hooks, and types when the logic is non-obvious.
- Comment the *why* and any *constraints*, not the *what*.

---

## Code Quality Standards

**Abstraction:** Extract into a helper when it meaningfully improves readability — even if used once. Do not introduce speculative abstractions or design for hypothetical future requirements.

**Definition of done:**
- [ ] The feature or bug is solved correctly — no placeholders, stubs, or lingering TODOs
- [ ] Relevant tests are added or updated
- [ ] Existing tests still pass; edge cases were considered
- [ ] Docs are updated if user-facing behavior or a public API changed

**Performance:** Avoid known antipatterns (N+1 queries, layout thrashing, blocking the main thread) without needing to measure them first. Do not preemptively optimize beyond that.

**Priority order:** Correctness → Safety → Clarity → Maintainability → Performance

---

## Testing Standards

### When tests are required

- **Mandatory:** New features and bug fixes.
- **Not required:** Refactors, config-only changes, or documentation updates.

### Approach

- Use **Vitest** for unit and integration tests.
- Use **Playwright** for E2E tests.
- Use **React Testing Library** for component tests — prefer accessible queries; use `data-testid` only as a last resort.
- Mock **external services and third-party APIs only**. Use real internal implementations.
- For bug fixes: write a failing test that reproduces the bug before fixing it when practical.

### Coverage

Target ~70–80%. Coverage is a proxy for confidence, not a goal in itself — prioritize meaningful tests over hitting a number.

---

## Git and Collaboration Workflow

### Branch naming

`type/short-description`

Examples: `feat/user-auth`, `fix/login-redirect`, `refactor/db-queries`, `docs/update-readme`

### Commit messages

[Conventional Commits](https://www.conventionalcommits.org/) format:

```
feat: add user authentication flow
fix: resolve redirect loop on login
refactor: extract auth token validation to lib
docs: update env var setup in README
test: add unit tests for parseUserId
```

Valid prefixes: `feat`, `fix`, `chore`, `refactor`, `docs`, `test`, `build`, `ci`

### Merge strategy

Merge commit (not squash, not rebase).

### Change scope

Default to incremental changes. Split unrelated concerns into separate PRs. A cohesive feature or refactor can be one PR if it remains reviewable in a single pass.

### Changelogs and ADRs

Both are used:
- Update `CHANGELOG.md` for any user-facing changes.
- Create an ADR file in `docs/adr/` for significant architectural decisions.

---

## Local Development Workflow

### Standard commands

```bash
pnpm install          # First setup or after pulling changes
pnpm dev              # Start local dev server
pnpm test             # Run test suite
pnpm test:watch       # Vitest in watch mode
pnpm lint             # ESLint check
pnpm typecheck        # TypeScript check (tsc --noEmit)
pnpm build            # Production build
pnpm preview          # Preview production output locally
```

### Pre-commit checklist (all required)

1. `pnpm lint` — no ESLint errors
2. `pnpm typecheck` — TypeScript compilation clean
3. `pnpm test` — all tests pass
4. Manual browser or device check for any UI changes

Husky + lint-staged enforce these as pre-commit hooks.

### Local environment

- Use `.env` / `.env.local` for local configuration — never commit real secrets.
- Use `supabase start` or `npx convex dev` for local backend emulation.
- Use Docker Compose for local services where needed.

---

## Agent Behavior Rules

### Before non-trivial changes

1. **Read all relevant files first.** Never modify code based on assumptions.
2. **Find existing patterns.** Identify how similar problems are already solved in the codebase and match that style.
3. **Search for reusable utilities.** Check for existing hooks, helpers, or utilities before creating new ones.
4. **Plan before acting.** For changes that touch multiple files or carry meaningful risk, produce a brief plan and confirm scope before implementing.

### Never do without explicit permission

- Add a new npm dependency
- Delete or rename files
- Modify `.env` or `.env.local` directly — if new variables are needed, report exactly what should be added and let the user update the file
- Push to remote, open a PR, or merge a branch

### Proactive updates (always do when behavior changes)

- Update relevant tests in the same task
- Update `README.md` if user-facing behavior or setup steps change
- Update inline JSDoc if a public API changes
- Update `AGENTS.md` if a new convention or constraint is adopted

### Autonomy

High — execute and report. Make decisions within approved scope, implement the changes, and summarize what was done and why. Pause to ask when:

- A requirement is ambiguous or underspecified
- An approach would have high-stakes or hard-to-reverse consequences
- A constraint in these rules would be violated

### Uncertainty

Ask before acting. Do not proceed on ambiguous requirements — surface the ambiguity, present options if helpful, and wait for direction.

### Response verbosity

Context-sensitive:
- **Simple changes:** brief summary of what changed and why
- **Complex or risky changes:** explain the approach, alternatives considered, and the tradeoffs made

---

## Hands-Off Files and Directories

Do not modify these without explicit instruction:

| Path | Reason |
|------|--------|
| `.env` / `.env.local` | Secrets — never touch. Report what needs updating instead. |
| `skills-lock.json` | Managed by the skills toolchain — never hand-edit |
| `.claude/rules/` | Project-level rules — only change if explicitly asked |
| `install.sh` | Template installation script — not part of project work |
| `components/ui/*` | shadcn-managed components — never override |
| `migrations/` | Drizzle-generated migration files — never edit by hand |
| `_generated/` (Convex) | Convex auto-generated types — edit source, not output |
| `*.d.ts` | Auto-generated declarations — edit the source file instead |

---

## Security and Privacy

- **No hardcoded secrets.** API keys, tokens, passwords, and connection strings must come from environment variables.
- **Validate at trust boundaries.** All user input, API responses, and external data must be validated before use.
- **Parameterized queries only.** Never concatenate untrusted input into SQL, shell commands, or other interpreters.
- **Least privilege.** Request only the permissions required for the specific operation.
- **No secrets in logs.** Never print tokens, credentials, or sensitive payloads to logs, test output, or error messages.

---

## Speed vs Quality

- **Prototypes and exploratory work:** speed first. Quick and functional is acceptable.
- **Production-bound code:** quality first. Correctness, safety, and maintainability are non-negotiable.
- **When context is unclear:** ask before assuming.

---

## Code Style Philosophy

- **Explicit in logic, concise in style.** Spell out behavior and control flow clearly. Use idiomatic patterns for routine code the reader already knows.
- **Readable over clever.** Clear variable names and straightforward control flow over compact tricks.
- **No speculative abstractions.** Solve what is actually asked. Three similar lines of code is better than a premature utility.
- **Correctness first, always.** In order: Correctness → Safety → Clarity → Maintainability → Performance.
