import type { ApiResponse } from "@/types/api.types";

export async function fetchApi<T>(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(input, init);
  const json: ApiResponse<T> = await response.json();

  if (!json.success) {
    throw new Error(json.error);
  }

  return json.data;
}
