export interface Profile {
  id: string;
  username: string;
  name: string;
  bio: string;
  avatar_url: string;
  background_url: string | null;
}

export interface Link {
  id: string;
  user_id: string;
  title: string;
  url: string;
  order_index: number;
  created_at: string;
  image_url: string | null;
  category: string | null;
  icon: string | null;
}

export interface PublicProfileData {
  profile: Profile;
  links: Link[];
}
