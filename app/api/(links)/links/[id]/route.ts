import { NextResponse } from "next/server";

import { createSupabaseServer } from "@/lib/supabase/server";

import type { ApiResponse } from "@/types/api.types";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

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

  const { data: link } = await supabase
    .from("links")
    .select("user_id")
    .eq("id", id)
    .single();

  if (!link) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: "Not found" },
      { status: 404 },
    );
  }

  if (link.user_id !== user.id) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: "Forbidden" },
      { status: 403 },
    );
  }

  const { error } = await supabase.from("links").delete().eq("id", id);

  if (error) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: error.message },
      { status: 500 },
    );
  }

  return NextResponse.json<ApiResponse<{ message: string }>>(
    {
      success: true,
      data: { message: "Link deleted" },
    },
    { status: 200 },
  );
}
