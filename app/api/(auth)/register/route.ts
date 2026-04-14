import { z } from "zod";
import { NextResponse } from "next/server";

import { createSupabaseServer } from "@/lib/supabase/server";

import type { ApiResponse } from "@/types/api.types";

const signUpSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
  username: z
    .string()
    .regex(
      /^[a-z0-9-]{3,30}$/,
      "Username must be 3-30 lowercase alphanumeric characters or hyphens",
    ),
  name: z.string().min(1).max(60),
  bio: z.string().max(160).optional(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = signUpSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: parsed.error.issues[0].message },
      { status: 400 },
    );
  }

  const { email, password, username, name, bio } = parsed.data;

  const supabase = await createSupabaseServer();

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username, name, bio: bio ?? "" },
    },
  });

  if (error) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: error.message },
      { status: 400 },
    );
  }

  return NextResponse.json<ApiResponse<{ message: string }>>(
    { success: true, data: { message: "Account created successfully" } },
    { status: 201 },
  );
}
