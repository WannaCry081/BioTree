import { z } from "zod";
import { NextResponse } from "next/server";

import { createSupabaseServer } from "@/lib/supabase/server";

import type { ApiResponse } from "@/types/api.types";

const reorderSchema = z.object({
  links: z.array(
    z.object({
      id: z.string().uuid(),
      order_index: z.number().int().min(0),
    }),
  ),
});

export async function PATCH(request: Request) {
  const supabase = await createSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: "Unauthorized" },
      { status: 401 },
    );
  }

  const body = await request.json();
  const parsed = reorderSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: parsed.error.issues[0].message },
      { status: 400 },
    );
  }

  // Update each link's order_index
  const updates = parsed.data.links.map(({ id, order_index }) =>
    supabase
      .from("links")
      .update({ order_index })
      .eq("id", id)
      .eq("user_id", user.id),
  );

  const results = await Promise.all(updates);
  const failed = results.find((r) => r.error);

  if (failed?.error) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: failed.error.message },
      { status: 500 },
    );
  }

  return NextResponse.json<ApiResponse<{ message: string }>>(
    {
      success: true,
      data: { message: "Links reordered" },
    },
    {
      status: 200,
    },
  );
}
