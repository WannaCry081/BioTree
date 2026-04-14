"use client";

import Image from "next/image";
import { useRef } from "react";
import { toast } from "sonner";

import { useProfile } from "@/hooks/use-profile";
import { useAvatarUpload } from "@/hooks/use-avatar-upload";

import { Button } from "@/components/ui/button";

export const AvatarUpload = () => {
  const { data: profile } = useProfile();
  const { mutate: uploadAvatar, isPending } = useAvatarUpload();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!profile) {
      toast.error("Profile is still loading. Try again in a moment.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2MB");
      return;
    }

    uploadAvatar(
      { file, userId: profile.id },
      {
        onSuccess: () => toast.success("Avatar updated"),
        onError: (err) => toast.error(err.message),
      },
    );
  };

  return (
    <div className="flex items-center gap-4">
      <div className="relative h-16 w-16 overflow-hidden rounded-full border bg-muted">
        {profile?.avatar_url ? (
          <Image
            src={profile.avatar_url}
            alt={profile.name}
            fill
            sizes="64px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-lg font-semibold text-muted-foreground">
            {profile?.name?.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      <div>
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
          disabled={isPending || !profile}
          onClick={() => inputRef.current?.click()}
        >
          {isPending ? "Uploading..." : "Change avatar"}
        </Button>
        <p className="mt-1 text-xs text-muted-foreground">Max 2MB</p>
      </div>
    </div>
  );
};
