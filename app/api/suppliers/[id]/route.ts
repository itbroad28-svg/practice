import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addSupplierLog, getSupplier, updateSupplier } from "@/lib/db/repo";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;
  const { id } = await params;
  const supplier = getSupplier(id);
  if (!supplier) return jsonError("Supplier not found.", 404);
  return NextResponse.json({ supplier });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;
  const { id } = await params;
  const patch = await request.json().catch(() => null);
  if (!patch) return jsonError("Invalid payload.");
  const supplier = updateSupplier(id, patch);
  if (!supplier) return jsonError("Supplier not found.", 404);
  return NextResponse.json({ supplier });
}

const logSchema = z.object({ type: z.enum(["restock", "delay", "quality", "info"]), message: z.string().min(2) });

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;
  const { id } = await params;
  const parsed = logSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("Invalid log entry.");
  const supplier = addSupplierLog(id, { ...parsed.data, date: new Date().toISOString() });
  if (!supplier) return jsonError("Supplier not found.", 404);
  return NextResponse.json({ supplier });
}
