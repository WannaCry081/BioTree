import { useQuery, useMutation } from "@tanstack/react-query";

import {
  fetchLinks,
  addLink,
  deleteLink,
  reorderLinks,
} from "@/services/links.service";
import type { AddLinkDto, ReorderLinkDto } from "@/services/links.service";

import { QUERY_KEYS } from "@/constants/query-keys";

import { getQueryClient } from "@/lib/tanstack/get-query-client";

export const useLinks = () =>
  useQuery({
    queryKey: QUERY_KEYS.links,
    queryFn: fetchLinks,
  });

export const useAddLink = () => {
  const queryClient = getQueryClient();
  return useMutation({
    mutationFn: (data: AddLinkDto) => addLink(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.links });
    },
  });
};

export const useDeleteLink = () => {
  const queryClient = getQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteLink(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.links });
    },
  });
};

export const useReorderLinks = () => {
  const queryClient = getQueryClient();
  return useMutation({
    mutationFn: (links: ReorderLinkDto[]) => reorderLinks(links),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.links });
    },
  });
};
