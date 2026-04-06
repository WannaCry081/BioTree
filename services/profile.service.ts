import { fetchApi } from "@/lib/api";
import type { Profile } from "@/types/domain.types";

export async function fetchProfile(): Promise<Profile> {
  return fetchApi<Profile>("/api/profile");
}

export type UpdateProfileDto = Partial<
  Pick<Profile, "name" | "bio" | "avatar_url" | "background_url">
>;

export async function updateProfile(data: UpdateProfileDto): Promise<Profile> {
  return fetchApi<Profile>("/api/profile", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
