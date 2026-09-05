import { NextResponse } from "next/server";
import { listPayments } from "@/lib/db/repo";
import { requireAdmin } from "@/lib/api-helpers";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;
  return NextResponse.json({ payments: listPayments() });
}
