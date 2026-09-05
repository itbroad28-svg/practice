import type { Metadata } from "next";
import { getSanityClient } from "@/lib/sanity/client";
import { allPostsQuery, type SanityPostListItem } from "@/lib/sanity/queries";
import { blogSeed } from "@/lib/blog-seed";
import PostCard, { type BlogListItem } from "@/components/blog/PostCard";
import PageHero from "@/components/PageHero";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog — Recovery & Movement Insights",
  description:
    "Practical, evidence-based articles on physiotherapy, injury prevention, and movement health from the DocFit team in Islamabad.",
  alternates: { canonical: "/blog" },
};

async function getSanityPosts(): Promise<SanityPostListItem[]> {
  const client = getSanityClient();
  if (!client) return [];
  try {
    return await client.fetch(allPostsQuery);
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const sanityPosts = await getSanityPosts();

  const posts: BlogListItem[] =
    sanityPosts.length > 0
      ? sanityPosts.map((p) => ({
          slug: p.slug.current,
          title: p.title,
          excerpt: p.excerpt,
          category: p.categories?.[0],
          publishedAt: p.publishedAt,
          author: p.author?.name,
        }))
      : blogSeed.map((p) => ({
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt,
          category: p.category,
          publishedAt: p.publishedAt,
        }));

  return (
    <>
      <PageHero
        eyebrow="The Journal"
        title="Recovery & movement insights"
        lede="Practical, evidence-based articles on physiotherapy, injury prevention, and movement health from the DocFit team."
      />

      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <div key={post.slug} className="rise-in" style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
                <PostCard post={post} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
