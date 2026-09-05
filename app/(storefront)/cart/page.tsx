"use client";

import Link from "next/link";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { ProductImage } from "@/components/ui/ProductImage";
import { Button } from "@/components/ui/Button";
import { formatPKR } from "@/lib/utils";

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const shipping = subtotal > 30000 || subtotal === 0 ? 0 : 200;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-24 text-center">
        <ShoppingBag className="size-16 text-[var(--text-tertiary)]" />
        <h1 className="text-xl font-bold">Your cart is empty</h1>
        <Link href="/products"><Button>Continue Shopping</Button></Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <h1 className="mb-6 text-2xl font-bold">Shopping Cart ({items.length})</h1>
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="card-surface divide-y divide-[var(--border-subtle)]">
          <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 px-5 py-3 text-xs font-semibold uppercase text-[var(--text-tertiary)] sm:grid">
            <span>Product</span><span>Price</span><span>Quantity</span><span>Total</span><span />
          </div>
          {items.map((item) => (
            <div key={item.productId} className="grid grid-cols-1 items-center gap-3 px-5 py-4 sm:grid-cols-[2fr_1fr_1fr_1fr_auto]">
              <div className="flex items-center gap-3">
                <ProductImage seed={item.name} className="size-14 shrink-0" />
                <div>
                  <p className="font-medium">{item.name}</p>
                  {item.colorway && <p className="text-xs text-[var(--text-tertiary)]">{item.colorway}</p>}
                </div>
              </div>
              <span className="text-sm">{formatPKR(item.price)}</span>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQty(item.productId, item.qty - 1)} className="flex size-7 items-center justify-center rounded-md border border-[var(--border-subtle)]"><Minus className="size-3.5" /></button>
                <span className="w-6 text-center">{item.qty}</span>
                <button onClick={() => updateQty(item.productId, item.qty + 1)} className="flex size-7 items-center justify-center rounded-md border border-[var(--border-subtle)]"><Plus className="size-3.5" /></button>
              </div>
              <span className="font-semibold">{formatPKR(item.price * item.qty)}</span>
              <button onClick={() => removeItem(item.productId)} className="justify-self-end text-[var(--text-tertiary)] hover:text-red-500"><X className="size-4" /></button>
            </div>
          ))}
        </div>

        <div className="card-surface h-fit space-y-3 p-5">
          <h2 className="font-bold">Order Summary</h2>
          <div className="flex justify-between text-sm"><span className="text-[var(--text-secondary)]">Subtotal</span><span>{formatPKR(subtotal)}</span></div>
          <div className="flex justify-between text-sm"><span className="text-[var(--text-secondary)]">Shipping</span><span>{shipping === 0 ? "Free" : formatPKR(shipping)}</span></div>
          <div className="flex justify-between border-t border-[var(--border-subtle)] pt-3 text-base font-bold"><span>Total</span><span>{formatPKR(total)}</span></div>
          <Link href="/checkout"><Button size="lg" className="w-full">Proceed to Checkout</Button></Link>
        </div>
      </div>
    </div>
  );
}
