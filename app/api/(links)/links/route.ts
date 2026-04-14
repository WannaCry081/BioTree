import { z } from "zod";
import { NextResponse } from "next/server";

import { createSupabaseServer } from "@/lib/supabase/server";

import type { ApiResponse } from "@/types/api.types";
import type { Link } from "@/types/domain.types";

const addLinkSchema = z.object({
  title: z.string().min(1).max(60),
  url: z.string().url(),
  image_url: z
    .url()
    .optional()
    .or(z.literal(""))
    .transform((v) => v || null),
  category: z
    .string()
    .max(40)
    .optional()
    .transform((v) => v || null),
  icon: z
    .string()
    .optional()
    .transform((v) => v || null),
});

export async function GET() {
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

  const { data, error } = await supabase
    .from("links")
    .select("*")
    .eq("user_id", user.id)
    .order("order_index");

  if (error) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: error.message },
      { status: 500 },
    );
  }

  return NextResponse.json<ApiResponse<Link[]>>(
    {
      success: true,
      data: data ?? [],
    },
    {
      status: 200,
    },
  );
}

export async function POST(request: Request) {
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
  const parsed = addLinkSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: parsed.error.issues[0].message },
      { status: 400 },
    );
  }

  // Get current max order_index for this user
  const { data: existing } = await supabase
    .from("links")
    .select("order_index")
    .eq("user_id", user.id)
    .order("order_index", { ascending: false })
    .limit(1);

  const nextIndex =
    existing && existing.length > 0 ? existing[0].order_index + 1 : 0;

  const { data, error } = await supabase
    .from("links")
    .insert({
      ...parsed.data,
      user_id: user.id,
      order_index: nextIndex,
    })
    .select()
    .single();

  if (error || !data) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: error?.message ?? "Insert failed" },
      { status: 500 },
    );
  }

  return NextResponse.json<ApiResponse<Link>>(
    { success: true, data },
    { status: 201 },
  );
}
