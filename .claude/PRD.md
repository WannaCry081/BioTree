# BioTree — Product Requirements Document

---

## 1. Executive Summary

BioTree is a lightweight, multi-user "link-in-bio" web application inspired by Linktree. It solves the common problem that most social media platforms restrict users to a single clickable link in their profile bio. BioTree gives each user a clean, shareable public page at `/{username}` that aggregates all their important links — acting as a personal digital hub or lightweight business card.

The product is designed for creators, professionals, and individuals who want a fast, branded landing page they can share across platforms. Users sign up with an email and password, claim a username at registration, and immediately have a public profile they can populate with links. A personal dashboard at `/dashboard` lets them manage their profile (name, bio, avatar) and links (add, delete, drag-to-reorder) without any technical knowledge.

The MVP focuses exclusively on the core loop: sign up → claim username → add links → share one URL. No analytics, no themes, no payments — just a fast, clean, production-grade experience that works on any device.

---

## 2. Mission

**BioTree's mission is to give everyone a single, shareable URL that replaces the "one link" limitation of social media — in under 60 seconds, with no technical knowledge required.**

### Core Principles

1. **Speed over features** — The public page must load instantly. Every decision should optimize for perceived performance.
2. **One page, one purpose** — The public profile does one thing: display links clearly. No clutter, no distractions.
3. **Zero friction onboarding** — From landing page to live public profile in under 60 seconds.
4. **Mobile-first always** — The majority of visitors arrive via mobile. Every UI decision starts from a 375px viewport.
5. **Convention over configuration** — Sensible defaults everywhere. Users configure what matters (links, name, bio) and nothing else.

---

## 3. Target Users

### Primary Persona — The Creator / Professional

- **Who:** Freelancers, content creators, small business owners, artists, developers sharing their work
- **Technical comfort:** Low-to-medium. Comfortable with sign-up forms and basic profile settings. Not expected to understand technical concepts.
- **Key needs:**
  - A single URL to put in Instagram, TikTok, Twitter, LinkedIn, email signatures
  - Quick way to update links without touching code or a CMS
  - Professional-looking page they're not embarrassed to share
- **Pain points:**
  - Social platforms only allow one bio link
  - Linktree's free tier has limited customization and branding
  - Other tools require too much setup time

### Secondary Persona — The Developer / Power User

- **Who:** Developers or technical users who want the same tool but appreciate clean, fast, no-bloat software
- **Technical comfort:** High
- **Key needs:** Fast page load, clean HTML, no trackers or heavy JS on the public page
- **Pain points:** Existing tools feel overbuilt and slow

---

## 4. MVP Scope

### Core Functionality

| Feature | Status |
|---------|--------|
| ✅ User sign-up with email + password | In scope |
| ✅ Username chosen at sign-up (unique, alphanumeric + hyphens) | In scope |
| ✅ Public profile page at `/{username}` | In scope |
| ✅ Display: avatar, name, bio, stacked link buttons | In scope |
| ✅ Dashboard at `/dashboard` (authenticated) | In scope |
| ✅ Edit profile: name, bio, avatar (file upload) | In scope |
| ✅ Add link (title + URL) | In scope |
| ✅ Delete link | In scope |
| ✅ Reorder links (drag-and-drop via dnd-kit) | In scope |
| ✅ Sign-out | In scope |
| ✅ 404 for unknown usernames | In scope |
| ❌ Analytics / link click tracking | Out of scope |
| ❌ Custom themes or color palettes | Out of scope |
| ❌ Social login (Google, GitHub, Twitter) | Out of scope |
| ❌ Custom domain per user | Out of scope |
| ❌ Link visibility toggle (show/hide) | Out of scope |
| ❌ Multiple profile pages per user | Out of scope |
| ❌ Email verification flow | Out of scope |
| ❌ Password reset | Out of scope |
| ❌ Admin panel / moderation | Out of scope |

### Technical

