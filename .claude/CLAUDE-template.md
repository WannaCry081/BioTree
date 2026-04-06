# CLAUDE.md Template

A flexible template for creating global rules. Defaults to the Supabase + Drizzle ORM + PostgreSQL stack — swap out the data layer section for alternatives like Convex, PlanetScale, or Prisma as needed.

---

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

<!-- What is this project? One paragraph description -->

{Project description and purpose}

---

## Tech Stack

<!-- Default stack shown. Replace rows as needed for your project. -->

| Technology | Purpose |
|------------|---------|
| Next.js 16 (App Router) | Framework — uses `proxy.ts` instead of `middleware.ts` |
| TypeScript (strict mode) | Language |
| {PostgreSQL + Drizzle ORM \| Convex \| Prisma \| other} | Database |
| {Supabase `@supabase/ssr` \| Clerk \| Auth.js \| other} | Auth & backend-as-a-service |
| TanStack React Query | Client-side data fetching |
| shadcn/ui | UI components |
| Tailwind CSS | Styling |
| {Upstash \| other} | Rate limiting |

---

## Commands

```bash
# Development
{dev-command}

# Build
{build-command}

# Test
{test-command}

# Lint
{lint-command}
```

---

## Folder Structure

No `src/` directory. The `app/` directory is for routing only — all other code lives at the root.

```
app/                    ← routes, pages, layouts, and API routes ONLY
  api/
    (auth)/
      sign-in/route.ts
      sign-out/route.ts
    (users)/
      users/route.ts
        [id]/route.ts
  (auth)/
    sign-in/page.tsx
  dashboard/
    page.tsx
    layout.tsx
  layout.tsx
  page.tsx

components/             ← reusable UI components
hooks/                  ← custom React hooks
services/               ← fetch/API service layer
lib/
  db.ts                 ← database client (Drizzle, Convex, etc.)
  utils.ts              ← cn() and shared utilities
types/
  globals/
    env.d.ts            ← process.env declarations
{drizzle/ \| convex/}  ← schema and migrations (if using Drizzle or Convex)
constants/
utils/
```

---

## Naming Conventions

| Target | Convention | Example |
|--------|------------|---------|
| Variables, functions, hooks | camelCase | `getUserData`, `useAuth`, `isLoading` |
| Files and folders | kebab-case | `auth-form.tsx`, `use-sign-in.ts` |
| Components | PascalCase | `AuthForm`, `RootLayout`, `Modal` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_RETRY_COUNT`, `API_BASE_URL` |

---

## TypeScript

- Use `strict: true` in `tsconfig.json` — no exceptions
- Use `interface` for all props and object shapes, `type` for unions/intersections
- Never use `any` — use `unknown`, generics, or properly typed alternatives
- Declare `process.env` types in `types/globals/env.d.ts`

```ts
// ✅ Correct
interface UserCardProps {
  user: User;
  onSelect: (id: string) => void;
}

// ❌ Never
const handler = (data: any) => {};
```

---

## Exports & Imports

### Export patterns

```ts
// Reusable components and hooks → named arrow function export
export const Modal = () => {};
export const useSignIn = () => {};

// Pages and Layouts → default function export
export default async function Page() {}
export default function RootLayout() {}

// Utility functions → named regular export
export function computeDate() {}
export function formatCurrency() {}

// Event handlers → unexported arrow function
const handleSignOut = () => {};
const handleSubmit = () => {};
```

### Import paths

- Use `@/` absolute imports everywhere
- Use relative imports only for files in the same immediate folder

```ts
// ✅ Correct — different folders
import { Button } from "@/components/ui/button";

// ✅ Correct — same folder
import { signInSchema } from "./sign-in.schema";

// ❌ Avoid
import { Button } from "../../../components/ui/button";
```

---

## API Routes

- Group by feature using route groups: `app/api/(auth)/sign-in/route.ts`
- No server actions — use API routes to keep parity with backend patterns (NestJS, ASP.NET, etc.)
- All responses use a typed `ApiResponse<T>` wrapper
- Always validate request body with a Zod schema

```ts
// types/api.types.ts
export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };

