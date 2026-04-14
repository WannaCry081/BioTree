import { NextResponse } from "next/server";

import { createSupabaseServer } from "@/lib/supabase/server";

import type { ApiResponse } from "@/types/api.types";
import type { PublicProfileData } from "@/types/domain.types";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ username: string }> },
) {
  const { username } = await params;

  const supabase = await createSupabaseServer();

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("username", username)
    .single();

  if (profileError || !profile) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: "User not found" },
      { status: 404 },
    );
  }

  const { data: links, error: linksError } = await supabase
    .from("links")
    .select("*")
    .eq("user_id", profile.id)
    .order("order_index");

  if (linksError) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: linksError.message },
      { status: 500 },
    );
  }

  return NextResponse.json<ApiResponse<PublicProfileData>>(
    {
      success: true,
      data: { profile, links: links ?? [] },
    },
    { status: 200 },
  );
}
