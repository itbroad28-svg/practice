import { NextRequest, NextResponse } from "next/server";
import { deleteCategory, updateCategory } from "@/lib/db/repo";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  const patch = await request.json().catch(() => null);
  if (!patch) return jsonError("Invalid payload.");
  const category = updateCategory(id, patch);
  if (!category) return jsonError("Category not found.", 404);
  return NextResponse.json({ category });
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  const ok = deleteCategory(id);
  if (!ok) return jsonError("Category not found.", 404);
  return NextResponse.json({ ok: true });
}
