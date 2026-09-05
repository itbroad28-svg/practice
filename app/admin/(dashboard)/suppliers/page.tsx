import { AdminPageHeader } from "@/components/admin/AdminShell";
import { SuppliersManager } from "@/components/admin/suppliers/SuppliersManager";
import { listSuppliers } from "@/lib/db/repo";

export default async function SuppliersPage() {
  const suppliers = listSuppliers();
  return (
    <>
      <AdminPageHeader title="Supplier Logs" subtitle={`${suppliers.length} suppliers / markaz partners`} />
      <div className="p-4 sm:p-6">
        <SuppliersManager suppliers={suppliers} />
      </div>
    </>
  );
}
