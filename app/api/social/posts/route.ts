import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createSocialPost, getSocialAccountByPlatform, getVideo, listSocialPosts } from "@/lib/db/repo";
import { publishVideo } from "@/lib/social/providers";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;
  return NextResponse.json({ posts: listSocialPosts() });
}

const schema = z.object({
  videoId: z.string().min(1),
  platforms: z.array(z.enum(["tiktok", "facebook", "instagram"])).min(1),
  caption: z.string().min(1),
  scheduledFor: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const { response } = await requireAdmin();
  if (response) return response;

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError(parsed.error.issues[0]?.message ?? "Invalid post payload.");

  const video = getVideo(parsed.data.videoId);
  if (!video) return jsonError("Video job not found.", 404);
  if (!video.outputUrl) return jsonError("This video hasn't finished rendering yet.", 400);

  const posts = [];
  for (const platform of parsed.data.platforms) {
    const account = getSocialAccountByPlatform(platform);
    if (parsed.data.scheduledFor) {
      posts.push(
        createSocialPost({
          platform,
          videoId: video.id,
          productId: video.productId,
          productName: video.productName,
          caption: parsed.data.caption,
          status: "scheduled",
          scheduledFor: parsed.data.scheduledFor,
        })
      );
      continue;
    }

    const result = await publishVideo(platform, {
      videoUrl: video.outputUrl,
      caption: parsed.data.caption,
      pageAccessToken: account?.accessToken,
      pageId: account?.pageId,
      igUserId: account?.igUserId,
    });

    posts.push(
      createSocialPost({
        platform,
        videoId: video.id,
        productId: video.productId,
        productName: video.productName,
        caption: parsed.data.caption,
        status: result.ok ? "published" : "failed",
        publishedAt: result.ok ? new Date().toISOString() : undefined,
        error: result.ok ? undefined : result.error,
      })
    );
  }

  return NextResponse.json({ posts }, { status: 201 });
}
