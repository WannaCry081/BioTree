# CLAUDE.md

This file provides guidance to Claude Code when working in this repository.

## Project Overview

BioTree is a multi-user "link-in-bio" web application (Linktree clone). Each user signs up with email + password, claims a username, and gets a public profile at `/{username}` displaying their avatar, name, bio, and a list of clickable links. Authenticated users manage their profile and links from `/dashboard`. All application code lives in the `biotree/` subdirectory.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 16.2.2 (App Router) | Framework — uses `proxy.ts` instead of `middleware.ts` |
| TypeScript (strict mode) | Language |
| Supabase `@supabase/ssr` | Auth (email + password), PostgreSQL, Storage |
| TanStack React Query | Client-side data fetching and mutations |
| shadcn/ui | UI component library |
| Tailwind CSS v4 | Styling |
| @dnd-kit/core + @dnd-kit/sortable | Drag-to-reorder links |
| react-hook-form + zod | Forms and validation |
| sonner | Toast notifications |

---

## Commands

All commands run from the `biotree/` directory:

```bash
# Development
npm run dev

# Build
npm run build

# Lint
npm run lint

# Type check
npx tsc --noEmit
```

---

## Folder Structure

`app/` is for routing only. All business logic lives outside it.

```
biotree/
├── app/                          ← routes, pages, layouts, API routes ONLY
│   ├── layout.tsx                ← root layout: QueryProvider, Toaster
│   ├── page.tsx                  ← redirect: authed→/dashboard, else→/login
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── (protected)/
│   │   └── dashboard/
│   │       ├── layout.tsx        ← session guard → redirect /login
│   │       └── page.tsx
│   ├── [username]/page.tsx       ← public profile (server component)
│   └── api/
│       ├── (auth)/sign-in/route.ts
│       ├── (auth)/sign-up/route.ts
│       ├── (auth)/sign-out/route.ts
│       ├── (profile)/profile/route.ts
│       ├── (links)/links/route.ts
│       ├── (links)/links/[id]/route.ts
│       ├── (links)/links/reorder/route.ts
│       └── (public)/users/[username]/route.ts
├── components/
│   ├── providers/query-provider.tsx
│   ├── profile-card.tsx
│   ├── link-button.tsx
│   └── dashboard/
│       ├── profile-form.tsx
│       ├── avatar-upload.tsx
│       ├── link-manager.tsx
│       ├── link-item.tsx
│       └── add-link-form.tsx
├── hooks/                        ← TanStack Query wrappers (use-*.ts)
├── services/                     ← pure fetch functions (*-service.ts)
├── lib/
│   ├── supabase/
│   │   ├── client.ts             ← createBrowserClient()
│   │   └── server.ts             ← createServerClient() — async cookies
│   ├── env.ts                    ← Zod runtime env validation
│   └── utils.ts                  ← cn()
├── types/
│   ├── globals/env.d.ts          ← process.env declarations
│   ├── api.types.ts              ← ApiResponse<T>
│   └── domain.types.ts           ← Profile, Link interfaces
├── constants/
│   └── query-keys.ts             ← TanStack Query key constants
└── proxy.ts                      ← session refresh (Next.js 16 middleware)
```

---

## Naming Conventions

| Target | Convention | Example |
|--------|------------|---------|
| Variables, functions, hooks | camelCase | `getUserData`, `useLinks`, `isLoading` |
| Files and folders | kebab-case | `link-manager.tsx`, `use-links.ts` |
| Components | PascalCase named arrow function export | `export const LinkManager = () => {}` |
| Pages / Layouts | default function export | `export default function Page() {}` |
| Utility functions | named regular export | `export function cn() {}` |
| Constants | SCREAMING_SNAKE_CASE | `QUERY_KEYS`, `MAX_BIO_LENGTH` |

---

## TypeScript

- `strict: true` — no exceptions
- `interface` for props and object shapes; `type` for unions/intersections
- Never use `any` — use `unknown`, generics, or exact types
- All `process.env` keys declared in `types/globals/env.d.ts`

---

## Exports & Imports

```ts
// Reusable components and hooks → named arrow function export
export const LinkManager = () => {};
export const useLinks = () => {};

// Pages and Layouts → default function export
export default async function Page() {}
export default function DashboardLayout() {}

// Utility functions → named regular export
export function cn() {}

// Event handlers → unexported arrow function
const handleDelete = () => {};
```

- Use `@/` absolute imports for cross-folder imports
- Use relative imports only within the same immediate folder

---

## API Routes

- No Server Actions — use API routes exclusively
- Group routes by feature using route groups: `app/api/(auth)/sign-in/route.ts`
- All responses use the typed `ApiResponse<T>` wrapper from `types/api.types.ts`
- Always validate request bodies with Zod before processing