| Item | Status |
|------|--------|
| ✅ Next.js 16 App Router (TypeScript strict) | In scope |
| ✅ Supabase Auth (email + password) | In scope |
| ✅ Supabase PostgreSQL (profiles + links tables) | In scope |
| ✅ Supabase Storage (avatars bucket) | In scope |
| ✅ TanStack React Query (client-side state) | In scope |
| ✅ API routes for all mutations (no Server Actions) | In scope |
| ✅ shadcn/ui components | In scope |
| ✅ Tailwind CSS v4 | In scope |
| ✅ dnd-kit drag-to-reorder | In scope |
| ✅ Zod validation on all API route inputs | In scope |
| ✅ `proxy.ts` session refresh (Next.js 16) | In scope |
| ❌ Rate limiting (Upstash) | Out of scope |
| ❌ E2E tests (Playwright) | Out of scope |
| ❌ CI/CD pipeline | Out of scope |
| ❌ Edge runtime | Out of scope |

---

## 5. User Stories

### US-01 — Sign Up and Claim Username
**As a new user, I want to sign up with my email, password, and a unique username, so that I immediately have a live public profile I can share.**

- User navigates to `/signup`
- Fills in: email, password (min 8 chars), username (3–30 chars, lowercase alphanumeric + hyphens), name, optional bio
- System checks username uniqueness before submission
- On success: profile row created in DB, redirected to `/dashboard`
- Username is permanent and cannot be changed (MVP)

### US-02 — Log In
**As a returning user, I want to log in with my email and password, so that I can access my dashboard and manage my links.**

- User navigates to `/login`
- Enters email + password
- On success: session cookie set, redirected to `/dashboard`
- On failure: inline error message

### US-03 — View Public Profile
**As a visitor, I want to visit someone's BioTree at `/{username}`, so that I can see all their links in one place and click through to the ones I'm interested in.**

- Page loads avatar, name, bio, and stacked link buttons
- Each button opens the link in a new tab
- Page is fully public — no auth required
- Returns 404 if username doesn't exist

### US-04 — Add a Link
**As an authenticated user, I want to add a new link with a title and URL, so that my visitors can discover it on my public page.**

- From `/dashboard`, user fills in "Add Link" form (title + URL)
- URL is validated (must be a valid URL)
- Link appears at the bottom of the list, immediately visible on public page

### US-05 — Delete a Link
**As an authenticated user, I want to delete a link from my list, so that I can remove outdated or irrelevant content.**

- Each link row in the dashboard has a delete button
- Delete is immediate with optimistic UI update
- Deletion confirmed via toast notification

### US-06 — Reorder Links
**As an authenticated user, I want to drag and drop my links to reorder them, so that I can control which links appear most prominently.**

- Dashboard link list supports drag-to-reorder via dnd-kit
- Reorder is persisted immediately via `PATCH /api/links/reorder`
- Order is reflected on the public page on next load

### US-07 — Edit Profile
**As an authenticated user, I want to update my name, bio, and avatar, so that my public page accurately represents me.**

- Profile form in dashboard: name (required), bio (optional, max 160 chars)
- Changes saved via `PATCH /api/profile`
- Public page reflects changes immediately

### US-08 — Upload Avatar
**As an authenticated user, I want to upload a profile photo, so that my BioTree page feels personal and recognizable.**

- File input in dashboard profile section
- File uploaded to Supabase Storage `avatars` bucket
- Public URL saved to `profiles.avatar_url`
- Avatar displayed as a circle on the public page and dashboard

### US-09 (Technical) — Session Protection
**As the system, I want to protect `/dashboard` so that only authenticated users can access it, redirecting others to `/login`.**

- `proxy.ts` refreshes the session on every request
- Dashboard layout server component verifies session; redirects to `/login` if missing
- API routes return 401 for unauthenticated requests

---

## 6. Core Architecture & Patterns

### Architecture Approach

