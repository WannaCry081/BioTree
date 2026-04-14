import { z } from "zod";
import { NextResponse } from "next/server";

import { createSupabaseServer } from "@/lib/supabase/server";

import type { ApiResponse } from "@/types/api.types";

const signInSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = signInSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: parsed.error.issues[0].message },
      { status: 400 },
    );
  }

  const { email, password } = parsed.data;
  const supabase = await createSupabaseServer();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: error.message },
      { status: 401 },
    );
  }

  return NextResponse.json<ApiResponse<{ message: string }>>(
    {
      success: true,
      data: { message: "Signed in successfully" },
    },
    { status: 200 },
  );
}
