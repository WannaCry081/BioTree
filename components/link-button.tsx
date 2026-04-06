import type { Link } from "@/types/domain.types";

interface LinkButtonProps {
  link: Link;
}

export const LinkButton = ({ link }: LinkButtonProps) => {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center gap-3 rounded-md border bg-background px-4 py-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
    >
      {link.image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={link.image_url}
          alt=""
          className="h-8 w-8 shrink-0 rounded object-cover"
        />
      )}
      <span className="flex-1 text-center">{link.title}</span>
    </a>
  );
};
