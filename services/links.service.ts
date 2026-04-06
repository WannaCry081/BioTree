import { fetchApi } from "@/lib/api";
import type { Link } from "@/types/domain.types";

export async function fetchLinks(): Promise<Link[]> {
  return fetchApi<Link[]>("/api/links");
}

export interface AddLinkDto {
  title: string;
  url: string;
  image_url?: string;
  category?: string;
  icon?: string;
}

export async function addLink(data: AddLinkDto): Promise<Link> {
  return fetchApi<Link>("/api/links", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function deleteLink(id: string): Promise<void> {
  await fetchApi<{ message: string }>(`/api/links/${id}`, { method: "DELETE" });
}

export interface ReorderLinkDto {
  id: string;
  order_index: number;
}

export async function reorderLinks(links: ReorderLinkDto[]): Promise<void> {
  await fetchApi<{ message: string }>("/api/links/reorder", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ links }),
  });
}