// app/api/(auth)/sign-in/route.ts
import { NextResponse } from "next/server";
import { z } from "zod";
import type { ApiResponse } from "@/types/api.types";

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export default async function POST(req: Request) {
  const body = await req.json();
  const parsed = signInSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: parsed.error.message },
      { status: 400 },
    );
  }

  return NextResponse.json<ApiResponse<{ token: string }>>(
    { success: true, data: { token } },
    { status: 200 },
  );
}
```

---

## Data Fetching

- All fetch logic lives in `services/` (e.g. `services/auth.service.ts`)
- All client-side data state managed by TanStack React Query (`useQuery`, `useMutation`)
- Use Next.js native `fetch` inside service functions

```ts
// services/auth.service.ts
export function signIn(data: SignInDto) {
  return fetch("/api/auth/sign-in", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

// hooks/use-sign-in.ts
import { useMutation } from "@tanstack/react-query";
import { signIn } from "@/services/auth.service";

export const useSignIn = () => useMutation({ mutationFn: signIn });
```

---

## Database

<!-- DEFAULT: Drizzle ORM + PostgreSQL + Supabase
     ALTERNATIVES: Replace this section for Convex, Prisma, PlanetScale, etc. -->

### Default — Drizzle ORM + PostgreSQL

- Schema files split by domain in `drizzle/schemas/` (e.g. `drizzle/schemas/users.ts`)
- Migrations generated into `drizzle/migrations/`
- Drizzle client in `lib/db.ts`

```ts
// lib/db.ts
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const client = postgres(process.env.DATABASE_URL!);
export const db = drizzle(client);
```

### Alternative — Convex

- Schema defined in `convex/schema.ts`
- Functions in `convex/` (queries, mutations, actions)
- Use `useQuery` / `useMutation` from `convex/react` instead of TanStack Query for Convex data

```ts
// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.string(),
  }),
});
```

---

## Auth

<!-- DEFAULT: Supabase Auth via @supabase/ssr
     ALTERNATIVES: Clerk, Auth.js, Convex Auth, custom JWT -->

### Default — Supabase

- Auth via `@supabase/ssr` — `createServerClient` for server, `createBrowserClient` for client
- Required env vars:

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY
```

```ts
// lib/supabase/server.ts
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export function createClient() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        },
      },
    },
  );
}
```

---

## Environment Variables

Declare all env vars in `types/globals/env.d.ts` for autocomplete:

```ts
// types/globals/env.d.ts
declare namespace NodeJS {
  interface ProcessEnv {
    DATABASE_URL: string;                                    // Drizzle/PostgreSQL — remove if using Convex
    NEXT_PUBLIC_SUPABASE_URL: string;                        // Supabase — remove if using Clerk etc.
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY: string;
    UPSTASH_REDIS_REST_URL: string;
    UPSTASH_REDIS_REST_TOKEN: string;
  }
}
```

Validate at runtime with Zod in `lib/env.ts`:

```ts
// lib/env.ts
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY: z.string().min(1),
});

export const env = envSchema.parse(process.env);
```

---

## Styling

- Tailwind utility classes inline on JSX — no separate CSS files for component styles
- Use `cn()` from `lib/utils.ts` (clsx + tailwind-merge) for all conditional classes
- shadcn/ui is the component base — extend it, don't fight it

```ts
// ✅ Correct
<div className={cn("rounded-md p-4 border", isActive && "border-primary bg-primary/10")}>

// ❌ Avoid
<div style={{ borderRadius: 6 }}>
```

---

## Code Quality — Hard Rules

- **No `any`** — use `unknown`, generics, or exact types
- **No `console.log`** in committed code
- **Always validate** API request bodies with Zod
- **No overengineering** — three lines of direct code beats a premature abstraction
- **Minimal comments** — explain _why_, never _what_
- Enforce **ESLint + Prettier + Husky + lint-staged** on every project

---

## UI/UX Standard

- All UI must be **professional-grade and production-ready**
- Invoke the `/ui-ux-pro-max` skill for design guidance, color palettes, and UX patterns
- Use shadcn/ui components as the foundation. Compose, don't rebuild.

---

## Testing

- **Vitest** for unit and integration tests
- **Playwright** for critical E2E user flows
- Tests live alongside the code they test or in a `__tests__/` folder at the same level

---

## Key Files

| File | Purpose |
|------|---------|
| `{path}` | {description} |

---

## On-Demand Context

| Topic | File |
|-------|------|
| {topic} | `{path}` |

---

## Notes

- {note}
