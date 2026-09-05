"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { Category, Product, Supplier } from "@/lib/db/types";
import { Button } from "@/components/ui/Button";
import { Input, Label, Select, Textarea } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

export interface ProductFormValues {
  name: string;
  categoryId: string;
  price: number;
  compareAtPrice?: number;
  costPrice: number;
  stock: number;
  colorway: string;
  description: string;
  specs: Array<{ label: string; value: string }>;
  status: Product["status"];
  supplierId: string;
  tags: string[];
}

function toValues(product?: Product): ProductFormValues {
  if (!product) {
    return {
      name: "",
      categoryId: "",
      price: 0,
      compareAtPrice: undefined,
      costPrice: 0,
      stock: 0,
      colorway: "",
      description: "",
      specs: [{ label: "", value: "" }],
      status: "active",
      supplierId: "",
      tags: [],
    };
  }
  return {
    name: product.name,
    categoryId: product.categoryId,
    price: product.price,
    compareAtPrice: product.compareAtPrice,
    costPrice: product.costPrice,
    stock: product.stock,
    colorway: product.colorway,
    description: product.description,
    specs: product.specs.length ? product.specs : [{ label: "", value: "" }],
    status: product.status,
    supplierId: product.supplierId,
    tags: product.tags,
  };
}

export function ProductForm({
  product,
  categories,
  suppliers,
  onDone,
}: {
  product?: Product;
  categories: Category[];
  suppliers: Supplier[];
  onDone: () => void;
}) {
  const [values, setValues] = useState<ProductFormValues>(toValues(product));
  const [tagsInput, setTagsInput] = useState(product?.tags.join(", ") ?? "");
  const [saving, setSaving] = useState(false);
  const { push } = useToast();

  function updateSpec(index: number, key: "label" | "value", value: string) {
    setValues((v) => ({ ...v, specs: v.specs.map((s, i) => (i === index ? { ...s, [key]: value } : s)) }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...values,
        compareAtPrice: values.compareAtPrice || undefined,
        specs: values.specs.filter((s) => s.label && s.value),
        tags: tagsInput.split(",").map((t) => t.trim()).filter(Boolean),
      };
      const res = await fetch(product ? `/api/products/${product.id}` : "/api/products", {
        method: product ? "PUT" : "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        push(data.error ?? "Failed to save product", "error");
        return;
      }
      push(product ? "Product updated" : "Product created", "success");
      onDone();
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label>Product Name</Label>
        <Input required value={values.name} onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))} placeholder="e.g. Smart Watch Series 8" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Category</Label>
          <Select required value={values.categoryId} onChange={(e) => setValues((v) => ({ ...v, categoryId: e.target.value }))}>
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
            ))}
          </Select>
        </div>
        <div>
          <Label>Supplier / Markaz</Label>
          <Select required value={values.supplierId} onChange={(e) => setValues((v) => ({ ...v, supplierId: e.target.value }))}>
            <option value="">Select supplier</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <Label>Price (PKR)</Label>
          <Input type="number" required min={0} value={values.price} onChange={(e) => setValues((v) => ({ ...v, price: Number(e.target.value) }))} />
        </div>
        <div>
          <Label>Compare-at Price</Label>
          <Input type="number" min={0} value={values.compareAtPrice ?? ""} onChange={(e) => setValues((v) => ({ ...v, compareAtPrice: e.target.value ? Number(e.target.value) : undefined }))} />
        </div>
        <div>
          <Label>Cost Price</Label>
          <Input type="number" required min={0} value={values.costPrice} onChange={(e) => setValues((v) => ({ ...v, costPrice: Number(e.target.value) }))} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <Label>Stock</Label>
          <Input type="number" required min={0} value={values.stock} onChange={(e) => setValues((v) => ({ ...v, stock: Number(e.target.value) }))} />
        </div>
        <div>
          <Label>Colorway</Label>
          <Input value={values.colorway} onChange={(e) => setValues((v) => ({ ...v, colorway: e.target.value }))} placeholder="Black" />
        </div>
        <div>
          <Label>Status</Label>
          <Select value={values.status} onChange={(e) => setValues((v) => ({ ...v, status: e.target.value as Product["status"] }))}>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
            <option value="out_of_stock">Out of stock</option>
          </Select>
        </div>
      </div>

      <div>
        <Label>Description</Label>
        <Textarea required value={values.description} onChange={(e) => setValues((v) => ({ ...v, description: e.target.value }))} />
      </div>

      <div>
        <Label>Tags (comma separated)</Label>
        <Input value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} placeholder="bestseller, trending" />
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <Label>Specifications</Label>
          <button type="button" onClick={() => setValues((v) => ({ ...v, specs: [...v.specs, { label: "", value: "" }] }))} className="flex items-center gap-1 text-xs font-semibold text-brand-600">
            <Plus className="size-3.5" /> Add spec
          </button>
        </div>
        <div className="space-y-2">
          {values.specs.map((spec, i) => (
            <div key={i} className="flex gap-2">
              <Input placeholder="Label" value={spec.label} onChange={(e) => updateSpec(i, "label", e.target.value)} />
              <Input placeholder="Value" value={spec.value} onChange={(e) => updateSpec(i, "value", e.target.value)} />
              <button type="button" onClick={() => setValues((v) => ({ ...v, specs: v.specs.filter((_, idx) => idx !== i) }))} className="shrink-0 text-[var(--text-tertiary)] hover:text-red-500">
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onDone}>Cancel</Button>
        <Button type="submit" loading={saving}>{product ? "Save Changes" : "Create Product"}</Button>
      </div>
    </form>
  );
}
