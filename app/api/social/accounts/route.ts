import { NextResponse } from "next/server";
import { listSocialAccounts } from "@/lib/db/repo";
import { sanitizeAccount } from "@/lib/social/providers";
import { requireAdmin } from "@/lib/api-helpers";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;

  const accounts = listSocialAccounts().map(sanitizeAccount);
  return NextResponse.json({ accounts });
}
