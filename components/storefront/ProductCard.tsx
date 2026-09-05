"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Star, ShoppingCart, Check } from "lucide-react";
import type { Product } from "@/lib/db/types";
import { ProductImage } from "@/components/ui/ProductImage";
import { Badge } from "@/components/ui/Badge";
import { useCart } from "@/lib/cart-context";
import { formatPKR } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const discount = product.compareAtPrice ? Math.round((1 - product.price / product.compareAtPrice) * 100) : 0;

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    addItem(
      { productId: product.id, name: product.name, image: product.images[0], price: product.price, colorway: product.colorway, stock: product.stock },
      1
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <motion.div whileHover={{ y: -6 }} className="tilt-card card-surface group relative overflow-hidden">
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden">
          {discount > 0 && (
            <span className="absolute left-2.5 top-2.5 z-10 rounded-md bg-red-500 px-2 py-1 text-xs font-bold text-white">-{discount}%</span>
          )}
          <ProductImage seed={product.name} rounded={false} className="size-full transition-transform duration-500 group-hover:scale-110" />
        </div>
        <div className="space-y-1.5 p-3.5">
          <p className="line-clamp-2 min-h-10 text-sm font-medium text-[var(--text-primary)]">{product.name}</p>
          <div className="flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            {product.rating} ({product.reviewsCount})
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-[var(--text-primary)]">{formatPKR(product.price)}</span>
            {product.compareAtPrice && <span className="text-xs text-[var(--text-tertiary)] line-through">{formatPKR(product.compareAtPrice)}</span>}
          </div>
          {product.stock === 0 ? (
            <Badge color="red">Out of Stock</Badge>
          ) : (
            <Badge color="green">In Stock</Badge>
          )}
        </div>
      </Link>
      <button
        onClick={handleAdd}
        disabled={product.stock === 0}
        className="absolute bottom-3.5 right-3.5 flex size-9 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg transition hover:bg-brand-700 disabled:opacity-40"
      >
        {added ? <Check className="size-4" /> : <ShoppingCart className="size-4" />}
      </button>
    </motion.div>
  );
}
