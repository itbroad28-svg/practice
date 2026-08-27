"use client";

import { useQuery } from "@tanstack/react-query";
import { websiteApi } from "@/services/website.service";

export function useWebsite(id: string | undefined) {
  return useQuery({
    queryKey: ["website", id],
    queryFn: () => websiteApi.getById(id as string),
    enabled: !!id,
  });
}
