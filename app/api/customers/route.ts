import { NextResponse } from "next/server";
import { listCustomers, customerOrders } from "@/lib/db/repo";
import { requireAdmin } from "@/lib/api-helpers";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;

  const customers = listCustomers().map((c) => {
    const orders = customerOrders(c.id);
    return {
      ...c,
      ordersCount: orders.length,
      totalSpent: orders.reduce((sum, o) => sum + o.total, 0),
    };
  });
  return NextResponse.json({ customers });
}
