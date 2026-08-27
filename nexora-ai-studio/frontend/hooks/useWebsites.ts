"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { websiteApi, type ListWebsitesParams } from "@/services/website.service";
import type { CreateWebsiteInput, UpdateWebsiteInput } from "@shared/schemas";

const WEBSITES_KEY = "websites";

export function useWebsites(params: ListWebsitesParams = {}) {
  return useQuery({
    queryKey: [WEBSITES_KEY, params],
    queryFn: () => websiteApi.list(params),
    placeholderData: (prev) => prev,
  });
}

export function useCreateWebsite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateWebsiteInput) => websiteApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [WEBSITES_KEY] });
    },
  });
}

export function useUpdateWebsite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateWebsiteInput }) =>
      websiteApi.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [WEBSITES_KEY] });
    },
  });
}

export function useDeleteWebsite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => websiteApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [WEBSITES_KEY] });
    },
  });
}
