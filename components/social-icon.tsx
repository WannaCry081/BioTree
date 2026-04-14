import type { CSSProperties, HTMLAttributes } from "react";

import { getSocialIcon } from "@/constants/social-icons";
import { cn } from "@/lib/utils";

interface SocialIconProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  icon: string;
}

const getMaskStyle = (src: string): CSSProperties => ({
  WebkitMaskImage: `url("${src}")`,
  maskImage: `url("${src}")`,
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
  WebkitMaskSize: "contain",
  maskSize: "contain",
});

export const SocialIcon = ({
  icon,
  className,
  style,
  ...props
}: SocialIconProps) => {
  const definition = getSocialIcon(icon);

  if (!definition) {
    return null;
  }

  return (
    <span
      aria-hidden="true"
      className={cn("inline-block shrink-0 bg-current", className)}
      style={{ ...style, ...getMaskStyle(definition.src) }}
      {...props}
    />
  );
};
