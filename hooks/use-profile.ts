import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import { fetchProfile, updateProfile } from "@/services/profile.service";
import type { UpdateProfileDto } from "@/services/profile.service";

export const useProfile = () =>
  useQuery({
    queryKey: QUERY_KEYS.profile,
    queryFn: fetchProfile,
  });

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateProfileDto) => updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.profile });
    },
  });
};
