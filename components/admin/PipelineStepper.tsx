import { FileText, Mic, ImageIcon, Clapperboard, Send, Check } from "lucide-react";
import type { VideoStage } from "@/lib/db/types";
import { cn } from "@/lib/utils";

const STAGES: Array<{ key: VideoStage; label: string; icon: typeof FileText }> = [
  { key: "script", label: "Script Generated", icon: FileText },
  { key: "voice", label: "Voice Generated", icon: Mic },
  { key: "media", label: "Media Assets", icon: ImageIcon },
  { key: "rendering", label: "Video Rendering", icon: Clapperboard },
  { key: "ready", label: "Ready to Publish", icon: Send },
];

function stageIndex(stage: VideoStage) {
  if (stage === "published") return STAGES.length;
  const idx = STAGES.findIndex((s) => s.key === stage);
  return idx === -1 ? 0 : idx;
}

export function PipelineStepper({ stage, compact = false }: { stage: VideoStage; compact?: boolean }) {
  const current = stageIndex(stage);
  const failed = stage === "failed";

  return (
    <div className="flex items-center">
      {STAGES.map((s, i) => {
        const Icon = s.icon;
        const done = i < current || stage === "published";
        const active = i === current && stage !== "published";
        return (
          <div key={s.key} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  "flex items-center justify-center rounded-full transition-colors",
                  compact ? "size-8" : "size-11",
                  done && !failed && "bg-brand-600 text-white",
                  active && !failed && "bg-brand-100 text-brand-700 ring-2 ring-brand-500 animate-pulse-ring",
                  !done && !active && "bg-[var(--bg-muted)] text-[var(--text-tertiary)]",
                  failed && i === current && "bg-red-100 text-red-600"
                )}
              >
                {done && !failed ? <Check className={compact ? "size-4" : "size-5"} /> : <Icon className={compact ? "size-4" : "size-5"} />}
              </div>
              {!compact && <span className="max-w-[80px] text-center text-[11px] font-medium text-[var(--text-secondary)]">{s.label}</span>}
            </div>
            {i < STAGES.length - 1 && (
              <div className={cn("mx-1 h-0.5 flex-1", i < current ? "bg-brand-600" : "bg-[var(--bg-muted)]")} />
            )}
          </div>
        );
      })}
    </div>
  );
}
