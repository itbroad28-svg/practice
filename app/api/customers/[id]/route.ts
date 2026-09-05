import { NextRequest, NextResponse } from "next/server";
import { getCustomer, customerOrders } from "@/lib/db/repo";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  const customer = getCustomer(id);
  if (!customer) return jsonError("Customer not found.", 404);
  const orders = customerOrders(id);
  return NextResponse.json({ customer, orders });
}
