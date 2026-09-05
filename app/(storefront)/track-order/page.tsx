"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Check, Search, PackageSearch } from "lucide-react";
import type { Order, OrderStatus } from "@/lib/db/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ProductImage } from "@/components/ui/ProductImage";
import { ORDER_STATUS_LABEL } from "@/lib/constants";
import { formatDateTime, formatPKR } from "@/lib/utils";

const STAGE_ORDER: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered"];

function TrackOrderInner() {
  const searchParams = useSearchParams();
  const [orderNumber, setOrderNumber] = useState(searchParams.get("order") ?? "");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function search(num: string) {
    if (!num) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/track-order?order=${encodeURIComponent(num)}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Order not found.");
        setOrder(null);
        return;
      }
      setOrder(data.order);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // Auto-run a lookup when arriving via a `?order=...` deep link (e.g. after checkout).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (searchParams.get("order")) search(searchParams.get("order")!);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentIndex = order ? STAGE_ORDER.indexOf(order.status) : -1;

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <div className="mb-8 text-center">
        <PackageSearch className="mx-auto mb-3 size-12 text-brand-600" />
        <h1 className="text-2xl font-bold">Track Your Order</h1>
        <p className="text-sm text-[var(--text-tertiary)]">Enter your order number to see its live status</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          search(orderNumber);
        }}
        className="mb-8 flex gap-2"
      >
        <Input icon={<Search className="size-4" />} placeholder="e.g. AC-2026-1250" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} />
        <Button type="submit" loading={loading}>Track</Button>
      </form>

      {error && <p className="text-center text-sm text-red-500">{error}</p>}

      {order && (
        <div className="card-surface space-y-6 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-bold">{order.orderNumber}</p>
              <p className="text-xs text-[var(--text-tertiary)]">Placed {formatDateTime(order.createdAt)}</p>
            </div>
            <p className="text-lg font-bold">{formatPKR(order.total)}</p>
          </div>

          {order.status !== "cancelled" ? (
            <div className="flex items-center">
              {STAGE_ORDER.map((s, i) => (
                <div key={s} className="flex flex-1 items-center last:flex-none">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className={`flex size-9 items-center justify-center rounded-full text-xs font-bold ${i <= currentIndex ? "bg-brand-600 text-white" : "bg-[var(--bg-muted)] text-[var(--text-tertiary)]"}`}>
                      {i < currentIndex ? <Check className="size-4" /> : i + 1}
                    </div>
                    <span className="max-w-[70px] text-center text-[10px]">{ORDER_STATUS_LABEL[s]}</span>
                  </div>
                  {i < STAGE_ORDER.length - 1 && <div className={`mx-1 h-0.5 flex-1 ${i < currentIndex ? "bg-brand-600" : "bg-[var(--bg-muted)]"}`} />}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center font-semibold text-red-500">This order was cancelled.</p>
          )}

          <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <ProductImage seed={item.name} className="size-11 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">Qty: {item.qty}</p>
                </div>
                <p className="text-sm font-semibold">{formatPKR(item.price * item.qty)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense>
      <TrackOrderInner />
    </Suspense>
  );
}
