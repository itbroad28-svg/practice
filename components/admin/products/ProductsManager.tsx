"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus, Search, Pencil, Trash2, Star } from "lucide-react";
import type { Category, Product, Supplier } from "@/lib/db/types";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { ProductImage } from "@/components/ui/ProductImage";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { ProductForm } from "@/components/admin/products/ProductForm";
import { useToast } from "@/components/ui/Toast";
import { formatPKR } from "@/lib/utils";

const STATUS_BADGE: Record<Product["status"], string> = {
  active: "green",
  draft: "gray",
  archived: "red",
  out_of_stock: "orange",
};

export function ProductsManager({ products, categories, suppliers }: { products: Product[]; categories: Category[]; suppliers: Supplier[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { push } = useToast();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | undefined>(undefined);
  const [deleting, setDeleting] = useState<Product | null>(null);

  const categoryById = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);

  useEffect(() => {
    if (searchParams.get("new") === "1") {
      // Opening the create-product modal in response to a `?new=1` deep link.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEditing(undefined);
      setModalOpen(true);
      router.replace("/admin/products");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const filtered = products.filter((p) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.sku.toLowerCase().includes(search.toLowerCase())) return false;
    if (categoryFilter && p.categoryId !== categoryFilter) return false;
    if (statusFilter && p.status !== statusFilter) return false;
    return true;
  });

  function openCreate() {
    setEditing(undefined);
    setModalOpen(true);
  }
  function openEdit(product: Product) {
    setEditing(product);
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
    router.refresh();
  }

  async function confirmDelete() {
    if (!deleting) return;
    await fetch(`/api/products/${deleting.id}`, { method: "DELETE" });
    push("Product deleted", "info");
    setDeleting(null);
    router.refresh();
  }

  const columns: Column<Product>[] = [
    {
      key: "product",
      header: "Product",
      render: (p) => (
        <div className="flex items-center gap-3">
          <ProductImage seed={p.name} className="size-11 shrink-0" />
          <div className="min-w-0">
            <p className="max-w-[220px] truncate font-medium">{p.name}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{p.sku}</p>
          </div>
        </div>
      ),
    },
    { key: "category", header: "Category", render: (p) => categoryById.get(p.categoryId)?.name ?? "—" },
    {
      key: "price",
      header: "Price",
      render: (p) => (
        <div>
          <p className="font-semibold">{formatPKR(p.price)}</p>
          {p.compareAtPrice && <p className="text-xs text-[var(--text-tertiary)] line-through">{formatPKR(p.compareAtPrice)}</p>}
        </div>
      ),
    },
    { key: "stock", header: "Stock", render: (p) => <span className={p.stock < 20 ? "font-semibold text-amber-600" : ""}>{p.stock}</span> },
    { key: "sold", header: "Sold", render: (p) => p.sold },
    {
      key: "rating",
      header: "Rating",
      render: (p) => (
        <span className="flex items-center gap-1">
          <Star className="size-3.5 fill-amber-400 text-amber-400" /> {p.rating}
        </span>
      ),
    },
    { key: "status", header: "Status", render: (p) => <Badge color={STATUS_BADGE[p.status]}>{p.status.replace("_", " ")}</Badge> },
    {
      key: "actions",
      header: "",
      render: (p) => (
        <div className="flex items-center gap-1">
          <button onClick={() => openEdit(p)} className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]"><Pencil className="size-4" /></button>
          <button onClick={() => setDeleting(p)} className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-red-50 hover:text-red-600"><Trash2 className="size-4" /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="card-surface flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <div className="flex-1">
          <Input icon={<Search className="size-4" />} placeholder="Search by name or SKU..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select className="sm:w-48" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </Select>
        <Select className="sm:w-40" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
          <option value="out_of_stock">Out of stock</option>
        </Select>
        <Button onClick={openCreate} className="gap-1.5"><Plus className="size-4" /> Add Product</Button>
      </div>

      <div className="card-surface">
        <DataTable columns={columns} rows={filtered} keyExtractor={(p) => p.id} emptyMessage="No products match your filters." />
      </div>

      <Modal open={modalOpen} onClose={closeModal} title={editing ? "Edit Product" : "Add Product"} maxWidth="max-w-2xl">
        <ProductForm product={editing} categories={categories} suppliers={suppliers} onDone={closeModal} />
      </Modal>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="Delete product?">
        <p className="text-sm text-[var(--text-secondary)]">
          Are you sure you want to delete <strong>{deleting?.name}</strong>? This cannot be undone.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDeleting(null)}>Cancel</Button>
          <Button variant="danger" onClick={confirmDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
