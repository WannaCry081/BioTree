# BioTree MVP — Implementation Plan

## Context

BioTree is a Linktree-style "link-in-bio" web app. Users sign up with email + password, pick a username, and get a public page at `/[username]` showing their avatar, name, bio, and a clickable list of links. Authenticated users manage everything (profile, links) from `/dashboard`. All mutations go through API routes consumed by TanStack Query — no Server Actions.

**User decisions:**
- Storage: Supabase (PostgreSQL + Auth + Storage)
- Auth: Email + password (Supabase Auth)
- Dashboard route: `/dashboard`
- Username: chosen at sign-up
- Profile editing: full (name, bio, avatar)
- Avatar: file upload → Supabase Storage `avatars` bucket
- Reorder: drag-and-drop via dnd-kit
- Data fetching: TanStack React Query + API routes (no Server Actions)
- Conventions: follow `.claude/CLAUDE-template.md`

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 16 (App Router) | Framework — uses `proxy.ts` not `middleware.ts` |
| TypeScript (strict mode) | Language |
| Supabase `@supabase/ssr` | Auth & PostgreSQL & Storage |
| TanStack React Query | Client-side data fetching |
| shadcn/ui | UI components |
| Tailwind CSS | Styling |
| react-hook-form + zod | Forms & validation |
| @dnd-kit/core + @dnd-kit/sortable | Drag-to-reorder links |
| sonner | Toast notifications |

---

## Environment Variables

```env
# biotree/.env.local
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=...
```

Typed in `types/globals/env.d.ts`, validated at runtime in `lib/env.ts`.

---

## Database Schema

### SQL migrations (run in Supabase SQL editor)

```sql
-- profiles
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  username text unique not null,
  name text not null,
  bio text default '',
  avatar_url text default ''
);
alter table profiles enable row level security;
create policy "Public profiles readable" on profiles for select using (true);
create policy "Owner can update" on profiles for update using (auth.uid() = id);

-- links
create table links (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  url text not null,
  order_index integer not null default 0,
  created_at timestamptz default now()
);
alter table links enable row level security;
create policy "Public links readable" on links for select using (true);
create policy "Owner can insert" on links for insert with check (auth.uid() = user_id);
create policy "Owner can update" on links for update using (auth.uid() = user_id);
create policy "Owner can delete" on links for delete using (auth.uid() = user_id);

-- Auto-create profile row on sign-up
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into profiles (id, username, name, bio)
  values (
    new.id,
    new.raw_user_meta_data->>'username',
    new.raw_user_meta_data->>'name',
    coalesce(new.raw_user_meta_data->>'bio', '')
  );
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();
```

### Supabase Storage
- Bucket: `avatars`, public, 2MB max
- Path: `{userId}/{uuid}.ext`

---

## Project Structure

```
biotree/
├── app/                              ← routing only (pages + API routes)
│   ├── layout.tsx                   ← root layout: QueryProvider, Toaster
│   ├── page.tsx                     ← redirect: authed→/dashboard, else→/login
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── (protected)/
│   │   └── dashboard/
│   │       ├── layout.tsx           ← checks session, redirects to /login
│   │       └── page.tsx
│   ├── [username]/page.tsx          ← public profile page
│   └── api/
│       ├── (auth)/
│       │   ├── sign-in/route.ts
│       │   ├── sign-up/route.ts
│       │   └── sign-out/route.ts
│       ├── (profile)/
│       │   └── profile/route.ts     ← GET + PATCH own profile
│       ├── (links)/
│       │   ├── links/route.ts       ← GET own links, POST new link
│       │   ├── links/[id]/route.ts  ← DELETE single link
│       │   └── links/reorder/route.ts ← PATCH order_index for all links
│       └── (public)/
│           └── users/[username]/route.ts ← GET public profile + links
├── components/
│   ├── providers/
│   │   └── query-provider.tsx       ← TanStack QueryClientProvider
│   ├── profile-card.tsx             ← avatar + name + bio (public view)
│   ├── link-button.tsx              ← public link button
│   └── dashboard/
│       ├── profile-form.tsx
│       ├── avatar-upload.tsx
│       ├── link-manager.tsx         ← dnd-kit DndContext + SortableContext
│       ├── link-item.tsx            ← useSortable draggable row
│       └── add-link-form.tsx
├── hooks/
│   ├── use-sign-in.ts
│   ├── use-sign-up.ts
│   ├── use-sign-out.ts
│   ├── use-profile.ts               ← useQuery + useMutation for profile
│   ├── use-links.ts                 ← useQuery + useMutation for links
│   └── use-avatar-upload.ts
├── services/
│   ├── auth.service.ts
│   ├── profile.service.ts
│   ├── links.service.ts
│   └── public.service.ts           ← fetch public profile+links
├── lib/
│   ├── supabase/
│   │   ├── client.ts               ← createBrowserClient()
│   │   └── server.ts               ← createServerClient() (async cookies)
│   ├── env.ts                      ← zod env validation
│   └── utils.ts                    ← cn()
├── types/
│   ├── globals/env.d.ts
│   ├── api.types.ts                ← ApiResponse<T>
│   └── domain.types.ts             ← Profile, Link interfaces
├── constants/
│   └── query-keys.ts               ← TanStack Query key constants
├── proxy.ts                        ← session refresh (Next.js 16 middleware)
├── next.config.ts
└── package.json
```

