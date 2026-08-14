import { createClient, type SanityClient } from "@sanity/client";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2024-01-01";

export const sanityConfigured = Boolean(projectId);

let cachedClient: SanityClient | null = null;

export const getSanityClient = (): SanityClient | null => {
  if (!sanityConfigured) return null;
  if (!cachedClient) {
    cachedClient = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      token: process.env.SANITY_API_TOKEN,
    });
  }
  return cachedClient;
};
