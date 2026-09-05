import { NextResponse } from "next/server";
import { getAnalyticsSummary } from "@/lib/analytics";
import { requireAdmin } from "@/lib/api-helpers";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;
  return NextResponse.json(getAnalyticsSummary());
}