- **Next.js App Router** with a clear separation: `app/` is routing only; business logic lives in `services/`, `hooks/`, `lib/`, and `components/`
- **API-first mutations**: all create/update/delete operations go through typed API routes (`app/api/`), not Server Actions — consistent with backend patterns and easier to test/debug
- **TanStack React Query** manages all client-side data state: caching, invalidation, optimistic updates, loading/error states
- **Supabase** handles auth, database (PostgreSQL with RLS), and file storage
- **No `src/` directory** — per template convention, all code lives at project root

### Directory Structure

```
biotree/
├── app/                         ← routing only (pages + API routes)
│   ├── layout.tsx               ← root layout: QueryProvider, Toaster
│   ├── page.tsx                 ← redirect: authed→/dashboard, else→/login
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── (protected)/
│   │   └── dashboard/
│   │       ├── layout.tsx       ← session guard → redirect /login
│   │       └── page.tsx
│   ├── [username]/page.tsx      ← public profile (server component)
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
├── hooks/                       ← TanStack Query wrappers
├── services/                    ← pure fetch functions
├── lib/
│   ├── supabase/client.ts
│   ├── supabase/server.ts
│   ├── env.ts
│   └── utils.ts
├── types/
│   ├── globals/env.d.ts
│   ├── api.types.ts
│   └── domain.types.ts
├── constants/query-keys.ts
└── proxy.ts                     ← Next.js 16 session middleware
```

### Key Design Patterns

| Pattern | Where Applied |
|---------|--------------|
| `ApiResponse<T>` typed wrapper | All API route responses |
| Named arrow function exports | All components and hooks |
| Default function exports | Pages and layouts only |
| kebab-case filenames | All files and folders |
| `@/` absolute imports | Cross-folder imports |
| Relative imports | Same-folder only |
| Zod schema validation | Every API route request body |
| Optimistic UI | Delete and reorder mutations |

---

## 7. Features

### Public Profile Page (`/[username]`)
- Server-rendered for SEO and fast initial load
- Circular avatar (fallback to initials if no avatar)
- Name in large heading, bio in muted text below
- Stacked full-width link buttons, each opening `target="_blank" rel="noopener noreferrer"`
- 404 page if username not found in `profiles` table
- No auth required; fully cacheable

### Authentication Pages
- `/login`: email + password form, link to sign-up, inline error handling
- `/signup`: email, password, username, name, bio fields; real-time username availability check; zod validation; redirects to dashboard on success

### Dashboard (`/dashboard`)
**Profile Section:**
- Name and bio text inputs (react-hook-form + zod)
- Avatar: circular preview + file input for upload
- Save triggers `PATCH /api/profile`

**Links Section:**
- `<LinkManager>`: `DndContext` + `SortableContext` from dnd-kit
- Each `<LinkItem>`: drag handle icon, title, URL (truncated), delete button
- `<AddLinkForm>`: title + URL inputs, inline validation, submit adds to top of list
- Reorder persisted on drag end via `PATCH /api/links/reorder`

---

## 8. Technology Stack

### Core Framework
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.2.2 | App Router, API routes, SSR |
| TypeScript | 5.x (strict) | Type safety |
| Tailwind CSS | v4 | Utility-first styling |
| React | 19.x | UI library |

### Backend / Data
| Technology | Purpose |
|------------|---------|
| Supabase Auth (`@supabase/ssr`) | Email + password authentication, session management |
| Supabase PostgreSQL | `profiles` and `links` tables, Row Level Security |
| Supabase Storage | `avatars` bucket, public image hosting |

### Client State
| Technology | Purpose |
|------------|---------|
| `@tanstack/react-query` | Data fetching, caching, mutations, optimistic updates |

### UI Components
| Technology | Purpose |
|------------|---------|
| shadcn/ui | Button, Input, Label, Card, Avatar, Separator |
| `sonner` | Toast notifications |
| `@dnd-kit/core` + `@dnd-kit/sortable` + `@dnd-kit/utilities` | Drag-to-reorder |

