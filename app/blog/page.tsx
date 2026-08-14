import type { Metadata } from "next";
import { getSanityClient, sanityConfigured } from "@/lib/sanity/client";
import { allPostsQuery, type SanityPostListItem } from "@/lib/sanity/queries";
import PostCard from "@/components/blog/PostCard";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog — Health & Recovery Insights",
  description:
    "Articles on physiotherapy, rehabilitation, and movement health from the Mediplex Health Care Centre team.",
  alternates: { canonical: "/blog" },
};

async function getPosts(): Promise<SanityPostListItem[]> {
  const client = getSanityClient();
  if (!client) return [];
  try {
    return await client.fetch(allPostsQuery);
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <section className="section-pad bg-[var(--color-paper)]">
        <div className="container-page max-w-2xl text-center">
          <h1 className="font-display text-[var(--fs-h1)] font-bold text-[var(--color-navy-700)]">
            Health &amp; Recovery Insights
          </h1>
          <p className="mt-4 text-[var(--color-ink-600)]">
            Practical, evidence-based articles on physiotherapy, injury prevention, and movement
            health &mdash; from the Mediplex team.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page">
          {posts.length === 0 ? (
            <div className="mx-auto max-w-md rounded-[var(--radius-lg)] bg-[var(--color-paper)] p-10 text-center">
              <h2 className="text-[var(--fs-h3)] font-bold text-[var(--color-navy-700)]">
                New articles coming soon
              </h2>
              <p className="mt-2 text-sm text-[var(--color-ink-600)]">
                {sanityConfigured
                  ? "No posts have been published yet. Check back soon."
                  : "Connect a Sanity project (see .env.example) to start publishing articles."}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
