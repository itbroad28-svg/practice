import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { getCustomer, customerOrders } from "@/lib/db/repo";
import { formatDate, formatPKR } from "@/lib/utils";
import { ORDER_STATUS_COLOR, ORDER_STATUS_LABEL } from "@/lib/constants";

export default async function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const customer = getCustomer(id);
  if (!customer) notFound();
  const orders = customerOrders(id);
  const totalSpent = orders.reduce((s, o) => s + o.total, 0);

  return (
    <>
      <AdminPageHeader title={customer.name} subtitle="Customer profile" />
      <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[1fr_1.6fr]">
        <div className="space-y-6">
          <Card>
            <CardBody className="flex flex-col items-center gap-3 text-center">
              <div className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-brand-600 text-2xl font-bold text-white">
                {customer.name.charAt(0)}
              </div>
              <div>
                <p className="text-lg font-bold">{customer.name}</p>
                <p className="text-sm text-[var(--text-tertiary)]">{customer.email}</p>
              </div>
              <div className="grid w-full grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-3 text-sm">
                <div><p className="font-bold">{orders.length}</p><p className="text-xs text-[var(--text-tertiary)]">Orders</p></div>
                <div><p className="font-bold">{formatPKR(totalSpent)}</p><p className="text-xs text-[var(--text-tertiary)]">Spent</p></div>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardHeader><CardTitle>Contact Info</CardTitle></CardHeader>
            <CardBody className="space-y-1.5 text-sm text-[var(--text-secondary)]">
              <p>{customer.phone}</p>
              <p>{customer.address}</p>
              <p>{customer.city}</p>
              <p>Customer since {formatDate(customer.createdAt)}</p>
            </CardBody>
          </Card>
        </div>

        <Card>
          <CardHeader><CardTitle>Order History</CardTitle></CardHeader>
          <CardBody className="space-y-3">
            {orders.map((o) => (
              <Link key={o.id} href={`/admin/orders/${o.id}`} className="flex items-center justify-between rounded-lg p-2 hover:bg-[var(--bg-muted)]">
                <div>
                  <p className="font-semibold text-brand-600">{o.orderNumber}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">{formatDate(o.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatPKR(o.total)}</p>
                  <Badge color={ORDER_STATUS_COLOR[o.status]}>{ORDER_STATUS_LABEL[o.status]}</Badge>
                </div>
              </Link>
            ))}
            {orders.length === 0 && <p className="text-sm text-[var(--text-tertiary)]">No orders yet.</p>}
          </CardBody>
        </Card>
      </div>
    </>
  );
}
