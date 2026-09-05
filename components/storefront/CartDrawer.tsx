"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { ProductImage } from "@/components/ui/ProductImage";
import { Button } from "@/components/ui/Button";
import { formatPKR } from "@/lib/utils";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, updateQty, removeItem, subtotal } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-40 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-[var(--bg-surface)] shadow-2xl"
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
              <h2 className="text-lg font-bold">Shopping Cart ({items.length})</h2>
              <button onClick={onClose} className="rounded-lg p-1.5 hover:bg-[var(--bg-muted)]">
                <X className="size-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center text-[var(--text-tertiary)]">
                <ShoppingBag className="size-12" />
                <p>Your cart is empty.</p>
                <Button onClick={onClose} variant="outline" size="sm">Continue shopping</Button>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto p-5">
                  {items.map((item) => (
                    <div key={item.productId} className="flex gap-3">
                      <ProductImage seed={item.name} className="size-16 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{item.name}</p>
                        {item.colorway && <p className="text-xs text-[var(--text-tertiary)]">{item.colorway}</p>}
                        <p className="mt-0.5 text-sm font-semibold text-brand-700">{formatPKR(item.price)}</p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <button onClick={() => updateQty(item.productId, item.qty - 1)} className="flex size-6 items-center justify-center rounded-md border border-[var(--border-subtle)] hover:bg-[var(--bg-muted)]">
                            <Minus className="size-3" />
                          </button>
                          <span className="w-5 text-center text-sm">{item.qty}</span>
                          <button onClick={() => updateQty(item.productId, item.qty + 1)} className="flex size-6 items-center justify-center rounded-md border border-[var(--border-subtle)] hover:bg-[var(--bg-muted)]">
                            <Plus className="size-3" />
                          </button>
                        </div>
                      </div>
                      <button onClick={() => removeItem(item.productId)} className="self-start text-[var(--text-tertiary)] hover:text-red-500">
                        <X className="size-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 border-t border-[var(--border-subtle)] p-5">
                  <div className="flex items-center justify-between text-sm text-[var(--text-secondary)]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[var(--text-primary)]">{formatPKR(subtotal)}</span>
                  </div>
                  <Link href="/checkout" onClick={onClose}>
                    <Button className="w-full" size="lg">Proceed to Checkout</Button>
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