### Forms & Validation
| Technology | Purpose |
|------------|---------|
| `react-hook-form` | Form state management |
| `@hookform/resolvers` | Zod adapter for react-hook-form |
| `zod` | Schema validation (API routes + forms) |

### Utilities
| Technology | Purpose |
|---------|---------|
| `clsx` + `tailwind-merge` | Conditional class merging via `cn()` |

---

## 9. Security & Configuration

### Authentication
- Supabase Auth with email + password
- Sessions managed via HTTP-only cookies (`@supabase/ssr`)
- `proxy.ts` refreshes the session on every request (Next.js 16 middleware equivalent)
- Protected routes: `/dashboard` layout checks session server-side, redirects to `/login` if missing
- API routes: every protected handler calls `supabase.auth.getUser()` and returns 401 if no session

### Row Level Security
- `profiles`: public SELECT, owner-only UPDATE (via `auth.uid() = id`)
- `links`: public SELECT, owner-only INSERT/UPDATE/DELETE (via `auth.uid() = user_id`)

### Input Validation
- All API route request bodies validated with Zod schemas before processing
- Username: `/^[a-z0-9-]{3,30}$/` — prevents injection, enforces URL safety
- URLs: `z.string().url()` — ensures valid URL format before storage

### Environment Variables
```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=...
```
Typed in `types/globals/env.d.ts`, validated at runtime with Zod in `lib/env.ts`.

### Storage
- `avatars` bucket is public (read-only without auth)
- Upload path: `{userId}/{uuid}.ext` — isolates each user's files
- 2MB file size limit enforced at Supabase bucket level

