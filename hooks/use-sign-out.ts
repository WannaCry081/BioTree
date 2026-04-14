import { useMutation } from "@tanstack/react-query";

import { signOut } from "@/services/auth.service";

import { getQueryClient } from "@/lib/tanstack/get-query-client";

export const useSignOut = () => {
  const queryClient = getQueryClient();
  return useMutation({
    mutationFn: signOut,
    onSuccess: () => {
      queryClient.clear();
    },
  });
};