```ts
// types/api.types.ts
export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };
```

Auth check pattern for protected routes:
```ts
const supabase = await createServerClient();
const { data: { user } } = await supabase.auth.getUser();
if (!user) return NextResponse.json<ApiResponse<never>>(
  { success: false, error: "Unauthorized" }, { status: 401 }
);
```

---

## Data Fetching

- Fetch logic lives in `services/` — pure functions that call API routes
- Client state managed by TanStack React Query in `hooks/`
- Invalidate relevant query keys after mutations

```ts
// services/links.service.ts
export function addLink(data: AddLinkDto) {
  return fetch("/api/links", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

// hooks/use-links.ts
export const useAddLink = () =>
  useMutation({
    mutationFn: addLink,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.links }),
  });
```

---

## Supabase

```ts
// lib/supabase/server.ts — ALWAYS await cookies() in Next.js 16
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies(); // async in Next.js 16
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!,
    { cookies: { getAll: () => cookieStore.getAll(), setAll: (s) => s.forEach(({ name, value, options }) => cookieStore.set(name, value, options)) } }
  );
}
```

Environment variable name: `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY` (not `ANON_KEY`).

---

## Next.js 16 Breaking Changes

These differ from most training data — always check before using Next.js APIs:

| Change | Correct Pattern |
|--------|----------------|
| Middleware | `proxy.ts` with `export function proxy()` — NOT `middleware.ts` |
| Dynamic route params | `const { username } = await params` — params is a Promise |
| `cookies()` | `const cookieStore = await cookies()` — async in Next.js 16 |
| `headers()` | `const headersList = await headers()` — async in Next.js 16 |

---

## shadcn/ui

- `Button` does **not** support `asChild` — uses `@base-ui/react` under the hood
- For link-styled buttons, use `buttonVariants()` directly on `<Link>` or `<a>`:

```tsx
// ✅ Correct
import { buttonVariants } from "@/components/ui/button";
<Link href={url} className={buttonVariants({ variant: "outline" })}>Click me</Link>

// ❌ Will not work
<Button asChild><Link href={url}>Click me</Link></Button>
```

---

## Styling

- Tailwind utility classes inline on JSX — no separate CSS files for component styles
- Use `cn()` from `lib/utils.ts` for all conditional classes
- shadcn/ui is the component base — extend, don't rebuild

---

## Database (Supabase PostgreSQL)

Tables: `profiles` (id, username, name, bio, avatar_url) and `links` (id, user_id, title, url, order_index, created_at). Full RLS enabled on both.

- `profiles`: public SELECT, owner-only UPDATE
- `links`: public SELECT, owner-only INSERT/UPDATE/DELETE
- Auto-create profile on sign-up via `handle_new_user` trigger

Avatar storage: `avatars` bucket (public), path `{userId}/{uuid}.ext`, 2MB limit.

---

## Code Quality

- **No `any`** — use `unknown`, generics, or exact types
- **No `console.log`** in committed code
- **Always validate** API request bodies with Zod
- **No overengineering** — direct code beats premature abstraction
- **Minimal comments** — explain *why*, never *what*

---

## Key Files

| File | Purpose |
|------|---------|
| `proxy.ts` | Session refresh on every request (Next.js 16 middleware) |
| `lib/supabase/server.ts` | Server-side Supabase client (use in API routes + server components) |
| `lib/supabase/client.ts` | Browser Supabase client (use in client components for storage upload) |
| `lib/env.ts` | Zod env validation — import `env` instead of `process.env` directly |
| `types/api.types.ts` | `ApiResponse<T>` — used in every API route |
| `types/domain.types.ts` | `Profile`, `Link` interfaces — single source of truth |
| `constants/query-keys.ts` | TanStack Query keys — always use these, never inline strings |

---

## Reference Guidelines

**Read the relevant reference doc before working on components or API routes — these are the authoritative standards for this project.**

| Working on | Read before starting |
|------------|---------------------|
| Any file in `components/`, `hooks/`, `services/`, or `app/**/page.tsx` / `layout.tsx` | `.claude/reference/components.md` |
| Any file in `app/api/` | `.claude/reference/api.md` |

---

## On-Demand Context

| Topic | File |
|-------|------|
| Full API spec + request/response examples | `.claude/PRD.md` §10 |
| Implementation phases + order of work | `.claude/plans/compressed-dancing-quilt.md` |
| DB schema + SQL migrations | `.claude/plans/compressed-dancing-quilt.md` §Database Schema |
| Component patterns, hooks, forms, drag-and-drop, toasts | `.claude/reference/components.md` |
| API route structure, auth, validation, ownership, status codes | `.claude/reference/api.md` |