---

## Naming Conventions (from CLAUDE-template.md)

| Target | Convention |
|--------|-----------|
| Variables, functions, hooks | camelCase |
| Files and folders | kebab-case |
| Components | PascalCase (named arrow function export) |
| Pages / Layouts | default function export |
| Utility functions | named regular export |
| Constants | SCREAMING_SNAKE_CASE |

---

## API Routes Specification

All responses use `ApiResponse<T>`:
```ts
type ApiResponse<T> = { success: true; data: T } | { success: false; error: string }
```

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/sign-up` | — | Create account + profile |
| POST | `/api/sign-in` | — | Email + password login |
| POST | `/api/sign-out` | — | Destroy session |
| GET | `/api/profile` | required | Get own profile |
| PATCH | `/api/profile` | required | Update name, bio, avatar_url |
| GET | `/api/links` | required | Get own links ordered by order_index |
| POST | `/api/links` | required | Add new link |
| DELETE | `/api/links/[id]` | required | Delete link by id |
| PATCH | `/api/links/reorder` | required | Update order_index for all links |
| GET | `/api/users/[username]` | — | Public: profile + links |

---

## Data Fetching Layer

### services/ (pure fetch functions)
```ts
// services/links.service.ts
export function addLink(data: AddLinkDto) {
  return fetch("/api/links", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
```

### hooks/ (TanStack Query wrappers)
```ts
// hooks/use-links.ts
export const useLinks = () => useQuery({ queryKey: QUERY_KEYS.links, queryFn: fetchLinks });
export const useAddLink = () => useMutation({ mutationFn: addLink, onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.links }) });
```

---

## Key Implementation Notes

### Next.js 16 specifics
- `proxy.ts` (not `middleware.ts`) with `export function proxy()` for session refresh
- Dynamic route params: `const { username } = await params`
- `cookies()` from `next/headers` is async: `const cookieStore = await cookies()`

### shadcn Button
- No `asChild` prop available — use `buttonVariants({ variant, size })` on `<a>` or `<Link>` directly

### dnd-kit reorder flow
1. `<LinkManager>` wraps list in `DndContext` + `SortableContext`
2. `<LinkItem>` uses `useSortable` hook
3. On `onDragEnd`: update local state optimistically, call `reorderLinks` via `useReorderLinks` mutation
4. Mutation sends `PATCH /api/links/reorder` with full ordered array of `{ id, order_index }`

### Avatar upload flow
1. Client selects file → `supabase.storage.from('avatars').upload(path, file)` (browser client)
2. Get public URL → `supabase.storage.from('avatars').getPublicUrl(path)`
3. PATCH `/api/profile` with new `avatar_url`

### Auth in API routes
```ts
// Verify session in each protected route handler
const supabase = await createServerClient()
const { data: { user } } = await supabase.auth.getUser()
if (!user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
```

### Zod schemas
```ts
// types/domain.types.ts
const linkSchema = z.object({ title: z.string().min(1).max(60), url: z.string().url() })
const profileSchema = z.object({ name: z.string().min(1).max(60), bio: z.string().max(160) })
const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  username: z.string().regex(/^[a-z0-9-]{3,30}$/),
  name: z.string().min(1).max(60),
  bio: z.string().max(160).optional(),
})
```

---

## Scaffold Steps

1. `npx create-next-app@latest biotree --typescript --tailwind --app --no-src-dir --import-alias "@/*"`
2. Install: `@supabase/ssr @supabase/supabase-js @tanstack/react-query @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities react-hook-form @hookform/resolvers zod sonner`
3. Init shadcn: `npx shadcn@latest init` → add components: `button input label card avatar separator`
4. Create `.env.local` with Supabase keys
5. Run SQL migrations in Supabase dashboard
6. Create `avatars` storage bucket (public)
7. Build files per structure above, starting with: `lib/` → `types/` → `proxy.ts` → `app/api/` → `services/` → `hooks/` → `components/` → `app/` pages

---

## CLAUDE.md

Generate a `biotree/CLAUDE.md` from the template with this project's specifics filled in — used to guide all future work in the repo.

---

## Verification (End-to-End)

1. **Sign-up**: `/signup` → fill form → land on `/dashboard` → `profiles` row created in Supabase
2. **Public page**: `/{username}` → avatar, name, bio, links visible (empty initially)
3. **Add link**: Dashboard → add form → link appears in list and on public page
4. **Reorder**: Drag links → order persists on refresh and on public page
5. **Delete link**: Click delete → link removed from list and public page
6. **Profile edit**: Change name/bio → public page reflects change
7. **Avatar upload**: Upload image → avatar visible on public page
8. **Sign out**: Redirected to `/login`; `/dashboard` redirects back if unauthenticated
9. **Unknown username**: `/{nonexistent}` → 404 page
10. **Unauthorized API**: `PATCH /api/profile` without session → 401 response
