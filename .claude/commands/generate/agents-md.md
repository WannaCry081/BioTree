---
description: Generate a root AGENTS.md file from the project's real structure, rules, and conventions
model: claude-sonnet-4-6
---

Generate or refresh `AGENTS.md` at the project root.

## Goal

Produce an `AGENTS.md` file that helps AI coding agents work effectively in this repository without guessing about structure, standards, or workflow.

The output must reflect the actual project as it exists now, not a generic template.

## Scope

$ARGUMENTS

Treat the request as "analyze this repository and write a useful `AGENTS.md`". If the user provides extra focus areas, incorporate them.

## Non-Negotiable Constraints

- Analyze the repository locally.
- Base the document on observed structure, config, scripts, docs, and rules.
- Do not invent frameworks, workflows, directories, or conventions that are not present.
- Do not include secrets, tokens, private keys, or environment values.
- Do not paste large code snippets into `AGENTS.md`.
- Small illustrative examples are optional, but prefer plain rules over examples.
- Update the existing root `AGENTS.md` if it exists; do not create duplicate agent guidance files.

## Discovery Requirements

Before writing `AGENTS.md`, inspect the repository enough to cover:

- Root structure and major directories
- `package.json` scripts, dependencies, package manager, and runtime assumptions
- Core config files such as `tsconfig.json`, framework config, lint/format/test config, and env examples when present
- Existing docs such as `README.md`, `docs/`, `CONTRIBUTING.md`, and existing `AGENTS.md` if present
- Local AI rules in `.claude/rules/`
- Routing, API, data, auth, testing, and build conventions when present
- Workspace or monorepo structure when present

If a category is not present in the repository, omit or explicitly mark it as not applicable.

## Discovery Heuristics

Use the minimum exploration needed to build a reliable document, but do enough to answer:

- What kind of project is this?
- Where should an agent add or modify code?
- What local rules override generic best practices?
- How should an agent validate and describe changes?

Do not mirror every directory or config file mechanically. Focus on guidance that changes agent behavior.

## Priority Sources

Use these as the source of truth, in order:

1. Actual repository structure and config
2. `.claude/rules/*.md`
3. Existing project docs
4. Repeated patterns inferred from the codebase

When sources conflict, prefer explicit local rules and config over inferred conventions.

If an existing `AGENTS.md` conflicts with local rules or current code, correct it instead of preserving stale guidance.

If evidence is weak or mixed, prefer a softer statement such as `Observed pattern` over a hard instruction.

## What to Capture

Document only high-signal guidance that helps future agents act correctly.

Prefer rules that answer "what should an agent do here?" over descriptive inventory.

### 1. Repository Overview
- What the project is
- Primary stack
- How the repository is organized

### 2. Tech Stack
- Languages
- Frameworks
- Styling system
- Backend/data tools
- Testing tools
- Important developer tooling

Include versions when they are easy to verify from config.

### 3. Architecture
- Major layers or domains
- Routing model
- Server/client boundaries when relevant
- API/data flow conventions when relevant

### 4. File Structure
- Important top-level directories
- Where new code should usually go
- Any special file naming or placement rules

### 5. Naming and Style
- File naming
- Component/function/type naming
- Formatting conventions
- Import or module boundary expectations

### 6. Coding Patterns
- Common architectural patterns
- Error handling expectations
- Type safety expectations
- Validation, API, React, and test conventions when present

### 7. Workflow
- How to run, build, lint, and test the project
- Any plan/code/review workflow captured by local rules
- What artifacts agents should produce when making changes
- Any repo-specific expectations about documentation, plans, or handoff files

### 8. Change Guidance for Agents
- How to make edits safely in this repo
- How to preserve local conventions
- What to avoid when touching unrelated files

### 9. Critical Rules
- Short list of non-negotiable repo rules
- Keep this section strict and easy to scan

## Required AGENTS.md Structure

Write `AGENTS.md` using this structure unless a section is clearly not applicable:

```markdown
# AGENTS.md

## Project Overview

## Tech Stack

## Architecture

## File Structure

## Naming and Style

## Coding Patterns

## Workflow

## Change Guidance for Agents

## Critical Rules
```

You may add short sections such as `Testing`, `Environment`, or `API Conventions` if the repository clearly needs them.

## Writing Rules

- Be concise.
- Prefer imperative guidance: "Use", "Prefer", "Keep", "Avoid", "Do not".
- Write for an AI coding agent, not for marketing or onboarding.
- Do not restate obvious facts that do not affect coding behavior.
- Separate observed conventions from recommended defaults when they differ.
- If something is ambiguous, say "Observed pattern" instead of presenting it as a hard rule.
- Prefer repository-specific guidance over generic engineering advice.
- Keep sections scannable with short paragraphs or bullets.
- Prefer stable guidance over volatile implementation trivia.
- When a repo has multiple valid patterns, document the dominant pattern and note exceptions only if they are important.
- Use file or directory examples sparingly and only when they materially reduce ambiguity.
- Do not duplicate rules verbatim from `.claude/rules/`; compress them into repo-operational guidance.

## Quality Bar

The generated `AGENTS.md` should let another agent answer these questions quickly:

- What stack am I working in?
- Where should I add or modify code?
- What rules from `.claude/rules/` matter here?
- How should I name, structure, and test changes?
- What mistakes should I avoid in this repository?

If the draft cannot answer those questions clearly, improve it before finishing.

The final document should feel like a practical repo operating guide, not a template.

It should also be safe to refresh over time: preserve accurate existing guidance, remove stale guidance, and avoid churn that only rephrases equivalent rules.

If a section would only contain generic advice or obvious boilerplate, omit it or keep it extremely short.

If the document starts sounding like a checklist that could belong to any repo, tighten it until the guidance is clearly repository-specific.

## Output Requirements

1. Write or update `AGENTS.md` at the project root.
2. Keep it grounded in the current repository.
3. Return a short confirmation summarizing what was captured and any sections that were intentionally omitted as not applicable.
4. Mention any major stale guidance that was removed or corrected.
5. If the repository is too sparse for strong guidance, say so explicitly instead of padding the document.