### Out of Scope (Security)
- Rate limiting (deferred to post-MVP with Upstash)
- CSRF tokens (mitigated by SameSite cookie policy and Supabase's session model)
- Content moderation / username squatting

---

## 10. API Specification

All responses follow the `ApiResponse<T>` contract:
```ts
type ApiResponse<T> = { success: true; data: T } | { success: false; error: string }
```

### Auth

#### `POST /api/sign-up`
```json
// Request
{ "email": "user@example.com", "password": "secret123", "username": "alice", "name": "Alice", "bio": "Building things." }

// Response 200
{ "success": true, "data": { "userId": "uuid" } }

// Response 400
{ "success": false, "error": "Username already taken" }
```

#### `POST /api/sign-in`
```json
// Request
{ "email": "user@example.com", "password": "secret123" }

// Response 200 — sets session cookie
{ "success": true, "data": { "userId": "uuid" } }

// Response 401
{ "success": false, "error": "Invalid credentials" }
```

#### `POST /api/sign-out`
```json
// Response 200 — clears session cookie
{ "success": true, "data": null }
```

### Profile

#### `GET /api/profile` _(auth required)_
```json
// Response 200
{ "success": true, "data": { "id": "uuid", "username": "alice", "name": "Alice", "bio": "...", "avatar_url": "https://..." } }
```

#### `PATCH /api/profile` _(auth required)_
```json
// Request
{ "name": "Alice Smith", "bio": "Updated bio.", "avatar_url": "https://..." }

// Response 200
{ "success": true, "data": { "id": "uuid", "username": "alice", "name": "Alice Smith", "bio": "Updated bio.", "avatar_url": "https://..." } }
```

### Links

#### `GET /api/links` _(auth required)_
```json
// Response 200
{ "success": true, "data": [{ "id": "uuid", "title": "My Blog", "url": "https://blog.example.com", "order_index": 0 }] }
```

#### `POST /api/links` _(auth required)_
```json
// Request
{ "title": "My Blog", "url": "https://blog.example.com" }

// Response 201
{ "success": true, "data": { "id": "uuid", "title": "My Blog", "url": "https://blog.example.com", "order_index": 5 } }
```

#### `DELETE /api/links/[id]` _(auth required)_
```json
// Response 200
{ "success": true, "data": null }

// Response 404
{ "success": false, "error": "Link not found" }
```

#### `PATCH /api/links/reorder` _(auth required)_
```json
// Request — full ordered array
{ "links": [{ "id": "uuid-1", "order_index": 0 }, { "id": "uuid-2", "order_index": 1 }] }

// Response 200
{ "success": true, "data": null }
```

### Public

#### `GET /api/users/[username]`
```json
// Response 200
{
  "success": true,
  "data": {
    "profile": { "username": "alice", "name": "Alice", "bio": "...", "avatar_url": "https://..." },
    "links": [{ "id": "uuid", "title": "My Blog", "url": "https://...", "order_index": 0 }]
  }
}

// Response 404
{ "success": false, "error": "User not found" }
```

---

## 11. Success Criteria

### MVP Success Definition
A user can go from `/signup` to having a live, shareable public profile with at least one link in under 60 seconds, on a mobile device, with no technical knowledge.

### Functional Requirements
- ✅ Sign-up creates a profile and immediately makes `/{username}` live
- ✅ Dashboard updates (profile, links) are reflected on public page within 1 second
- ✅ Drag-to-reorder persists correctly on page refresh
- ✅ Avatar upload shows image on both dashboard and public page
- ✅ Unauthenticated access to `/dashboard` redirects to `/login`
- ✅ API routes return 401 for unauthenticated mutation requests
- ✅ Unknown usernames return a proper 404 page
- ✅ All link buttons open in a new tab

### Quality Indicators
- TypeScript strict mode with zero `any` types
- All API routes validate input with Zod
- No `console.log` in committed code
- Mobile-first — usable on 375px viewport
- Public page renders without client-side JS (server component)

### User Experience Goals
- Public page feels instant (server-rendered, minimal JS)
- Dashboard feels reactive (optimistic updates via TanStack Query)
- Forms give immediate feedback (inline validation errors)
- Drag-and-drop feels smooth on touch and mouse

---

## 12. Implementation Phases

### Phase 1 — Foundation
**Goal:** Project scaffolded, Supabase connected, env validated, routing skeleton in place.

- ✅ `create-next-app` scaffold in `biotree/`
- ✅ Install all dependencies
- ✅ Init shadcn/ui, add components
- ✅ Create `.env.local` with Supabase keys
- ✅ `lib/env.ts` (Zod runtime validation)
- ✅ `lib/supabase/client.ts` and `lib/supabase/server.ts`
- ✅ `types/globals/env.d.ts`, `types/api.types.ts`, `types/domain.types.ts`
- ✅ `lib/utils.ts` (`cn()`), `constants/query-keys.ts`
- ✅ `proxy.ts` session refresh
- ✅ Run SQL migrations in Supabase, create `avatars` bucket
- ✅ `CLAUDE.md` written for the repo

**Validation:** `npm run dev` starts without errors; Supabase connection verified.

### Phase 2 — Auth + API Routes
**Goal:** Users can sign up, log in, and log out. All API routes are wired and returning correct responses.

- ✅ `POST /api/sign-up`, `POST /api/sign-in`, `POST /api/sign-out`
- ✅ `GET /api/profile`, `PATCH /api/profile`
- ✅ `GET /api/links`, `POST /api/links`, `DELETE /api/links/[id]`, `PATCH /api/links/reorder`
- ✅ `GET /api/users/[username]` (public)
- ✅ `/login` and `/signup` pages (forms + react-hook-form + zod)
- ✅ Dashboard layout session guard

**Validation:** Sign-up creates a `profiles` row; sign-in sets a session cookie; 401 returned on unauthed API calls.

### Phase 3 — Dashboard & Data Layer
**Goal:** Dashboard fully functional — profile editing, avatar upload, link CRUD, drag-to-reorder all working.

- ✅ `services/` layer (auth, profile, links, public)
- ✅ `hooks/` layer (useProfile, useLinks, useAddLink, useDeleteLink, useReorderLinks, useAvatarUpload, useSignIn, useSignUp, useSignOut)
- ✅ `components/providers/query-provider.tsx`
- ✅ `components/dashboard/profile-form.tsx`
- ✅ `components/dashboard/avatar-upload.tsx`
- ✅ `components/dashboard/link-manager.tsx` (dnd-kit)
- ✅ `components/dashboard/link-item.tsx`
- ✅ `components/dashboard/add-link-form.tsx`
- ✅ `/dashboard/page.tsx` — assembles all dashboard sections

**Validation:** Full dashboard flow — add link, delete link, reorder, edit profile, upload avatar — all work and persist.

### Phase 4 — Public Page & Polish
**Goal:** Public profile page complete; UX polished; app production-ready.

- ✅ `components/profile-card.tsx` (avatar + name + bio)
- ✅ `components/link-button.tsx` (styled, hover effects)
- ✅ `/[username]/page.tsx` — server component, fetches profile + links, 404 handling
- ✅ Root `/page.tsx` — session-aware redirect
- ✅ Toasts on all mutations (success + error)
- ✅ Loading and empty states in dashboard
- ✅ Mobile-first styling audit
- ✅ TypeScript strict mode — zero errors
- ✅ Build passes (`npm run build`)

**Validation:** Full end-to-end: sign-up → add links → visit public URL on mobile → all links work in new tab.

---

## 13. Future Considerations

### Post-MVP
- Email verification — confirm email before profile goes live
- Password reset — forgot password flow via Supabase Auth
- Link visibility toggle — show/hide links without deleting
- Rate limiting — Upstash Redis on auth endpoints and link creation

### Growth Features
- Click analytics — track link click counts per user (opt-in, privacy-first)
- Custom themes — choose from 5–10 curated color palettes
- Social link shortcuts — icon-only buttons for Twitter, Instagram, GitHub, etc.
- Link scheduling — set start/end dates for seasonal links

### Platform Features
- Custom domains — map `yourdomain.com` to a BioTree profile
- Social login — Google, GitHub OAuth via Supabase
- QR code generator — generate a scannable QR for the profile URL

---

## 14. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| **Next.js 16 breaking changes** cause build errors | High | High | Always check `node_modules/next/dist/docs/`; `proxy.ts` not `middleware.ts`; await `params` and `cookies()` |
| **shadcn `asChild` not available** breaks link buttons | Medium | Medium | Use `buttonVariants()` applied directly to `<Link>` — never `<Button asChild>` |
| **Supabase RLS misconfiguration** exposes private data | Low | High | Test RLS policies with an anonymous client after migration; public routes should only return non-sensitive fields |
| **Avatar upload size** causes slow public page | Medium | Medium | 2MB limit enforced at bucket level; use `next/image` with width/height constraints on public page |
| **Username squatting** — desirable names registered speculatively | Medium | Low | No mitigation needed for MVP; revisit in post-MVP moderation phase |

---

## 15. Appendix

### Related Documents
- [Implementation Plan](.claude/plans/compressed-dancing-quilt.md)

### SQL Migrations
See [Implementation Plan](.claude/plans/compressed-dancing-quilt.md) for the full migration SQL to run in the Supabase SQL editor.

### Key Dependencies

| Package | Purpose |
|---------|---------|
| `@supabase/ssr` | Supabase Auth + DB client for Next.js |
| `@tanstack/react-query` | Client data fetching and caching |
| `@dnd-kit/sortable` | Drag-to-reorder UI |
| `react-hook-form` | Form state management |
| `zod` | Schema validation |
| `sonner` | Toast notifications |

### Environment Variables Required

```env
NEXT_PUBLIC_SUPABASE_URL=          # Supabase project Settings > API
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=  # Supabase project Settings > API
```
