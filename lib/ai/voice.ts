import fs from "node:fs";
import path from "node:path";

const VOICE_DIR = path.join(process.cwd(), "public", "generated", "voice");

export interface VoiceResult {
  url?: string;
  demo: boolean;
  provider: string;
}

/**
 * Generates a voice-over for the given script text. Uses ElevenLabs when
 * `ELEVENLABS_API_KEY` is configured; otherwise runs in demo mode (no audio
 * file — the video renderer falls back to captions-only) so the pipeline
 * still completes end to end without any paid API keys.
 */
export async function generateVoiceOver(jobId: string, text: string): Promise<VoiceResult> {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  const voiceId = process.env.ELEVENLABS_VOICE_ID || "21m00Tcm4TlvDq8ikWAM";
  if (!apiKey) return { demo: true, provider: "none" };

  try {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "xi-api-key": apiKey,
      },
      body: JSON.stringify({
        text,
        model_id: "eleven_multilingual_v2",
        voice_settings: { stability: 0.4, similarity_boost: 0.8 },
      }),
    });
    if (!res.ok) return { demo: true, provider: "elevenlabs" };

    fs.mkdirSync(VOICE_DIR, { recursive: true });
    const buffer = Buffer.from(await res.arrayBuffer());
    const filePath = path.join(VOICE_DIR, `${jobId}.mp3`);
    fs.writeFileSync(filePath, buffer);
    return { url: `/generated/voice/${jobId}.mp3`, demo: false, provider: "elevenlabs" };
  } catch {
    return { demo: true, provider: "elevenlabs" };
  }
}
