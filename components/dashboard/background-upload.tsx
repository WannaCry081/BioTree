"use client";

import { useRef } from "react";
import { toast } from "sonner";
import { ImageIcon, X } from "lucide-react";

import { Button } from "@/components/ui/button";

import { updateProfile } from "@/services/profile.service";

import { useProfile } from "@/hooks/use-profile";

import { QUERY_KEYS } from "@/constants/query-keys";

import { createSupabaseClient } from "@/lib/supabase/client";
import { getQueryClient } from "@/lib/tanstack/get-query-client";

export const BackgroundUpload = () => {
  const { data: profile } = useProfile();
  const queryClient = getQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!profile) {
      toast.error("Profile is still loading. Try again in a moment.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }

    try {
      const supabase = createSupabaseClient();
      const ext = file.name.split(".").pop();
      const path = `${profile.id}/${crypto.randomUUID()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(path, file);

      if (uploadError) throw new Error(uploadError.message);

      const { data: urlData } = supabase.storage
        .from("avatars")
        .getPublicUrl(path);

      await updateProfile({ background_url: urlData.publicUrl });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.profile });
      toast.success("Background updated");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    }
  };

  const handleRemove = async () => {
    if (!profile) return;
    try {
      await updateProfile({ background_url: "" });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.profile });
      toast.success("Background removed");
    } catch {
      toast.error("Failed to remove background");
    }
  };

  return (
    <div className="space-y-3">
      {profile?.background_url ? (
        <div className="relative h-28 w-full overflow-hidden rounded-md border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.background_url}
            alt="Background"
            className="h-full w-full object-cover"
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute right-2 top-2 h-7 w-7"
            onClick={handleRemove}
            aria-label="Remove background"
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      ) : (
        <div className="flex h-28 w-full items-center justify-center rounded-md border border-dashed bg-muted/40">
          <div className="flex flex-col items-center gap-1 text-muted-foreground">
            <ImageIcon className="h-6 w-6" />
            <p className="text-xs">No background set</p>
          </div>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={!profile}
        onClick={() => inputRef.current?.click()}
      >
        {profile?.background_url ? "Change background" : "Upload background"}
      </Button>
      <p className="text-xs text-muted-foreground">
        Max 5MB. Displayed behind your profile.
      </p>
    </div>
  );
};
