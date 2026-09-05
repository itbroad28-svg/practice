import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/Card";
import { ProductImage } from "@/components/ui/ProductImage";
import { OrderStatusPanel } from "@/components/admin/orders/OrderStatusPanel";
import { getOrder } from "@/lib/db/repo";
import { formatPKR } from "@/lib/utils";

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = getOrder(id);
  if (!order) notFound();

  return (
    <>
      <AdminPageHeader title={order.orderNumber} subtitle="Order details" />
      <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Items</CardTitle></CardHeader>
            <CardBody className="space-y-3">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <ProductImage seed={item.name} className="size-14 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{item.name}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">Qty: {item.qty}</p>
                  </div>
                  <p className="font-semibold">{formatPKR(item.price * item.qty)}</p>
                </div>
              ))}
              <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3 text-sm">
                <div className="flex justify-between text-[var(--text-secondary)]"><span>Subtotal</span><span>{formatPKR(order.subtotal)}</span></div>
                <div className="flex justify-between text-[var(--text-secondary)]"><span>Shipping</span><span>{order.shipping === 0 ? "Free" : formatPKR(order.shipping)}</span></div>
                {order.discount > 0 && <div className="flex justify-between text-emerald-600"><span>Discount</span><span>-{formatPKR(order.discount)}</span></div>}
                <div className="flex justify-between text-base font-bold"><span>Total</span><span>{formatPKR(order.total)}</span></div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader><CardTitle>Order Status</CardTitle></CardHeader>
            <CardBody>
              <OrderStatusPanel order={order} />
            </CardBody>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Customer</CardTitle></CardHeader>
            <CardBody className="space-y-1.5 text-sm">
              <p className="font-semibold">{order.customer.fullName}</p>
              <p className="text-[var(--text-secondary)]">{order.customer.email}</p>
              <p className="text-[var(--text-secondary)]">{order.customer.phone}</p>
            </CardBody>
          </Card>
          <Card>
            <CardHeader><CardTitle>Shipping Address</CardTitle></CardHeader>
            <CardBody className="space-y-1 text-sm text-[var(--text-secondary)]">
              <p>{order.customer.address}</p>
              <p>{order.customer.city}, {order.customer.postalCode}</p>
              <p>{order.customer.country}</p>
            </CardBody>
          </Card>
          <Card>
            <CardHeader><CardTitle>Payment</CardTitle></CardHeader>
            <CardBody className="space-y-1.5 text-sm">
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Method</span><span className="font-medium uppercase">{order.paymentMethod}</span></div>
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Status</span><span className="font-medium capitalize">{order.paymentStatus}</span></div>
            </CardBody>
          </Card>
        </div>
      </div>
    </>
  );
}
