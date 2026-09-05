import type { SocialAccount, SocialPlatform } from "@/lib/db/types";

/** Strips server-only OAuth fields before an account is sent to the browser. */
export function sanitizeAccount(account: SocialAccount) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { accessToken, pageId, igUserId, ...safe } = account;
  return safe;
}

interface PlatformCredentials {
  clientId?: string;
  clientSecret?: string;
  configured: boolean;
}

function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

export function getCredentials(platform: SocialPlatform): PlatformCredentials {
  switch (platform) {
    case "tiktok":
      return {
        clientId: process.env.TIKTOK_CLIENT_KEY,
        clientSecret: process.env.TIKTOK_CLIENT_SECRET,
        configured: Boolean(process.env.TIKTOK_CLIENT_KEY && process.env.TIKTOK_CLIENT_SECRET),
      };
    case "facebook":
      return {
        clientId: process.env.FACEBOOK_APP_ID,
        clientSecret: process.env.FACEBOOK_APP_SECRET,
        configured: Boolean(process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET),
      };
    case "instagram":
      return {
        clientId: process.env.FACEBOOK_APP_ID,
        clientSecret: process.env.FACEBOOK_APP_SECRET,
        configured: Boolean(process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET),
      };
  }
}

/**
 * Builds the real OAuth authorize URL for a platform when developer
 * credentials are configured via environment variables. Returns null when no
 * credentials are set, so the caller can fall back to an instant demo
 * connection instead of a broken redirect.
 */
export function getAuthorizeUrl(platform: SocialPlatform, state: string): string | null {
  const creds = getCredentials(platform);
  if (!creds.configured) return null;
  const redirectUri = `${siteUrl()}/api/social/connect/${platform}/callback`;

  switch (platform) {
    case "tiktok":
      return (
        `https://www.tiktok.com/v2/auth/authorize/?client_key=${creds.clientId}` +
        `&scope=user.info.basic,video.publish&response_type=code` +
        `&redirect_uri=${encodeURIComponent(redirectUri)}&state=${state}`
      );
    case "facebook":
      return (
        `https://www.facebook.com/v19.0/dialog/oauth?client_id=${creds.clientId}` +
        `&redirect_uri=${encodeURIComponent(redirectUri)}` +
        `&scope=pages_show_list,pages_manage_posts,pages_read_engagement&state=${state}`
      );
    case "instagram":
      return (
        `https://www.facebook.com/v19.0/dialog/oauth?client_id=${creds.clientId}` +
        `&redirect_uri=${encodeURIComponent(redirectUri)}` +
        `&scope=instagram_basic,instagram_content_publish,pages_show_list&state=${state}`
      );
  }
}

export interface TokenExchangeResult {
  ok: boolean;
  accessToken?: string;
  accountName?: string;
  handle?: string;
  pageId?: string;
  igUserId?: string;
  error?: string;
}

/** Exchanges an OAuth `code` for an access token once real developer credentials are configured. */
export async function exchangeCodeForToken(platform: SocialPlatform, code: string): Promise<TokenExchangeResult> {
  const creds = getCredentials(platform);
  if (!creds.configured) return { ok: false, error: "Platform credentials not configured." };
  const redirectUri = `${siteUrl()}/api/social/connect/${platform}/callback`;

  try {
    if (platform === "facebook" || platform === "instagram") {
      const tokenRes = await fetch(
        `https://graph.facebook.com/v19.0/oauth/access_token?client_id=${creds.clientId}&client_secret=${creds.clientSecret}` +
          `&redirect_uri=${encodeURIComponent(redirectUri)}&code=${code}`
      );
      const tokenData = await tokenRes.json();
      if (!tokenRes.ok || !tokenData.access_token) return { ok: false, error: tokenData?.error?.message ?? "Token exchange failed" };

      const profileRes = await fetch(`https://graph.facebook.com/v19.0/me?fields=name&access_token=${tokenData.access_token}`);
      const profile = await profileRes.json();
      return { ok: true, accessToken: tokenData.access_token, accountName: profile?.name ?? "Connected account", handle: profile?.id };
    }

    if (platform === "tiktok") {
      const tokenRes = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_key: creds.clientId!,
          client_secret: creds.clientSecret!,
          code,
          grant_type: "authorization_code",
          redirect_uri: redirectUri,
        }),
      });
      const tokenData = await tokenRes.json();
      if (!tokenRes.ok || !tokenData.access_token) return { ok: false, error: tokenData?.error_description ?? "Token exchange failed" };
      return { ok: true, accessToken: tokenData.access_token, accountName: "TikTok account", handle: tokenData.open_id };
    }

    return { ok: false, error: "Unsupported platform." };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Token exchange failed" };
  }
}

export interface PublishResult {
  ok: boolean;
  url?: string;
  error?: string;
  demo: boolean;
}

/**
 * Publishes a rendered video to a connected platform. With real credentials +
 * a page/user access token on the account, this calls the platform's Graph
 * API; without them it simulates a successful publish so the Social
 * Publishing screen is fully usable out of the box.
 */
export async function publishVideo(
  platform: SocialPlatform,
  opts: { videoUrl: string; caption: string; pageAccessToken?: string; pageId?: string; igUserId?: string }
): Promise<PublishResult> {
  const creds = getCredentials(platform);
  if (!creds.configured || !opts.pageAccessToken) {
    return { ok: true, demo: true, url: opts.videoUrl };
  }

  const absoluteVideoUrl = opts.videoUrl.startsWith("http") ? opts.videoUrl : `${siteUrl()}${opts.videoUrl}`;

  try {
    if (platform === "facebook" && opts.pageId) {
      const res = await fetch(`https://graph.facebook.com/v19.0/${opts.pageId}/videos`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          file_url: absoluteVideoUrl,
          description: opts.caption,
          access_token: opts.pageAccessToken,
        }),
      });
      const data = await res.json();
      if (!res.ok) return { ok: false, demo: false, error: data?.error?.message ?? "Facebook publish failed" };
      return { ok: true, demo: false, url: `https://facebook.com/${data.id}` };
    }

    if (platform === "instagram" && opts.igUserId) {
      const create = await fetch(`https://graph.facebook.com/v19.0/${opts.igUserId}/media`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          media_type: "REELS",
          video_url: absoluteVideoUrl,
          caption: opts.caption,
          access_token: opts.pageAccessToken,
        }),
      });
      const created = await create.json();
      if (!create.ok) return { ok: false, demo: false, error: created?.error?.message ?? "Instagram container failed" };

      const publish = await fetch(`https://graph.facebook.com/v19.0/${opts.igUserId}/media_publish`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ creation_id: created.id, access_token: opts.pageAccessToken }),
      });
      const published = await publish.json();
      if (!publish.ok) return { ok: false, demo: false, error: published?.error?.message ?? "Instagram publish failed" };
      return { ok: true, demo: false, url: `https://instagram.com/reel/${published.id}` };
    }

    // TikTok's Content Posting API requires an app review + resumable upload
    // session beyond the scope of a single fetch call — treated as demo mode
    // here until a reviewed TikTok app is wired up.
    return { ok: true, demo: true, url: absoluteVideoUrl };
  } catch (error) {
    return { ok: false, demo: false, error: error instanceof Error ? error.message : "Publish failed" };
  }
}
