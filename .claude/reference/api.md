# API Route Guidelines

> **When to read this:** Before creating or modifying any file under `app/api/`.

---

## Route File Structure

All API routes live in `app/api/` grouped by feature using route groups:

```
app/api/
├── (auth)/
│   ├── sign-in/route.ts
│   ├── sign-up/route.ts
│   └── sign-out/route.ts
├── (profile)/
│   └── profile/route.ts
├── (links)/
│   ├── links/route.ts
│   ├── links/[id]/route.ts
│   └── links/reorder/route.ts
└── (public)/
    └── users/[username]/route.ts
```

- No Server Actions — **API routes only**
- Route groups `(name)` are organizational only — they do not affect the URL
- One feature per group folder; add new groups when adding new feature domains

---

## Response Shape

Every route returns `ApiResponse<T>` from `@/types/api.types.ts`:

```ts
// types/api.types.ts
export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };
```

```ts
// ✅ Success
return NextResponse.json<ApiResponse<Link>>({ success: true, data: link }, { status: 201 });

// ✅ Error
return NextResponse.json<ApiResponse<never>>({ success: false, error: "Not found" }, { status: 404 });

// ❌ Never return raw data or untyped shapes
return NextResponse.json({ id: 1, title: "foo" });
```

**Always pass the generic to `NextResponse.json<ApiResponse<T>>`** — this catches shape mismatches at compile time.

---

## Standard HTTP Status Codes

| Situation | Status |
|-----------|--------|
| Successful GET / read | 200 |
| Successful POST / create | 201 |
| Successful DELETE (no body needed) | 200 or 204 |
| Validation error (bad request body) | 400 |
| Unauthenticated | 401 |
| Authenticated but not authorized (wrong owner) | 403 |
| Resource not found | 404 |
| Unexpected server error | 500 |

---

## Authentication Check

Every protected route must verify the session **before** any other logic:

```ts
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import type { ApiResponse } from "@/types/api.types";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  // ... handler logic
}
```

- Import `createClient` from `@/lib/supabase/server` (not the browser client)
- Never trust `user.id` from the request body — always use `user.id` from `getUser()`
- `createClient()` is async in Next.js 16 — always `await` it

---

## Request Body Validation

Always validate request bodies with Zod before touching the database:

```ts
import { z } from "zod";

const bodySchema = z.object({
  title: z.string().min(1).max(100),
  url: z.string().url(),
});

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json<ApiResponse<never>>(
    { success: false, error: "Unauthorized" }, { status: 401 }
  );

  const body = await request.json();
  const parsed = bodySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: parsed.error.issues[0].message },
      { status: 400 }
    );
  }

  const { title, url } = parsed.data;
  // ... proceed with validated data
}
```

- Zod schema defined at module level (not inside the handler)
- Use `safeParse` — never `parse` (which throws on failure)
- Return the first Zod issue message as the error string

---

## Dynamic Route Params (Next.js 16)

Params are a `Promise` in Next.js 16 — always `await` them:

```ts
// app/api/(links)/links/[id]/route.ts
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params; // ← must await
  // ...
}
```

---

## Ownership Check

For routes that mutate a resource owned by a user, verify ownership after the auth check:

```ts
const { data: link } = await supabase
  .from("links")
  .select("user_id")
  .eq("id", id)
  .single();

if (!link) return NextResponse.json<ApiResponse<never>>(
  { success: false, error: "Not found" }, { status: 404 }
);

if (link.user_id !== user.id) return NextResponse.json<ApiResponse<never>>(
  { success: false, error: "Forbidden" }, { status: 403 }
);
```

- **Never rely on RLS alone** for ownership in mutation routes — check explicitly
- Return 404 (not 403) when the resource doesn't exist, to avoid leaking existence

---

## Complete Route Template

```ts
// app/api/(links)/links/route.ts
import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import type { ApiResponse } from "@/types/api.types";
import type { Link } from "@/types/domain.types";

const bodySchema = z.object({
  title: z.string().min(1).max(100),
  url: z.string().url(),
});

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return NextResponse.json<ApiResponse<never>>(
    { success: false, error: "Unauthorized" }, { status: 401 }
  );

  const { data, error } = await supabase
    .from("links")
    .select("*")
    .eq("user_id", user.id)
    .order("order_index");

  if (error) return NextResponse.json<ApiResponse<never>>(
    { success: false, error: error.message }, { status: 500 }
  );

  return NextResponse.json<ApiResponse<Link[]>>({ success: true, data: data ?? [] });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return NextResponse.json<ApiResponse<never>>(
    { success: false, error: "Unauthorized" }, { status: 401 }
  );

  const body = await request.json();
  const parsed = bodySchema.safeParse(body);

  if (!parsed.success) return NextResponse.json<ApiResponse<never>>(
    { success: false, error: parsed.error.issues[0].message }, { status: 400 }
  );

  const { data, error } = await supabase
    .from("links")
    .insert({ ...parsed.data, user_id: user.id })
    .select()
    .single();

  if (error) return NextResponse.json<ApiResponse<never>>(
    { success: false, error: error.message }, { status: 500 }
  );

  return NextResponse.json<ApiResponse<Link>>({ success: true, data }, { status: 201 });
}
```

---

## Checklist Before Shipping a Route

- [ ] Auth check is the **first** thing in the handler
- [ ] Request body validated with Zod `safeParse` before any DB call
- [ ] Ownership verified for mutation routes (not just RLS)
- [ ] All responses use `ApiResponse<T>` wrapper with correct HTTP status
- [ ] Dynamic params are `await`-ed (`const { id } = await params`)
- [ ] `createClient()` is `await`-ed
- [ ] No `console.log` left in the handler
- [ ] Supabase errors are caught and returned as `{ success: false, error: ... }`
