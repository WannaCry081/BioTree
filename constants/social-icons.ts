import {
  Github,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Facebook,
  Mail,
  Globe,
  Music2,
  type LucideIcon,
} from "lucide-react";

export interface SocialIconDef {
  label: string;
  icon: LucideIcon;
}

export const SOCIAL_ICONS: Record<string, SocialIconDef> = {
  github: { label: "GitHub", icon: Github },
  twitter: { label: "Twitter / X", icon: Twitter },
  instagram: { label: "Instagram", icon: Instagram },
  linkedin: { label: "LinkedIn", icon: Linkedin },
  youtube: { label: "YouTube", icon: Youtube },
  facebook: { label: "Facebook", icon: Facebook },
  tiktok: { label: "TikTok", icon: Music2 },
  email: { label: "Email", icon: Mail },
  website: { label: "Website", icon: Globe },
} as const;

export const SOCIAL_ICON_KEYS = Object.keys(SOCIAL_ICONS) as Array<
  keyof typeof SOCIAL_ICONS
>;
