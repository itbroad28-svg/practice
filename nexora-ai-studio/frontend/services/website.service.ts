import { apiFetch } from "@/lib/api-client";
import type { PaginatedData, Website } from "@shared/types";
import type { CreateWebsiteInput, UpdateWebsiteInput } from "@shared/schemas";

export interface ListWebsitesParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: Website["status"];
}

function toQueryString(params: ListWebsitesParams): string {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.search) query.set("search", params.search);
  if (params.status) query.set("status", params.status);
  const qs = query.toString();
  return qs ? `?${qs}` : "";
}

export const websiteApi = {
  list(params: ListWebsitesParams = {}): Promise<PaginatedData<Website>> {
    return apiFetch<PaginatedData<Website>>(`/api/websites${toQueryString(params)}`);
  },

  async getById(id: string): Promise<Website> {
    const data = await apiFetch<{ website: Website }>(`/api/websites/${id}`);
    return data.website;
  },

  async create(input: CreateWebsiteInput): Promise<Website> {
    const data = await apiFetch<{ website: Website }>("/api/websites", {
      method: "POST",
      body: input,
    });
    return data.website;
  },

  async update(id: string, input: UpdateWebsiteInput): Promise<Website> {
    const data = await apiFetch<{ website: Website }>(`/api/websites/${id}`, {
      method: "PATCH",
      body: input,
    });
    return data.website;
  },

  async remove(id: string): Promise<void> {
    await apiFetch<null>(`/api/websites/${id}`, { method: "DELETE" });
  },
};
