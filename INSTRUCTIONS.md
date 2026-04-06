# Workflow Instructions

Use this guide after installing the starter into a target repository. The sequence below is designed to reduce ambiguity before implementation begins.

## Recommended Workflow

### 1. Initialize Planning Mode

Start in plan mode so Claude gathers context and reasons through the task before implementation.

```text
claude > plan mode
```

### 2. Align on Requirements

Use this step to force detailed clarification up front. This is especially helpful for product work, UX-heavy features, and requests with hidden edge cases.

Add this to the end of your prompt:

```text
Before proceeding, ask detailed and structured clarifying questions (including edge cases, UX expectations, constraints, and technical considerations) to ensure we are fully aligned on every detail of what we’re building.
```

### 3. Generate the PRD and Development Standards

Capture the feature in a PRD first, then establish shared standards for components and APIs so later implementation stays consistent.

Generate the PRD:

```text
/create-prd .claude/PRD.md
```

If you are bootstrapping a new repository, generate repository-wide rules as well:

```text
/create-rules
```

Then add guidance for frontend and API standards:

```text
Create standardized guidelines for frontend components and API endpoints. In `.claude/reference`, generate Markdown docs such as `components.md` and `api.md` based on best practices for our tech stack and architecture. Then link these docs in the global rules so that when working on components or APIs, the agent is instructed to read and follow them.
```

This step helps lock in development standards early instead of rediscovering them during implementation.

### 4. Prime Project Context

Load the codebase, key docs, and project rules before generating the implementation plan.

```text
/prime
```

### 5. Plan the Feature

Create a detailed implementation plan before writing code. This is where dependencies, validation steps, environment assumptions, and testing flows should become explicit.

```text
/plan-feature
```

Then refine the plan with the following addendum:

```text
Update the plan with the following improvements:

1. Define explicit end-to-end validation steps using the Vercel Agent Browser CLI, including clear user journeys, step-by-step flows, and screenshot capture for UI validation.

2. Reference the `.env.example` file and ensure the plan specifies that all environment variables are already configured in `.env.local`. The implementation must strictly use these variables so the system can immediately run migrations, start services, and execute full end-to-end tests without additional setup.
```

### 6. Execute the Approved Plan

Once the plan is complete and reviewed, execute against the generated plan file.

```text
/execute .claude/plans/*.md
```

### 7. Improve the System, Not Just the Code

When output quality is inconsistent, improve the AI layer itself by updating rules, standards, and supporting context instead of repeatedly fixing the same issues by hand.

```text
The current frontend styling is not yet consistent enough. Do not change any code. Instead, use meta-reasoning to identify what rules, design guidelines, or on-demand context should be added or improved in the AI layer so future pages and features, especially analytics and other application views, follow a more consistent visual and UX standard.
```

## Workflow Principles

- Clarify requirements before implementation.
- Write the PRD before feature work begins.
- Prime the codebase context before planning.
- Make validation explicit, including end-to-end flows.
- Improve reusable rules and guidance when patterns drift.
