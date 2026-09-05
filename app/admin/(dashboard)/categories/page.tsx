import { AdminPageHeader } from "@/components/admin/AdminShell";
import { CategoriesManager } from "@/components/admin/categories/CategoriesManager";
import { listCategories, productCountByCategory } from "@/lib/db/repo";

export default async function CategoriesPage() {
  const categories = listCategories().map((c) => ({ ...c, productCount: productCountByCategory(c.id) }));
  return (
    <>
      <AdminPageHeader title="Categories" subtitle={`${categories.length} categories`} />
      <div className="p-4 sm:p-6">
        <CategoriesManager categories={categories} />
      </div>
    </>
  );
}
