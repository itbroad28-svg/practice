"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, Minus, Plus, ShoppingCart, Zap, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import type { Product } from "@/lib/db/types";
import { ProductImage } from "@/components/ui/ProductImage";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/components/ui/Toast";
import { formatPKR } from "@/lib/utils";

const TABS = ["Description", "Specifications", "Reviews", "Shipping & Returns"] as const;

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { push } = useToast();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Description");
  const discount = product.compareAtPrice ? Math.round((1 - product.price / product.compareAtPrice) * 100) : 0;

  function cartItem() {
    return { productId: product.id, name: product.name, image: product.images[0], price: product.price, colorway: product.colorway, stock: product.stock };
  }

  function handleAddToCart() {
    addItem(cartItem(), qty);
    push("Added to cart", "success");
  }

  function handleBuyNow() {
    addItem(cartItem(), qty);
    router.push("/checkout");
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <p className="mb-4 text-sm text-[var(--text-tertiary)]">
        Home / Products / <span className="text-[var(--text-primary)]">{product.name}</span>
      </p>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            {discount > 0 && <span className="absolute left-3 top-3 z-10 rounded-md bg-red-500 px-2.5 py-1 text-xs font-bold text-white">-{discount}%</span>}
            <ProductImage seed={product.name} rounded={false} className="size-full" />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((img, i) => (
              <ProductImage key={i} seed={img} className="aspect-square" />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <span className="flex items-center gap-1"><Star className="size-4 fill-amber-400 text-amber-400" /> {product.rating}</span>
            <span>({product.reviewsCount} reviews)</span>
            <span>·</span>
            <span>{product.sold} sold</span>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[var(--text-primary)]">{formatPKR(product.price)}</span>
            {product.compareAtPrice && <span className="text-lg text-[var(--text-tertiary)] line-through">{formatPKR(product.compareAtPrice)}</span>}
          </div>

          <p className="text-sm text-[var(--text-secondary)]">{product.description}</p>

          <Badge color={product.stock > 0 ? "green" : "red"}>{product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}</Badge>

          {product.colorway && (
            <div>
              <p className="mb-1.5 text-sm font-semibold">Color: {product.colorway}</p>
              <div className="flex gap-2">
                {["#111827", "#7c3aed", "#ef4444", "#0ea5e9"].map((c) => (
                  <span key={c} className="size-8 rounded-full border-2 border-[var(--border-subtle)]" style={{ background: c }} />
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-4">
            <p className="text-sm font-semibold">Quantity</p>
            <div className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] px-3 py-1.5">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="size-4" /></button>
              <span className="w-6 text-center">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}><Plus className="size-4" /></button>
            </div>
          </div>

          <div className="flex gap-3">
            <Button size="lg" variant="outline" className="flex-1 gap-2" onClick={handleAddToCart} disabled={product.stock === 0}>
              <ShoppingCart className="size-4" /> Add to Cart
            </Button>
            <Button size="lg" className="flex-1 gap-2" onClick={handleBuyNow} disabled={product.stock === 0}>
              <Zap className="size-4" /> Buy Now
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-secondary)]">
            <span className="flex items-center gap-1.5"><Truck className="size-4 text-brand-600" /> Free delivery</span>
            <span className="flex items-center gap-1.5"><RotateCcw className="size-4 text-brand-600" /> 7 day returns</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="size-4 text-brand-600" /> Secure payment</span>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <div className="flex gap-6 border-b border-[var(--border-subtle)]">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`border-b-2 pb-3 text-sm font-medium ${tab === t ? "border-brand-600 text-brand-600" : "border-transparent text-[var(--text-tertiary)]"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="py-5 text-sm text-[var(--text-secondary)]">
          {tab === "Description" && <p>{product.description}</p>}
          {tab === "Specifications" && (
            <dl className="grid gap-2 sm:grid-cols-2">
              {product.specs.map((s) => (
                <div key={s.label} className="flex justify-between rounded-lg bg-[var(--bg-surface-2)] px-3 py-2">
                  <dt className="font-medium text-[var(--text-primary)]">{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {tab === "Reviews" && <p>{product.reviewsCount} verified customers rated this product {product.rating} out of 5 stars.</p>}
          {tab === "Shipping & Returns" && <p>Free delivery on orders over PKR 2,000. Easy 7-day returns. Cash on Delivery available nationwide.</p>}
        </div>
      </div>
    </div>
  );
}
