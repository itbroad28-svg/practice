"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import type { Order, OrderStatus } from "@/lib/db/types";
import { Button } from "@/components/ui/Button";
import { Select, Textarea, Label } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { ORDER_STATUS_LABEL, ORDER_STATUS_COLOR } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";
import { formatDateTime } from "@/lib/utils";

const STAGE_ORDER: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered"];

export function OrderStatusPanel({ order }: { order: Order }) {
  const router = useRouter();
  const { push } = useToast();
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  async function updateStatus() {
    setSaving(true);
    try {
      const res = await fetch(`/api/orders/${order.id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status, note: note || undefined }),
      });
      if (!res.ok) {
        push("Failed to update order", "error");
        return;
      }
      push("Order status updated", "success");
      setNote("");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  const currentIndex = STAGE_ORDER.indexOf(order.status);

  return (
    <div className="space-y-5">
      {order.status !== "cancelled" && (
        <div className="flex items-center">
          {STAGE_ORDER.map((s, i) => (
            <div key={s} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <div className={`flex size-8 items-center justify-center rounded-full text-xs font-bold ${i <= currentIndex ? "bg-brand-600 text-white" : "bg-[var(--bg-muted)] text-[var(--text-tertiary)]"}`}>
                  {i < currentIndex ? <Check className="size-4" /> : i + 1}
                </div>
                <span className="max-w-[70px] text-center text-[10px] text-[var(--text-secondary)]">{ORDER_STATUS_LABEL[s]}</span>
              </div>
              {i < STAGE_ORDER.length - 1 && <div className={`mx-1 h-0.5 flex-1 ${i < currentIndex ? "bg-brand-600" : "bg-[var(--bg-muted)]"}`} />}
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <div>
          <Label>Update Status</Label>
          <Select value={status} onChange={(e) => setStatus(e.target.value as OrderStatus)}>
            {Object.entries(ORDER_STATUS_LABEL).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </Select>
        </div>
        <div className="flex items-end">
          <Button onClick={updateStatus} loading={saving} disabled={status === order.status}>Update</Button>
        </div>
      </div>
      <div>
        <Label>Note (optional)</Label>
        <Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add an internal note about this update..." />
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-[var(--text-secondary)]">Timeline</p>
        <div className="space-y-3">
          {[...order.timeline].reverse().map((t, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="mt-1 size-2 shrink-0 rounded-full bg-brand-500" />
              <div>
                <p className="text-sm font-medium">
                  <Badge color={ORDER_STATUS_COLOR[t.status]}>{ORDER_STATUS_LABEL[t.status]}</Badge>
                </p>
                <p className="text-xs text-[var(--text-tertiary)]">{formatDateTime(t.date)}</p>
                {t.note && <p className="text-xs text-[var(--text-secondary)]">{t.note}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
