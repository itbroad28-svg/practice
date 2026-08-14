import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSanityClient } from "@/lib/sanity/client";
import { postBySlugQuery, relatedPostsQuery, type SanityPost, type SanityPostListItem } from "@/lib/sanity/queries";
import PortableTextRenderer from "@/components/blog/PortableTextRenderer";
import PostCard from "@/components/blog/PostCard";
import PlaceholderImage from "@/components/PlaceholderImage";
import Button from "@/components/Button";
import { site } from "@/lib/site";

export const revalidate = 60;

async function getPost(slug: string): Promise<SanityPost | null> {
  const client = getSanityClient();
  if (!client) return null;
  try {
    return await client.fetch(postBySlugQuery, { slug });
  } catch {
    return null;
  }
}

async function getRelated(slug: string, categories: string[] = []): Promise<SanityPostListItem[]> {
  const client = getSanityClient();
  if (!client) return [];
  try {
    return await client.fetch(relatedPostsQuery, { slug, categories });
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.title,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.title,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = await getRelated(slug, post.categories);
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    : "";
  const shareUrl = `${site.url}/blog/${slug}`;

  return (
    <article>
      <PlaceholderImage label={post.title} tone="mixed" className="h-[40vh] w-full" />

      <div className="container-page max-w-3xl py-12">
        <h1 className="font-display text-[var(--fs-h1)] font-bold text-[var(--color-navy-700)]">
          {post.title}
        </h1>
        <div className="mt-4 flex items-center gap-3 text-sm text-[var(--color-ink-600)]">
          <span>{post.author?.name || "Mediplex Team"}</span>
          <span>&middot;</span>
          <span>{date}</span>
        </div>

        {Array.isArray(post.body) && <PortableTextRenderer value={post.body} />}

        <div className="mt-10 flex items-center gap-3 border-t border-[var(--color-line)] pt-6">
          <span className="text-sm font-semibold text-[var(--color-ink-600)]">Share:</span>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[var(--color-green-600)] hover:underline"
          >
            WhatsApp
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[var(--color-green-600)] hover:underline"
          >
            Facebook
          </a>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section-pad bg-[var(--color-paper)]">
          <div className="container-page">
            <h2 className="font-display text-[var(--fs-h2)] font-bold text-[var(--color-navy-700)]">
              Related Articles
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug.current} post={p as SanityPostListItem} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[var(--color-navy-900)] py-16 text-center text-white">
        <div className="container-page">
          <h2 className="font-display text-[var(--fs-h2)] font-bold">Ready to book an appointment?</h2>
          <div className="mt-6">
            <Button href="/contact" variant="primary">
              Book Now
            </Button>
          </div>
          <p className="mt-4 text-sm text-white/60">
            <Link href="/blog" className="hover:underline">
              &larr; Back to Blog
            </Link>
          </p>
        </div>
      </section>
    </article>
  );
}
