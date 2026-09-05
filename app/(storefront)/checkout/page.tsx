"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, Truck, Smartphone, CheckCircle2 } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { ProductImage } from "@/components/ui/ProductImage";
import { Button } from "@/components/ui/Button";
import { Input, Label, Select } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { formatPKR } from "@/lib/utils";
import type { PaymentMethod } from "@/lib/db/types";

const PAYMENT_OPTIONS: Array<{ id: PaymentMethod; label: string; icon: typeof Truck; hint: string }> = [
  { id: "cod", label: "Cash on Delivery", icon: Truck, hint: "Pay when your order arrives" },
  { id: "card", label: "Credit / Debit Card (Stripe)", icon: CreditCard, hint: "Visa, Mastercard" },
  { id: "easypaisa", label: "Easypaisa", icon: Smartphone, hint: "Mobile wallet payment" },
];

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const { push } = useToast();
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", address: "", city: "", postalCode: "", country: "Pakistan" });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [placing, setPlacing] = useState(false);

  const shipping = subtotal > 30000 || subtotal === 0 ? 0 : 200;
  const total = subtotal + shipping;

  function updateField(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    setPlacing(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          address: form,
          items: items.map((i) => ({ productId: i.productId, qty: i.qty })),
          paymentMethod,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        push(data.error ?? "Failed to place order", "error");
        return;
      }
      clear();
      push("Order placed successfully!", "success");
      router.push(`/track-order?order=${data.order.orderNumber}`);
    } finally {
      setPlacing(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-24 text-center">
        <CheckCircle2 className="size-16 text-[var(--text-tertiary)]" />
        <h1 className="text-xl font-bold">Nothing to check out</h1>
        <p className="text-sm text-[var(--text-tertiary)]">Your cart is empty — add a product first.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <h1 className="mb-6 text-2xl font-bold">Checkout</h1>
      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <div className="card-surface space-y-4 p-5">
            <h2 className="font-bold">Customer Information</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><Label>Full Name</Label><Input required value={form.fullName} onChange={(e) => updateField("fullName", e.target.value)} /></div>
              <div><Label>Phone</Label><Input required value={form.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="+92 300 1234567" /></div>
            </div>
            <div><Label>Email</Label><Input required type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} /></div>
          </div>

          <div className="card-surface space-y-4 p-5">
            <h2 className="font-bold">Shipping Address</h2>
            <div><Label>Address</Label><Input required value={form.address} onChange={(e) => updateField("address", e.target.value)} /></div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div><Label>City</Label><Input required value={form.city} onChange={(e) => updateField("city", e.target.value)} /></div>
              <div><Label>Postal Code</Label><Input required value={form.postalCode} onChange={(e) => updateField("postalCode", e.target.value)} /></div>
              <div>
                <Label>Country</Label>
                <Select value={form.country} onChange={(e) => updateField("country", e.target.value)}>
                  <option>Pakistan</option>
                </Select>
              </div>
            </div>
          </div>

          <div className="card-surface space-y-3 p-5">
            <h2 className="font-bold">Payment Method</h2>
            {PAYMENT_OPTIONS.map((opt) => (
              <label key={opt.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 ${paymentMethod === opt.id ? "border-brand-500 bg-brand-50" : "border-[var(--border-subtle)]"}`}>
                <input type="radio" checked={paymentMethod === opt.id} onChange={() => setPaymentMethod(opt.id)} />
                <opt.icon className="size-5 text-brand-600" />
                <div>
                  <p className="text-sm font-semibold">{opt.label}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">{opt.hint}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="card-surface h-fit space-y-3 p-5">
          <h2 className="font-bold">Order Summary</h2>
          <div className="space-y-2.5">
            {items.map((item) => (
              <div key={item.productId} className="flex items-center gap-2.5 text-sm">
                <ProductImage seed={item.name} className="size-9 shrink-0" />
                <span className="flex-1 truncate">{item.name} × {item.qty}</span>
                <span className="font-medium">{formatPKR(item.price * item.qty)}</span>
              </div>
            ))}
          </div>
          <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3 text-sm">
            <div className="flex justify-between text-[var(--text-secondary)]"><span>Subtotal</span><span>{formatPKR(subtotal)}</span></div>
            <div className="flex justify-between text-[var(--text-secondary)]"><span>Shipping</span><span>{shipping === 0 ? "Free" : formatPKR(shipping)}</span></div>
            <div className="flex justify-between text-base font-bold"><span>Total</span><span>{formatPKR(total)}</span></div>
          </div>
          <Button type="submit" size="lg" className="w-full" loading={placing}>Place Order</Button>
        </div>
      </form>
    </div>
  );
}
