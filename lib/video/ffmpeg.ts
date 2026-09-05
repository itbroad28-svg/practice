import { execFile, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import type { VideoScript } from "@/lib/db/types";

const OUTPUT_DIR = path.join(process.cwd(), "public", "generated", "video");
const WIDTH = 1080;
const HEIGHT = 1920;

let ffmpegAvailableCache: boolean | null = null;

/** Detects whether the `ffmpeg` binary is installed on this server (Node runtime only). */
export function isFfmpegAvailable(): boolean {
  if (ffmpegAvailableCache !== null) return ffmpegAvailableCache;
  try {
    execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
    ffmpegAvailableCache = true;
  } catch {
    ffmpegAvailableCache = false;
  }
  return ffmpegAvailableCache;
}

/** Escapes text for safe use inside an ffmpeg `drawtext` filter argument. */
function escapeDrawtext(text: string): string {
  return text
    .replace(/\\/g, "\\\\\\\\")
    .replace(/:/g, "\\:")
    .replace(/'/g, "’")
    .replace(/%/g, "\\%")
    .replace(/\n/g, " ");
}

function wrapText(text: string, maxCharsPerLine = 28): string {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if ((line + " " + word).trim().length > maxCharsPerLine) {
      lines.push(line.trim());
      line = word;
    } else {
      line = `${line} ${word}`.trim();
    }
  }
  if (line) lines.push(line);
  return lines.join("\n");
}

interface Scene {
  seconds: number;
  bg: string;
  lines: Array<{ text: string; size: number; color: string; y: string }>;
}

function buildScenes(productName: string, price: number, script: VideoScript): Scene[] {
  return [
    {
      seconds: 3,
      bg: "0x6D28D9",
      lines: [
        { text: wrapText(script.hook, 22), size: 64, color: "white", y: "(h-text_h)/2" },
      ],
    },
    {
      seconds: 3.5,
      bg: "0x111827",
      lines: [
        { text: productName, size: 70, color: "white", y: "h*0.32" },
        { text: `PKR ${price.toLocaleString("en-US")}`, size: 84, color: "0x34D399", y: "h*0.5" },
        { text: wrapText(script.english, 30), size: 36, color: "0xD1D5DB", y: "h*0.68" },
      ],
    },
    {
      seconds: 2.5,
      bg: "0x4C1D95",
      lines: [{ text: wrapText(script.cta, 20), size: 58, color: "0xFDE68A", y: "(h-text_h)/2" }],
    },
  ];
}

function sceneFilter(scene: Scene, index: number, font: string | null): string {
  const drawtexts = scene.lines
    .map(
      (line) =>
        `drawtext=${font ? `fontfile='${font}':` : ""}text='${escapeDrawtext(line.text)}':fontsize=${line.size}:fontcolor=${line.color}:x=(w-text_w)/2:y=${line.y}:line_spacing=14`
    )
    .join(",");
  return `[${index}:v]scale=${WIDTH}:${HEIGHT},setsar=1,${drawtexts}[v${index}]`;
}

function findSystemFont(): string | null {
  const candidates = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
  ];
  return candidates.find((p) => fs.existsSync(p)) ?? null;
}

export interface RenderResult {
  ok: boolean;
  outputUrl?: string;
  error?: string;
}

/**
 * Renders a short vertical (TikTok/Reels-format) product ad video purely with
 * ffmpeg: solid-color `lavfi` scenes with `drawtext` overlays for the hook,
 * product name + price, and call-to-action, concatenated together, with the
 * generated voice-over mixed in when one is available. No product photography
 * or external assets are required, so it works immediately with a seeded demo
 * catalog.
 */
export async function renderProductVideo(opts: {
  jobId: string;
  productName: string;
  price: number;
  script: VideoScript;
  voicePath?: string;
}): Promise<RenderResult> {
  if (!isFfmpegAvailable()) {
    return { ok: false, error: "ffmpeg_not_installed" };
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const outputPath = path.join(OUTPUT_DIR, `${opts.jobId}.mp4`);
  const font = findSystemFont();
  const scenes = buildScenes(opts.productName, opts.price, opts.script);

  const inputArgs: string[] = [];
  scenes.forEach((scene) => {
    inputArgs.push("-f", "lavfi", "-t", String(scene.seconds), "-i", `color=c=${scene.bg}:s=${WIDTH}x${HEIGHT}:r=30`);
  });

  const perSceneFilters = scenes.map((scene, i) => sceneFilter(scene, i, font));
  const concatInputs = scenes.map((_, i) => `[v${i}]`).join("");
  const filterComplex = `${perSceneFilters.join(";")};${concatInputs}concat=n=${scenes.length}:v=1:a=0[vout]`;

  const args = [...inputArgs];
  let mapAudio: string[] = [];
  if (opts.voicePath && fs.existsSync(opts.voicePath)) {
    args.push("-i", opts.voicePath);
    mapAudio = ["-map", `${scenes.length}:a`, "-shortest"];
  }

  args.push("-filter_complex", filterComplex, "-map", "[vout]", ...mapAudio, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-y", outputPath);

  return new Promise((resolve) => {
    execFile("ffmpeg", args, { maxBuffer: 1024 * 1024 * 32 }, (error) => {
      if (error) {
        resolve({ ok: false, error: error.message });
        return;
      }
      resolve({ ok: true, outputUrl: `/generated/video/${opts.jobId}.mp4` });
    });
  });
}
