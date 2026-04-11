# BioTree

A multi-user link-in-bio web app. Each user claims a username and gets a public profile at `/{username}` with their avatar, background image, bio, and a list of clickable links. Authenticated users manage everything from a dashboard.

## Tech Stack

|                         |                                       |
| ----------------------- | ------------------------------------- |
| **Framework**           | Next.js 16.2.2 (App Router), React 19 |
| **Language**            | TypeScript (strict)                   |
| **Auth / DB / Storage** | Supabase (`@supabase/ssr`)            |
| **ORM / Migrations**    | Drizzle ORM + drizzle-kit             |
| **Data Fetching**       | TanStack React Query v5               |
| **UI**                  | shadcn/ui + Tailwind CSS v4           |
| **Drag & Drop**         | @dnd-kit/core + @dnd-kit/sortable     |
| **Forms**               | react-hook-form + Zod                 |
| **Toasts**              | sonner                                |
| **Package Manager**     | pnpm 9                                |

## Features

- Email + password sign-up and sign-in
- Claim a unique username on registration
- Public profile page at `/{username}` — avatar, background image, bio, categorized links
- Dashboard to edit profile, upload avatar and background, manage links
- Drag-to-reorder links with optimistic updates (no save button)
- Social icon shortcuts (GitHub, Twitter, Instagram, etc.)
- Dark / light mode

## Prerequisites

- Node.js 20+
- pnpm 9 (`npm i -g pnpm@9`)
- A [Supabase](https://supabase.com) project

## Local Setup

```bash
# 1. Clone and install
git clone https://www.github.com/wannacry081/biotree
cd biotree
pnpm install

# 2. Configure environment
cp .env.example .env.local
# Fill in the values (see Environment Variables below)

# 3. Push the schema to your Supabase database
pnpm db:push

# 4. Start the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable                                       | Description                                                                   |
| ---------------------------------------------- | ----------------------------------------------------------------------------- |
| `NEXT_PUBLIC_APP_URL`                          | Public URL of the app (`http://localhost:3000` locally)                       |
| `NEXT_PUBLIC_SUPABASE_URL`                     | Your Supabase project URL                                                     |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY` | Supabase anon / publishable key                                               |
| `DATABASE_URL`                                 | PostgreSQL connection string (use the transaction pooler on port 6543)        |
| `DATABASE_DIRECT_URL`                          | Direct PostgreSQL connection (port 5432) — used by drizzle-kit for migrations |

> **Note:** The Supabase key variable is `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`, not the conventional `ANON_KEY`.

## Commands

Run all commands from the `biotree/` directory.

```bash
pnpm dev          # Start dev server
pnpm build        # Production build
pnpm start        # Start production server
pnpm lint         # ESLint
npx tsc --noEmit  # Type check

pnpm db:generate  # Generate Drizzle migration files
pnpm db:push      # Push schema changes to the database
pnpm db:pull      # Pull schema from the database
pnpm db:studio    # Open Drizzle Studio (local DB browser)
```

## Supabase Setup

After creating your project, configure the following in the Supabase dashboard:

1. **Storage buckets** — create `avatars` and `backgrounds` as public buckets
2. **RLS policies:**
   - `profiles`: public SELECT, owner-only UPDATE
   - `links`: public SELECT, owner-only INSERT/UPDATE/DELETE
3. **Database trigger** — `handle_new_user` on `auth.users` INSERT to auto-create a row in `profiles`

The SQL for the trigger:

```sql
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username, name)
  values (new.id, new.raw_user_meta_data->>'username', new.raw_user_meta_data->>'username');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

## Project Structure

```
biotree/
├── app/                    ← Routes, pages, layouts, API routes
│   ├── (auth)/             ← /login, /signup
│   ├── (protected)/        ← /dashboard (session-guarded)
│   ├── [username]/         ← Public profile page
│   └── api/                ← REST API routes
├── components/             ← UI components
│   └── dashboard/          ← Dashboard-specific components
├── hooks/                  ← TanStack Query custom hooks
├── services/               ← Pure fetch functions (call API routes)
├── lib/                    ← Supabase clients, env validation, utilities
├── types/                  ← Domain types, API response types
├── constants/              ← Query keys, social icon definitions
├── db/                     ← Drizzle schema and migrations
└── proxy.ts                ← Session refresh middleware (Next.js 16)
```

## Deployment

Deploy to Vercel in one step:

1. Push the repo to GitHub
2. Import into Vercel — set the **Root Directory** to `biotree`
3. Add all environment variables in the Vercel project settings
4. Deploy

The `pnpm build` command is used automatically.
