import { AdminPageHeader } from "@/components/admin/AdminShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { listPayments } from "@/lib/db/repo";
import { PAYMENT_STATUS_LABEL } from "@/lib/constants";
import { formatDateTime, formatPKR } from "@/lib/utils";
import type { Payment } from "@/lib/db/types";

const STATUS_COLOR: Record<string, string> = { paid: "green", pending: "amber", refunded: "blue", failed: "red" };

export default async function PaymentsPage() {
  const payments = listPayments();
  const totalPaid = payments.filter((p) => p.status === "paid").reduce((s, p) => s + p.amount, 0);
  const totalPending = payments.filter((p) => p.status === "pending").reduce((s, p) => s + p.amount, 0);

  const columns: Column<Payment>[] = [
    { key: "order", header: "Order", render: (p) => <span className="font-semibold text-brand-600">{p.orderNumber}</span> },
    { key: "method", header: "Method", render: (p) => <span className="uppercase">{p.method}</span> },
    { key: "amount", header: "Amount", render: (p) => <span className="font-semibold">{formatPKR(p.amount)}</span> },
    { key: "txn", header: "Transaction ID", render: (p) => <span className="font-mono text-xs">{p.transactionId}</span> },
    { key: "status", header: "Status", render: (p) => <Badge color={STATUS_COLOR[p.status]}>{PAYMENT_STATUS_LABEL[p.status]}</Badge> },
    { key: "date", header: "Date", render: (p) => formatDateTime(p.createdAt) },
  ];

  return (
    <>
      <AdminPageHeader title="Payments" subtitle={`${payments.length} transactions`} />
      <div className="space-y-4 p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <Card><div className="p-4"><p className="text-xs text-[var(--text-tertiary)]">Total Collected</p><p className="text-xl font-bold text-emerald-600">{formatPKR(totalPaid)}</p></div></Card>
          <Card><div className="p-4"><p className="text-xs text-[var(--text-tertiary)]">Pending (COD)</p><p className="text-xl font-bold text-amber-600">{formatPKR(totalPending)}</p></div></Card>
          <Card><div className="p-4"><p className="text-xs text-[var(--text-tertiary)]">Transactions</p><p className="text-xl font-bold">{payments.length}</p></div></Card>
        </div>
        <Card>
          <DataTable columns={columns} rows={payments} keyExtractor={(p) => p.id} />
        </Card>
      </div>
    </>
  );
}
