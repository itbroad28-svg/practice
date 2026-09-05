import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/storefront/ProductDetail";
import { getProductBySlug } from "@/lib/db/repo";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return <ProductDetail product={product} />;
}
