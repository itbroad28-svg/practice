import { NextRequest, NextResponse } from "next/server";
import { deleteProduct, getProduct, updateProduct } from "@/lib/db/repo";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return jsonError("Product not found.", 404);
  return NextResponse.json({ product });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  const patch = await request.json().catch(() => null);
  if (!patch) return jsonError("Invalid payload.");

  const product = updateProduct(id, patch);
  if (!product) return jsonError("Product not found.", 404);
  return NextResponse.json({ product });
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  const ok = deleteProduct(id);
  if (!ok) return jsonError("Product not found.", 404);
  return NextResponse.json({ ok: true });
}
