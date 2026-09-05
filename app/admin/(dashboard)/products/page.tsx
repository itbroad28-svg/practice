import { AdminPageHeader } from "@/components/admin/AdminShell";
import { ProductsManager } from "@/components/admin/products/ProductsManager";
import { listCategories, listProducts, listSuppliers } from "@/lib/db/repo";

export default async function ProductsPage() {
  const products = listProducts();
  const categories = listCategories();
  const suppliers = listSuppliers();

  return (
    <>
      <AdminPageHeader title="Products" subtitle={`${products.length} products in your catalog`} />
      <div className="p-4 sm:p-6">
        <ProductsManager products={products} categories={categories} suppliers={suppliers} />
      </div>
    </>
  );
}
