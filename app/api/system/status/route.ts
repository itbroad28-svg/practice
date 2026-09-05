import { NextResponse } from "next/server";
import { getSystemStatus } from "@/lib/system/status";
import { requireAdmin } from "@/lib/api-helpers";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;
  return NextResponse.json({ components: getSystemStatus() });
}
