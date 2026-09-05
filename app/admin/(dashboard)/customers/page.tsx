import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { Card } from "@/components/ui/Card";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { listCustomers, customerOrders } from "@/lib/db/repo";
import { formatDate, formatPKR } from "@/lib/utils";
import type { Customer } from "@/lib/db/types";

interface Row extends Customer {
  ordersCount: number;
  totalSpent: number;
}

export default async function CustomersPage() {
  const customers: Row[] = listCustomers().map((c) => {
    const orders = customerOrders(c.id);
    return { ...c, ordersCount: orders.length, totalSpent: orders.reduce((s, o) => s + o.total, 0) };
  });

  const columns: Column<Row>[] = [
    {
      key: "name",
      header: "Customer",
      render: (c) => (
        <Link href={`/admin/customers/${c.id}`} className="flex items-center gap-3 hover:text-brand-600">
          <div className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-brand-600 text-sm font-bold text-white">
            {c.name.charAt(0)}
          </div>
          <div>
            <p className="font-medium">{c.name}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{c.email}</p>
          </div>
        </Link>
      ),
    },
    { key: "phone", header: "Phone", render: (c) => c.phone },
    { key: "city", header: "City", render: (c) => c.city },
    { key: "orders", header: "Orders", render: (c) => c.ordersCount },
    { key: "spent", header: "Total Spent", render: (c) => <span className="font-semibold">{formatPKR(c.totalSpent)}</span> },
    { key: "since", header: "Customer Since", render: (c) => formatDate(c.createdAt) },
  ];

  return (
    <>
      <AdminPageHeader title="Customers" subtitle={`${customers.length} customers`} />
      <div className="p-4 sm:p-6">
        <Card>
          <DataTable columns={columns} rows={customers} keyExtractor={(c) => c.id} />
        </Card>
      </div>
    </>
  );
}
