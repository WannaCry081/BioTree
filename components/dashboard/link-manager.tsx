"use client";

import { toast } from "sonner";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import { useLinks, useReorderLinks } from "@/hooks/use-links";

import { LinkItem } from "./link-item";

import { getQueryClient } from "@/lib/tanstack/get-query-client";

import { QUERY_KEYS } from "@/constants/query-keys";

import type { Link } from "@/types/domain.types";

export const LinkManager = () => {
  const { data: links, isLoading } = useLinks();
  const { mutate: reorderLinks } = useReorderLinks();
  const queryClient = getQueryClient();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id || !links) return;

    const oldIndex = links.findIndex((l) => l.id === active.id);
    const newIndex = links.findIndex((l) => l.id === over.id);
    const reordered = arrayMove(links, oldIndex, newIndex);

    // Optimistic update
    queryClient.setQueryData<Link[]>(
      QUERY_KEYS.links,
      reordered.map((link, i) => ({ ...link, order_index: i })),
    );

    reorderLinks(
      reordered.map((link, i) => ({ id: link.id, order_index: i })),
      {
        onError: (err) => {
          // Revert on failure
          queryClient.invalidateQueries({ queryKey: QUERY_KEYS.links });
          toast.error(err.message);
        },
      },
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-14 animate-pulse rounded-md bg-muted" />
        ))}
      </div>
    );
  }

  if (!links || links.length === 0) {
    return (
      <p className="py-4 text-center text-sm text-muted-foreground">
        No links yet. Add one below.
      </p>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={links.map((l) => l.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-2">
          {links.map((link) => (
            <LinkItem key={link.id} link={link} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
};
