import { PropsWithChildren } from "react";
import { redirect } from "next/navigation";

import { createSupabaseServer } from "@/lib/supabase/server";

export default async function Layout({ children }: PropsWithChildren) {
  const supabase = await createSupabaseServer();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return <>{children}</>;
}
