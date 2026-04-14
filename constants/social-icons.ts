interface SocialIconDef {
  label: string;
  src: `/SVG/${string}.svg`;
}

export const SOCIAL_ICONS = {
  github: { label: "GitHub", src: "/SVG/github.svg" },
  twitter: { label: "Twitter / X", src: "/SVG/x.svg" },
  instagram: { label: "Instagram", src: "/SVG/instagram.svg" },
  linkedin: { label: "LinkedIn", src: "/SVG/linkedin.svg" },
  youtube: { label: "YouTube", src: "/SVG/youtube.svg" },
  facebook: { label: "Facebook", src: "/SVG/facebook.svg" },
  tiktok: { label: "TikTok", src: "/SVG/tiktok.svg" },
  email: { label: "Email", src: "/SVG/mail.svg" },
  website: { label: "Website", src: "/SVG/globe.svg" },
} as const satisfies Record<string, SocialIconDef>;

export type SocialIconKey = keyof typeof SOCIAL_ICONS;

export const SOCIAL_ICON_KEYS = Object.keys(SOCIAL_ICONS) as SocialIconKey[];

export const isSocialIconKey = (value: string): value is SocialIconKey =>
  Object.prototype.hasOwnProperty.call(SOCIAL_ICONS, value);

export const getSocialIcon = (value?: string | null) => {
  if (!value || !isSocialIconKey(value)) {
    return null;
  }

  return SOCIAL_ICONS[value];
};
