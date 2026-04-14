import Image from "next/image";

import type { Profile } from "@/types/domain.types";

interface ProfileCardProps {
  profile: Profile;
}

export const ProfileCard = ({ profile }: ProfileCardProps) => {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      {profile.avatar_url ? (
        <div className="relative size-24 overflow-hidden rounded-full border">
          <Image
            src={profile.avatar_url}
            alt={profile.name}
            fill
            loading="eager"
            sizes="96px"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="flex size-24 items-center justify-center rounded-full border bg-muted text-2xl font-semibold text-muted-foreground">
          {profile.name.charAt(0).toUpperCase()}
        </div>
      )}
      <div>
        <h1 className="text-xl font-bold">{profile.name}</h1>
        {profile.bio && (
          <p className="mt-1 text-sm text-muted-foreground">{profile.bio}</p>
        )}
      </div>
    </div>
  );
};
