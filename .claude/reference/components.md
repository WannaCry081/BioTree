# Frontend Component Guidelines

> **When to read this:** Before creating or modifying any file in `components/`, `hooks/`, `services/`, or any page/layout in `app/`.

---

## Component Anatomy

Every reusable component follows this structure:

```tsx
// components/dashboard/link-item.tsx

"use client"; // only when using browser APIs, state, or event handlers

import { cn } from "@/lib/utils";
import type { Link } from "@/types/domain.types";

interface LinkItemProps {
  link: Link;
  onDelete: (id: string) => void;
}

export const LinkItem = ({ link, onDelete }: LinkItemProps) => {
  const handleDelete = () => onDelete(link.id);

  return (
    <div className={cn("flex items-center gap-2", "rounded-md border p-3")}>
      {/* ... */}
    </div>
  );
};
```

### Rules

- **Named arrow function export** for all reusable components — never `export default` from `components/`
- **Default function export** for pages and layouts only (`app/**/page.tsx`, `app/**/layout.tsx`)
- **Props interface** always declared above the component, never inline
- `interface` for props and object shapes; `type` for unions/intersections
- Event handlers are unexported arrow functions inside the component (`const handleX = () => ...`)

---

## Server vs. Client Components

| Criterion | Server Component | Client Component |
|-----------|-----------------|-----------------|
| Default | Yes — omit directive | No — add `"use client"` |
| Uses `useState` / `useEffect` | No | Yes |
| Uses browser APIs | No | Yes |
| Uses TanStack Query hooks | No | Yes |
| Receives event handlers as props | No | Yes |
| Reads from Supabase server client | Yes | No |

**Push `"use client"` as far down the tree as possible.** If only a button inside a card needs interactivity, extract the button into its own client component rather than marking the whole card.

---

## Styling

- **Tailwind utility classes inline** — no separate CSS files per component
- Use `cn()` from `@/lib/utils` for all conditional or combined classes:

```tsx
// ✅ Correct
<div className={cn("base-class", isActive && "active-class", className)} />

// ❌ Avoid
<div className={`base-class ${isActive ? "active-class" : ""}`} />
```

- shadcn/ui is the component base — extend it, don't recreate it
- `Button` does **not** support `asChild` — use `buttonVariants()` for link-buttons:

```tsx
import { buttonVariants } from "@/components/ui/button";

// ✅ Correct
<Link href={url} className={buttonVariants({ variant: "outline" })}>Visit</Link>

// ❌ Will not work
<Button asChild><Link href={url}>Visit</Link></Button>
```

---

## Data Fetching Pattern

All client-side data fetching follows a three-layer pattern:

```
services/  →  pure fetch functions (no React)
hooks/     →  TanStack Query wrappers (useQuery / useMutation)
components/ → consume hooks, render UI
```

### Service layer (`services/*.service.ts`)

```ts
// services/links.service.ts
export async function fetchLinks(): Promise<Link[]> {
  const res = await fetch("/api/links");
  const json: ApiResponse<Link[]> = await res.json();
  if (!json.success) throw new Error(json.error);
  return json.data;
}
```

- Pure functions — no hooks, no React imports
- Always unwrap `ApiResponse<T>` and throw on `success: false`
- File name: `{feature}.service.ts`

### Hook layer (`hooks/use-*.ts`)

```ts
// hooks/use-links.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import { fetchLinks, addLink } from "@/services/links.service";

export const useLinks = () =>
  useQuery({ queryKey: QUERY_KEYS.links, queryFn: fetchLinks });

export const useAddLink = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addLink,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.links }),
  });
};
```

- Always import query keys from `@/constants/query-keys` — never inline strings
- Invalidate the relevant key(s) in `onSuccess` for every mutation
- File name: `use-{feature}.ts`

### Component layer

```tsx
export const LinkManager = () => {
  const { data: links, isLoading } = useLinks();
  const { mutate: addLink, isPending } = useAddLink();

  if (isLoading) return <Skeleton />;
  return (/* ... */);
};
```

- Components own layout and interaction only — no raw `fetch` calls
- Use `isLoading` / `isPending` states to show loading UI

---

## Forms

All forms use **react-hook-form + zod**:

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  title: z.string().min(1).max(100),
  url: z.string().url(),
});

type FormValues = z.infer<typeof schema>;

export const AddLinkForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (values: FormValues) => { /* call mutation */ };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("title")} />
      {errors.title && <p>{errors.title.message}</p>}
    </form>
  );
};
```

- Zod schema defined at module level (not inside the component)
- Derive the form type with `z.infer<typeof schema>` — no separate interface

---

## Drag-and-Drop (dnd-kit)

- Use `@dnd-kit/core` + `@dnd-kit/sortable` for reorderable lists
- Wrap the sortable list in `<DndContext>` + `<SortableContext>`
- Each item implements `useSortable` and applies `attributes`, `listeners`, `setNodeRef`, `style` (transform + transition)
- On `onDragEnd`, call the reorder API mutation, then invalidate the links query key

---

## Toast Notifications

Use **sonner** for all feedback toasts:

```ts
import { toast } from "sonner";

toast.success("Link added");
toast.error("Something went wrong");
```

- Success toasts on confirmed mutations
- Error toasts in mutation `onError` callbacks
- Never use `alert()` or `console.log` for user feedback

---

## File & Folder Checklist

Before creating a new component file:

- [ ] File name is kebab-case: `link-item.tsx`
- [ ] Lives in `components/` (or the appropriate subfolder like `components/dashboard/`)
- [ ] Props declared as a named `interface` above the component
- [ ] Export is a named arrow function: `export const MyComponent = () => {}`
- [ ] `"use client"` added only if the component uses hooks, state, or browser APIs
- [ ] No raw `fetch` inside the component — use a hook from `hooks/`
- [ ] Styling via Tailwind + `cn()` only — no inline styles, no CSS modules
