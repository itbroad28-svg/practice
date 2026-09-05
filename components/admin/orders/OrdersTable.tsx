"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import type { Order } from "@/lib/db/types";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Input, Select } from "@/components/ui/Input";
import { ORDER_STATUS_COLOR, ORDER_STATUS_LABEL, PAYMENT_STATUS_LABEL } from "@/lib/constants";
import { formatDate, formatPKR } from "@/lib/utils";

export function OrdersTable({ orders }: { orders: Order[] }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const filtered = orders.filter((o) => {
    if (status && o.status !== status) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!o.orderNumber.toLowerCase().includes(q) && !o.customer.fullName.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const columns: Column<Order>[] = [
    { key: "id", header: "Order ID", render: (o) => <span className="font-semibold text-brand-600">{o.orderNumber}</span> },
    { key: "customer", header: "Customer", render: (o) => o.customer.fullName },
    { key: "items", header: "Items", render: (o) => `${o.items.reduce((s, i) => s + i.qty, 0)} item(s)` },
    { key: "amount", header: "Amount", render: (o) => <span className="font-semibold">{formatPKR(o.total)}</span> },
    { key: "payment", header: "Payment", render: (o) => `${o.paymentMethod.toUpperCase()} · ${PAYMENT_STATUS_LABEL[o.paymentStatus]}` },
    { key: "status", header: "Status", render: (o) => <Badge color={ORDER_STATUS_COLOR[o.status]}>{ORDER_STATUS_LABEL[o.status]}</Badge> },
    { key: "date", header: "Date", render: (o) => formatDate(o.createdAt) },
  ];

  return (
    <div className="space-y-4">
      <div className="card-surface flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <div className="flex-1">
          <Input icon={<Search className="size-4" />} placeholder="Search by order # or customer..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select className="sm:w-48" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Status</option>
          {Object.entries(ORDER_STATUS_LABEL).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </Select>
      </div>
      <div className="card-surface">
        <DataTable columns={columns} rows={filtered} keyExtractor={(o) => o.id} onRowClick={(o) => router.push(`/admin/orders/${o.id}`)} emptyMessage="No orders match your filters." />
      </div>
    </div>
  );
}
