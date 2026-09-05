"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Category, Product } from "@/lib/db/types";
import { ProductCard } from "@/components/storefront/ProductCard";
import { Input, Select } from "@/components/ui/Input";
import { Search } from "lucide-react";

type SortKey = "newest" | "price-asc" | "price-desc" | "rating";

export function ProductsBrowser({ products, categories }: { products: Product[]; categories: Category[] }) {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const [categoryId, setCategoryId] = useState(searchParams.get("category") ?? "");
  const [maxPrice, setMaxPrice] = useState(300000);
  const [sort, setSort] = useState<SortKey>("newest");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [dealsOnly, setDealsOnly] = useState(searchParams.get("deals") === "1");

  const filtered = useMemo(() => {
    let items = products.filter((p) => p.price <= maxPrice);
    if (search) {
      const q = search.toLowerCase();
      items = items.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (categoryId) items = items.filter((p) => p.categoryId === categoryId);
    if (inStockOnly) items = items.filter((p) => p.stock > 0);
    if (dealsOnly) items = items.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price);

    switch (sort) {
      case "price-asc":
        items = [...items].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        items = [...items].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        items = [...items].sort((a, b) => b.rating - a.rating);
        break;
      default:
        items = [...items].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    }
    return items;
  }, [products, search, categoryId, maxPrice, sort, inStockOnly, dealsOnly]);

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[240px_1fr]">
      <aside className="space-y-6">
        <div>
          <p className="mb-2 text-sm font-semibold">Search</p>
          <Input icon={<Search className="size-4" />} placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Categories</p>
          <div className="space-y-1.5">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input type="radio" checked={categoryId === ""} onChange={() => setCategoryId("")} /> All Categories
            </label>
            {categories.map((c) => (
              <label key={c.id} className="flex cursor-pointer items-center gap-2 text-sm">
                <input type="radio" checked={categoryId === c.id} onChange={() => setCategoryId(c.id)} /> {c.icon} {c.name}
              </label>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Price Range</p>
          <input type="range" min={500} max={400000} step={500} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-brand-600" />
          <p className="mt-1 text-xs text-[var(--text-tertiary)]">PKR 0 — PKR {maxPrice.toLocaleString()}</p>
        </div>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} /> In Stock Only
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={dealsOnly} onChange={(e) => setDealsOnly(e.target.checked)} /> On Sale
          </label>
        </div>
      </aside>

      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[var(--text-secondary)]">Showing 1–{filtered.length} of {filtered.length} results</p>
          <Select className="w-48" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            <option value="newest">Sort by: Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
          {filtered.length === 0 && <p className="col-span-full py-16 text-center text-[var(--text-tertiary)]">No products match your filters.</p>}
        </div>
      </div>
    </div>
  );
}
