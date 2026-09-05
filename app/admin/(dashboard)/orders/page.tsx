import { AdminPageHeader } from "@/components/admin/AdminShell";
import { OrdersTable } from "@/components/admin/orders/OrdersTable";
import { listOrders } from "@/lib/db/repo";

export default async function OrdersPage() {
  const orders = listOrders();
  return (
    <>
      <AdminPageHeader title="Orders" subtitle={`${orders.length} total orders`} />
      <div className="p-4 sm:p-6">
        <OrdersTable orders={orders} />
      </div>
    </>
  );
}
