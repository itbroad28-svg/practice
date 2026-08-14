export const allPostsQuery = /* groq */ `
*[_type == "post"] | order(publishedAt desc) {
  _id, title, slug, excerpt, mainImage, publishedAt,
  "categories": categories[]->title,
  "author": author->{name, image}
}`;

export const postBySlugQuery = /* groq */ `
*[_type == "post" && slug.current == $slug][0] {
  title, mainImage, body, publishedAt, seoTitle, seoDescription,
  "categories": categories[]->title,
  "author": author->{name, image, bio}
}`;

export const relatedPostsQuery = /* groq */ `
*[_type == "post" && slug.current != $slug && count((categories[]->title)[@ in $categories]) > 0]
  | order(publishedAt desc)[0...3] { title, slug, mainImage, excerpt }`;

export const allSlugsQuery = /* groq */ `*[_type == "post" && defined(slug.current)][].slug.current`;

export type SanityPostListItem = {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  mainImage?: unknown;
  publishedAt: string;
  categories?: string[];
  author?: { name: string; image?: unknown };
};

export type SanityPost = {
  title: string;
  mainImage?: unknown;
  body?: unknown[];
  publishedAt: string;
  seoTitle?: string;
  seoDescription?: string;
  categories?: string[];
  author?: { name: string; image?: unknown; bio?: string };
};
