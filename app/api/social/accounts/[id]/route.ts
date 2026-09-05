import { NextRequest, NextResponse } from "next/server";
import { disconnectSocialAccount } from "@/lib/db/repo";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  const account = disconnectSocialAccount(id);
  if (!account) return jsonError("Account not found.", 404);
  return NextResponse.json({ ok: true });
}
