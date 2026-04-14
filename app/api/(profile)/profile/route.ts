import { z } from "zod";
import { NextResponse } from "next/server";

import { createSupabaseServer } from "@/lib/supabase/server";

import type { ApiResponse } from "@/types/api.types";
import type { Profile } from "@/types/domain.types";

const updateProfileSchema = z.object({
  name: z.string().min(1).max(60).optional(),
  bio: z.string().max(160).optional(),
  avatar_url: z.union([z.url(), z.literal("")]).optional(),
  background_url: z.union([z.url(), z.literal(""), z.null()]).optional(),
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
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error || !data) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: error?.message ?? "Profile not found" },
      { status: 404 },
    );
  }

  return NextResponse.json<ApiResponse<Profile>>({ success: true, data });
}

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
  const parsed = updateProfileSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: parsed.error.issues[0].message },
      { status: 400 },
    );
  }

  const updateData = {
    ...parsed.data,
    ...("background_url" in parsed.data
      ? { background_url: parsed.data.background_url || null }
      : {}),
  };

  const { data, error } = await supabase
    .from("profiles")
    .update(updateData)
    .eq("id", user.id)
    .select()
    .single();

  if (error || !data) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: error?.message ?? "Update failed" },
      { status: 500 },
    );
  }

  return NextResponse.json<ApiResponse<Profile>>({ success: true, data });
}
