import type { MetadataRoute } from "next";
import { getSanityClient } from "@/lib/sanity/client";
import { allSlugsQuery } from "@/lib/sanity/queries";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["", "/services", "/about", "/blog", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
  }));

  const client = getSanityClient();
  let blogRoutes: MetadataRoute.Sitemap = [];
  if (client) {
    try {
      const slugs: string[] = await client.fetch(allSlugsQuery);
      blogRoutes = slugs.map((slug) => ({
        url: `${site.url}/blog/${slug}`,
        lastModified: new Date(),
      }));
    } catch {
      blogRoutes = [];
    }
  }

  return [...staticRoutes, ...blogRoutes];
}
