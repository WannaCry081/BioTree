import { NextResponse } from "next/server";

import { createSupabaseServer } from "@/lib/supabase/server";

import type { ApiResponse } from "@/types/api.types";

export async function POST() {
  const supabase = await createSupabaseServer();
  await supabase.auth.signOut();

  return NextResponse.json<ApiResponse<{ message: string }>>(
    {
      success: true,
      data: { message: "Signed out successfully" },
    },
    {
      status: 200,
    },
  );
}
