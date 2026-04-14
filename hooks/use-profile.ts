import { useQuery, useMutation } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/constants/query-keys";

import { fetchProfile, updateProfile } from "@/services/profile.service";
import type { UpdateProfileDto } from "@/services/profile.service";

import { getQueryClient } from "@/lib/tanstack/get-query-client";

export const useProfile = () =>
  useQuery({
    queryKey: QUERY_KEYS.profile,
    queryFn: fetchProfile,
  });

export const useUpdateProfile = () => {
  const queryClient = getQueryClient();
  return useMutation({
    mutationFn: (data: UpdateProfileDto) => updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.profile });
    },
  });
};
