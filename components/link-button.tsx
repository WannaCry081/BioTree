import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

import type { Link as LinkType } from "@/types/domain.types";

import { cn } from "@/lib/utils";

interface LinkButtonProps {
  link: LinkType;
}

export const LinkButton = ({ link }: LinkButtonProps) => {
  return (
    <Link
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({ variant: "outline", size: "lg" }),
        "w-full justify-center h-11",
      )}
    >
      {link.image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={link.image_url}
          alt={link.title || "Link image"}
          className="size-5 shrink-0 rounded object-cover"
          width={16}
          height={16}
          loading="lazy"
          decoding="async"
        />
      )}
      <span className="text-center">{link.title}</span>
    </Link>
  );
};
