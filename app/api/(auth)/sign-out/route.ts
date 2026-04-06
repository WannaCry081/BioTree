import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { ApiResponse } from "@/types/api.types";

export async function POST() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  return NextResponse.json<ApiResponse<{ message: string }>>(
    { success: true, data: { message: "Signed out successfully" } }
  );
}
