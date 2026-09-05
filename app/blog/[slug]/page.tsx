import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSanityClient } from "@/lib/sanity/client";
import { postBySlugQuery, relatedPostsQuery, type SanityPost, type SanityPostListItem } from "@/lib/sanity/queries";
import { blogSeed, getSeedPostBySlug } from "@/lib/blog-seed";
import PortableTextRenderer from "@/components/blog/PortableTextRenderer";
import PostCard, { type BlogListItem } from "@/components/blog/PostCard";
import PlaceholderImage from "@/components/PlaceholderImage";
import Button from "@/components/Button";
import { site } from "@/lib/site";

export const revalidate = 60;

async function getSanityPost(slug: string): Promise<SanityPost | null> {
  const client = getSanityClient();
  if (!client) return null;
  try {
    return await client.fetch(postBySlugQuery, { slug });
  } catch {
    return null;
  }
}

async function getSanityRelated(slug: string, categories: string[] = []): Promise<SanityPostListItem[]> {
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
  const sanityPost = await getSanityPost(slug);
  const seedPost = getSeedPostBySlug(slug);
  const title = sanityPost?.title || seedPost?.title;
  const description = sanityPost?.seoDescription || seedPost?.excerpt || title;
  if (!title) return {};
  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { title, description, type: "article" },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sanityPost = await getSanityPost(slug);
  const seedPost = !sanityPost ? getSeedPostBySlug(slug) : null;

  if (!sanityPost && !seedPost) notFound();

  const title = sanityPost?.title || seedPost!.title;
  const publishedAt = sanityPost?.publishedAt || seedPost!.publishedAt;
  const date = publishedAt
    ? new Date(publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    : "";
  const shareUrl = `${site.url}/blog/${slug}`;

  let related: BlogListItem[] = [];
  if (sanityPost) {
    const items = await getSanityRelated(slug, sanityPost.categories);
    related = items.map((p) => ({
      slug: p.slug.current,
      title: p.title,
      excerpt: p.excerpt,
      category: p.categories?.[0],
      publishedAt: p.publishedAt,
    }));
  } else if (seedPost) {
    related = blogSeed
      .filter((p) => p.slug !== slug)
      .slice(0, 3)
      .map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, category: p.category, publishedAt: p.publishedAt }));
  }

  return (
    <article>
      <PlaceholderImage label={title} tone="mixed" className="h-[40vh] w-full" />

      <div className="container-page max-w-3xl py-12">
        <h1 className="font-display text-[var(--fs-h1)] font-bold text-[var(--pine-800)]">{title}</h1>
        <div className="mt-4 flex items-center gap-3 text-sm text-[var(--muted)]">
          <span>{sanityPost?.author?.name || "DocFit Team"}</span>
          <span>&middot;</span>
          <span>{date}</span>
        </div>

        {sanityPost && Array.isArray(sanityPost.body) && <PortableTextRenderer value={sanityPost.body} />}
        {seedPost &&
          seedPost.body.map((para, i) => (
            <p key={i} className="mt-4 text-[var(--fs-body)] leading-[var(--lh-relaxed)] text-[var(--ink)]">
              {para}
            </p>
          ))}

        <div className="mt-10 flex items-center gap-3 border-t border-[var(--line)] pt-6">
          <span className="text-sm font-semibold text-[var(--muted)]">Share:</span>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(title + " " + shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[var(--clay-600)] hover:underline"
          >
            WhatsApp
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[var(--clay-600)] hover:underline"
          >
            Facebook
          </a>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section-pad bg-[var(--bone)]">
          <div className="container-page">
            <h2 className="font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">Related Articles</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[var(--pine-900)] py-16 text-center text-white">
        <div className="container-page">
          <h2 className="font-display text-[var(--fs-h2)] font-bold">Ready to book an appointment?</h2>
          <div className="mt-6">
            <Button href="/contact" variant="primary" className="!bg-[var(--clay-500)] !text-[var(--pine-900)] hover:!bg-[var(--clay-600)]">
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
