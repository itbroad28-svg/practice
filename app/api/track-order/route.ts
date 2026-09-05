import { NextRequest, NextResponse } from "next/server";
import { getOrder } from "@/lib/db/repo";
import { jsonError } from "@/lib/api-helpers";

export async function GET(request: NextRequest) {
  const orderNumber = request.nextUrl.searchParams.get("order");
  if (!orderNumber) return jsonError("Order number is required.");

  const order = getOrder(orderNumber);
  if (!order) return jsonError("No order found with that number.", 404);

  return NextResponse.json({ order });
}
