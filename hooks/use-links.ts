import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import {
  fetchLinks,
  addLink,
  deleteLink,
  reorderLinks,
} from "@/services/links.service";
import type { AddLinkDto, ReorderLinkDto } from "@/services/links.service";

export const useLinks = () =>
  useQuery({
    queryKey: QUERY_KEYS.links,
    queryFn: fetchLinks,
  });

export const useAddLink = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: AddLinkDto) => addLink(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.links });
    },
  });
};

export const useDeleteLink = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteLink(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.links });
    },
  });
};

export const useReorderLinks = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (links: ReorderLinkDto[]) => reorderLinks(links),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.links });
    },
  });
};
