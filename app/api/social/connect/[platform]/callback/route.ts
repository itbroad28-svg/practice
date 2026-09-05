import { NextRequest, NextResponse } from "next/server";
import { upsertSocialAccount } from "@/lib/db/repo";
import { exchangeCodeForToken } from "@/lib/social/providers";
import type { SocialPlatform } from "@/lib/db/types";

const VALID_PLATFORMS: SocialPlatform[] = ["tiktok", "facebook", "instagram"];

/** Real OAuth redirect target — only reached when developer credentials are configured. */
export async function GET(request: NextRequest, { params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params;
  const code = request.nextUrl.searchParams.get("code");
  const settingsUrl = new URL("/admin/settings", request.url);

  if (!VALID_PLATFORMS.includes(platform as SocialPlatform) || !code) {
    settingsUrl.searchParams.set("social_error", "missing_code");
    return NextResponse.redirect(settingsUrl);
  }

  const p = platform as SocialPlatform;
  const result = await exchangeCodeForToken(p, code);
  if (!result.ok) {
    settingsUrl.searchParams.set("social_error", result.error ?? "connect_failed");
    return NextResponse.redirect(settingsUrl);
  }

  upsertSocialAccount(p, {
    status: "connected",
    accountName: result.accountName ?? "Connected account",
    handle: result.handle ?? "",
    connectedAt: new Date().toISOString(),
    accessToken: result.accessToken,
    pageId: result.pageId,
    igUserId: result.igUserId,
  });

  settingsUrl.searchParams.set("social_connected", p);
  return NextResponse.redirect(settingsUrl);
}
