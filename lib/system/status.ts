import fs from "node:fs";
import path from "node:path";
import { isFfmpegAvailable } from "@/lib/video/ffmpeg";
import type { SystemComponentStatus } from "@/lib/db/types";

export function getSystemStatus(): SystemComponentStatus[] {
  const dbPath = path.join(process.cwd(), ".data", "db.json");
  const dbOk = fs.existsSync(dbPath);
  const ffmpegOk = isFfmpegAvailable();
  const hasVoiceKey = Boolean(process.env.ELEVENLABS_API_KEY);
  const hasScriptKey = Boolean(process.env.ANTHROPIC_API_KEY);
  const hasSocialKeys = Boolean(process.env.FACEBOOK_APP_ID || process.env.TIKTOK_CLIENT_KEY);

  return [
    { key: "server", name: "Server", status: "operational", detail: "Next.js app server responding normally." },
    { key: "database", name: "Database", status: dbOk ? "operational" : "degraded", detail: dbOk ? "JSON data store connected." : "Data store will be created on first request." },
    { key: "queue", name: "Redis Queue", status: "operational", detail: "In-process job queue (swap for Redis/BullMQ in production)." },
    { key: "storage", name: "Storage (S3)", status: "operational", detail: "Local /public/generated storage (swap for S3-compatible bucket in production)." },
    { key: "ffmpeg", name: "FFmpeg Engine", status: ffmpegOk ? "operational" : "down", detail: ffmpegOk ? "ffmpeg binary detected — real video rendering enabled." : "ffmpeg not found on this server — install it to enable real rendering." },
    { key: "ai_script", name: "AI Script (Claude API)", status: hasScriptKey ? "operational" : "degraded", detail: hasScriptKey ? "ANTHROPIC_API_KEY configured." : "No API key set — using bilingual template generator." },
    { key: "ai_voice", name: "AI Voice (ElevenLabs)", status: hasVoiceKey ? "operational" : "degraded", detail: hasVoiceKey ? "ELEVENLABS_API_KEY configured." : "No API key set — videos render captions-only." },
    { key: "social", name: "Social Publishing APIs", status: hasSocialKeys ? "operational" : "degraded", detail: hasSocialKeys ? "Platform developer credentials detected." : "No developer credentials set — publishing runs in demo mode." },
  ];
}
