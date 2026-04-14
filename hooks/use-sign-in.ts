import { useMutation } from "@tanstack/react-query";

import { signIn } from "@/services/auth.service";

export const useSignIn = () =>
  useMutation({
    mutationFn: signIn,
  });
