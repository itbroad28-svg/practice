import { NextRequest, NextResponse } from "next/server";
import path from "node:path";
import { getProduct, getVideo, updateVideoJob } from "@/lib/db/repo";
import { generateVoiceOver } from "@/lib/ai/voice";
import { renderProductVideo } from "@/lib/video/ffmpeg";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

/**
 * Advances a video job exactly one step through the pipeline:
 * script -> voice -> media -> rendering (renders + finishes in this step) -> ready
 */
export async function POST(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { response } = await requireAdmin();
  if (response) return response;

  const { id } = await params;
  const job = getVideo(id);
  if (!job) return jsonError("Video job not found.", 404);
  if (!job.script) return jsonError("Video job has no script yet.", 400);

  if (job.stage === "script") {
    const voice = await generateVoiceOver(job.id, job.script.english);
    const video = updateVideoJob(id, { stage: "voice", progress: 35, voiceUrl: voice.url });
    return NextResponse.json({ video });
  }

  if (job.stage === "voice") {
    const video = updateVideoJob(id, { stage: "media", progress: 55 });
    return NextResponse.json({ video });
  }

  if (job.stage === "media") {
    const video = updateVideoJob(id, { stage: "rendering", progress: 70 });
    return NextResponse.json({ video });
  }

  if (job.stage === "rendering") {
    const product = getProduct(job.productId);
    const voicePath = job.voiceUrl ? path.join(process.cwd(), "public", job.voiceUrl.replace(/^\//, "")) : undefined;

    const result = await renderProductVideo({
      jobId: job.id,
      productName: job.productName,
      price: product?.price ?? 0,
      script: job.script,
      voicePath,
    });

    if (result.ok) {
      const video = updateVideoJob(id, { stage: "ready", progress: 100, outputUrl: result.outputUrl, error: undefined });
      return NextResponse.json({ video });
    }

    // ffmpeg missing on this server: complete the pipeline in demo mode rather
    // than blocking the whole automation flow on an optional server binary.
    if (result.error === "ffmpeg_not_installed") {
      const video = updateVideoJob(id, {
        stage: "ready",
        progress: 100,
        error: "Demo mode: ffmpeg is not installed on this server, so no .mp4 was rendered. Install ffmpeg to enable real video output.",
      });
      return NextResponse.json({ video });
    }

    const video = updateVideoJob(id, { stage: "failed", error: result.error });
    return NextResponse.json({ video });
  }

  return NextResponse.json({ video: job });
}
