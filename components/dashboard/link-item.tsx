"use client";

import { toast } from "sonner";
import { GripVertical, Trash2 } from "lucide-react";

import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";

import { useDeleteLink } from "@/hooks/use-links";

import { SocialIcon } from "@/components/social-icon";
import { Button } from "@/components/ui/button";

import { getSocialIcon } from "@/constants/social-icons";

import type { Link } from "@/types/domain.types";

import { cn } from "@/lib/utils";

interface LinkItemProps {
  link: Link;
}

export const LinkItem = ({ link }: LinkItemProps) => {
  const { mutate: deleteLink, isPending } = useDeleteLink();
  const iconKey = link.icon;
  const iconDef = getSocialIcon(iconKey);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: link.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleDelete = () => {
    deleteLink(link.id, {
      onSuccess: () => toast.success("Link deleted"),
      onError: (err) => toast.error(err.message),
    });
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "flex items-center gap-2 rounded-md border bg-background p-3",
        isDragging && "opacity-50",
      )}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="cursor-grab touch-none text-muted-foreground hover:text-foreground"
        aria-label="Drag to reorder"
      >
        <GripVertical className="h-4 w-4" />
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1">
          {iconDef && iconKey && (
            <SocialIcon
              icon={iconKey}
              className="size-3.5 text-muted-foreground"
            />
          )}
          <p className="truncate text-sm font-medium">{link.title}</p>
          {link.category && (
            <span className="shrink-0 rounded-full bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
              {link.category}
            </span>
          )}
        </div>
        <p className="truncate text-xs text-muted-foreground">{link.url}</p>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        disabled={isPending}
        onClick={handleDelete}
        aria-label="Delete link"
        className="shrink-0 text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
};
