import Link from "next/link";
import Card from "@/components/Card";
import PlaceholderImage from "@/components/PlaceholderImage";

export type BlogListItem = {
  slug: string;
  title: string;
  excerpt?: string;
  category?: string;
  publishedAt?: string;
  author?: string;
};

export default function PostCard({ post }: { post: BlogListItem }) {
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <Link href={`/blog/${post.slug}`} className="cursor-tilt float-on-hover block" style={{ transformStyle: "preserve-3d" }}>
      <Card>
        <PlaceholderImage label={post.title} tone="mixed" ratio="16/9" />
        <div className="p-5">
          {post.category && (
            <span className="inline-block rounded-[var(--r-pill)] bg-[var(--clay-300)]/40 px-3 py-1 text-xs font-semibold text-[var(--clay-600)]">
              {post.category}
            </span>
          )}
          <h3 className="mt-3 text-[var(--fs-h3)] font-bold text-[var(--pine-800)]">{post.title}</h3>
          {post.excerpt && <p className="mt-2 line-clamp-2 text-sm text-[var(--muted)]">{post.excerpt}</p>}
          <div className="mt-4 flex items-center justify-between text-xs text-[var(--muted)]">
            <span>{post.author || "DocFit Team"}</span>
            <span>{date}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
