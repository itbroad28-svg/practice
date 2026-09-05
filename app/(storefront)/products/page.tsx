import { Suspense } from "react";
import { ProductsBrowser } from "@/components/storefront/ProductsBrowser";
import { listCategories, listProducts } from "@/lib/db/repo";

export default async function ProductsPage() {
  const products = listProducts({ status: "active" });
  const categories = listCategories();

  return (
    <div>
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-6 py-6">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold">All Products</h1>
          <p className="text-sm text-[var(--text-tertiary)]">{products.length} products available</p>
        </div>
      </div>
      <Suspense>
        <ProductsBrowser products={products} categories={categories} />
      </Suspense>
    </div>
  );
}
