import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { upsertSocialAccount } from "@/lib/db/repo";
import { getAuthorizeUrl, sanitizeAccount } from "@/lib/social/providers";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import type { SocialPlatform } from "@/lib/db/types";

const DEMO_ACCOUNTS: Record<SocialPlatform, { accountName: string; handle: string }> = {
  tiktok: { accountName: "AutoCommerce PK", handle: "@autocommerce.pk" },
  facebook: { accountName: "AutoCommerce Store", handle: "autocommerce.pk" },
  instagram: { accountName: "AutoCommerce", handle: "@autocommerce.pk" },
};

export async function POST(_request: NextRequest, { params }: { params: Promise<{ platform: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { platform } = await params;
  if (!(platform in DEMO_ACCOUNTS)) return jsonError("Unknown platform.", 400);
  const p = platform as SocialPlatform;

  const state = randomBytes(8).toString("hex");
  const redirectUrl = getAuthorizeUrl(p, state);
  if (redirectUrl) return NextResponse.json({ redirectUrl });

  // No developer credentials configured for this platform — connect instantly in demo mode.
  const account = upsertSocialAccount(p, {
    status: "connected",
    ...DEMO_ACCOUNTS[p],
    connectedAt: new Date().toISOString(),
    stats: { videos: p === "tiktok" ? 12 : p === "instagram" ? 15 : 0, posts: p === "facebook" ? 18 : 0, scheduled: p === "facebook" ? 9 : p === "instagram" ? 7 : 6 },
  });
  return NextResponse.json({ account: sanitizeAccount(account) });
}
