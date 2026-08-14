import imageUrlBuilder from "@sanity/image-url";
import { getSanityClient } from "./client";

type SanityImageSource = Parameters<ReturnType<typeof imageUrlBuilder>["image"]>[0];

let builder: ReturnType<typeof imageUrlBuilder> | null = null;

export function urlFor(source: SanityImageSource) {
  const client = getSanityClient();
  if (!client) return null;
  if (!builder) builder = imageUrlBuilder(client);
  return builder.image(source);
}
