import type { MetadataRoute } from "next";
import { getSanityClient } from "@/lib/sanity/client";
import { allSlugsQuery } from "@/lib/sanity/queries";
import { blogSeed } from "@/lib/blog-seed";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["", "/services", "/treatments", "/conditions", "/about", "/blog", "/contact"].map(
    (path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
    })
  );

  const client = getSanityClient();
  let blogSlugs = blogSeed.map((p) => p.slug);
  if (client) {
    try {
      const slugs: string[] = await client.fetch(allSlugsQuery);
      if (slugs.length > 0) blogSlugs = slugs;
    } catch {
      // keep seed slugs
    }
  }

  const blogRoutes = blogSlugs.map((slug) => ({
    url: `${site.url}/blog/${slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...blogRoutes];
}
