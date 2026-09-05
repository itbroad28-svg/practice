import { NextRequest, NextResponse } from "next/server";
import { listOrders } from "@/lib/db/repo";
import { requireAdmin } from "@/lib/api-helpers";
import type { OrderStatus } from "@/lib/db/types";

export async function GET(request: NextRequest) {
  const { response } = await requireAdmin();
  if (response) return response;

  const status = request.nextUrl.searchParams.get("status") as OrderStatus | null;
  const orders = listOrders({ status: status || undefined });
  return NextResponse.json({ orders });
}
