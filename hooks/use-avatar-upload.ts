import { useMutation } from "@tanstack/react-query";

import { updateProfile } from "@/services/profile.service";

import { QUERY_KEYS } from "@/constants/query-keys";

import { createSupabaseClient } from "@/lib/supabase/client";
import { getQueryClient } from "@/lib/tanstack/get-query-client";

export const useAvatarUpload = () => {
  const queryClient = getQueryClient();

  return useMutation({
    mutationFn: async ({ file, userId }: { file: File; userId: string }) => {
      const supabase = createSupabaseClient();
      const ext = file.name.split(".").pop();
      const path = `${userId}/${crypto.randomUUID()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(path, file);

      if (uploadError) throw new Error(uploadError.message);

      const { data: urlData } = supabase.storage
        .from("avatars")
        .getPublicUrl(path);

      await updateProfile({ avatar_url: urlData.publicUrl });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.profile });
    },
  });
};
