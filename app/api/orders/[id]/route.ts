import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getOrder, updateOrderStatus } from "@/lib/db/repo";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  const order = getOrder(id);
  if (!order) return jsonError("Order not found.", 404);
  return NextResponse.json({ order });
}

const schema = z.object({
  status: z.enum(["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"]),
  note: z.string().optional(),
});

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("Invalid status update.");

  const order = updateOrderStatus(id, parsed.data.status, parsed.data.note);
  if (!order) return jsonError("Order not found.", 404);
  return NextResponse.json({ order });
}
