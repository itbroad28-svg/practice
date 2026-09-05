"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2 } from "lucide-react";
import type { Category } from "@/lib/db/types";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";

const EMOJI_CHOICES = ["⌚", "🎧", "📷", "🔌", "🎮", "💻", "📱", "🛍️", "🏠", "👕", "📚", "🧴"];

export function CategoriesManager({ categories }: { categories: Array<Category & { productCount: number }> }) {
  const router = useRouter();
  const { push } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [name, setName] = useState("");
  const [icon, setIcon] = useState(EMOJI_CHOICES[0]);
  const [deleting, setDeleting] = useState<Category | null>(null);
  const [saving, setSaving] = useState(false);

  function openCreate() {
    setEditing(null);
    setName("");
    setIcon(EMOJI_CHOICES[0]);
    setModalOpen(true);
  }
  function openEdit(cat: Category) {
    setEditing(cat);
    setName(cat.name);
    setIcon(cat.icon);
    setModalOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(editing ? `/api/categories/${editing.id}` : "/api/categories", {
        method: editing ? "PUT" : "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, icon }),
      });
      if (!res.ok) {
        push("Failed to save category", "error");
        return;
      }
      push(editing ? "Category updated" : "Category created", "success");
      setModalOpen(false);
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleting) return;
    await fetch(`/api/categories/${deleting.id}`, { method: "DELETE" });
    push("Category deleted", "info");
    setDeleting(null);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate} className="gap-1.5"><Plus className="size-4" /> Add Category</Button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((c) => (
          <Card key={c.id} className="tilt-card">
            <CardBody className="flex flex-col items-center gap-2 text-center">
              <span className="text-4xl">{c.icon}</span>
              <p className="font-semibold">{c.name}</p>
              <p className="text-xs text-[var(--text-tertiary)]">{c.productCount} Products</p>
              <div className="mt-2 flex gap-1.5">
                <button onClick={() => openEdit(c)} className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]"><Pencil className="size-4" /></button>
                <button onClick={() => setDeleting(c)} className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-red-50 hover:text-red-600"><Trash2 className="size-4" /></button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Category" : "Add Category"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Category Name</Label>
            <Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Smart Watches" />
          </div>
          <div>
            <Label>Icon</Label>
            <div className="flex flex-wrap gap-2">
              {EMOJI_CHOICES.map((e) => (
                <button
                  type="button"
                  key={e}
                  onClick={() => setIcon(e)}
                  className={`flex size-10 items-center justify-center rounded-xl border text-xl ${icon === e ? "border-brand-500 bg-brand-50" : "border-[var(--border-subtle)]"}`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={saving}>{editing ? "Save Changes" : "Create Category"}</Button>
          </div>
        </form>
      </Modal>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="Delete category?">
        <p className="text-sm text-[var(--text-secondary)]">Are you sure you want to delete <strong>{deleting?.name}</strong>?</p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDeleting(null)}>Cancel</Button>
          <Button variant="danger" onClick={confirmDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
