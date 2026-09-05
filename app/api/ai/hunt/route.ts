import { NextResponse } from "next/server";
import { listAiHuntResults } from "@/lib/db/repo";
import { runProductHunt } from "@/lib/ai/scoring";
import { requireAdmin } from "@/lib/api-helpers";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;
  return NextResponse.json({ results: listAiHuntResults() });
}

export async function POST() {
  const { response } = await requireAdmin();
  if (response) return response;
  const results = runProductHunt(8);
  return NextResponse.json({ results });
}
