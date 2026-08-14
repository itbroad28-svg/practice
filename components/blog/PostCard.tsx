import Link from "next/link";
import Card from "@/components/Card";
import PlaceholderImage from "@/components/PlaceholderImage";
import type { SanityPostListItem } from "@/lib/sanity/queries";

export default function PostCard({ post }: { post: SanityPostListItem }) {
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <Link href={`/blog/${post.slug.current}`}>
      <Card>
        <PlaceholderImage label={post.title} tone="mixed" ratio="16/9" />
        <div className="p-5">
          {post.categories?.[0] && (
            <span className="inline-block rounded-[var(--radius-pill)] bg-[var(--color-green-300)]/30 px-3 py-1 text-xs font-semibold text-[var(--color-green-600)]">
              {post.categories[0]}
            </span>
          )}
          <h3 className="mt-3 text-[var(--fs-h3)] font-bold text-[var(--color-navy-700)]">
            {post.title}
          </h3>
          {post.excerpt && (
            <p className="mt-2 line-clamp-2 text-sm text-[var(--color-ink-600)]">{post.excerpt}</p>
          )}
          <div className="mt-4 flex items-center justify-between text-xs text-[var(--color-ink-600)]">
            <span>{post.author?.name || "Mediplex Team"}</span>
            <span>{date}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
