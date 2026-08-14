type Region =
  | "neck"
  | "shoulder"
  | "back"
  | "lowerBack"
  | "knee"
  | "wrist"
  | "elbow"
  | "hip"
  | "chest"
  | "full";

const regionCoords: Record<Region, { cx: number; cy: number; r: number }> = {
  neck: { cx: 100, cy: 78, r: 22 },
  shoulder: { cx: 140, cy: 108, r: 26 },
  back: { cx: 100, cy: 170, r: 40 },
  lowerBack: { cx: 100, cy: 220, r: 32 },
  knee: { cx: 88, cy: 320, r: 20 },
  wrist: { cx: 156, cy: 250, r: 16 },
  elbow: { cx: 148, cy: 170, r: 18 },
  hip: { cx: 100, cy: 240, r: 30 },
  chest: { cx: 100, cy: 130, r: 34 },
  full: { cx: 100, cy: 190, r: 140 },
};

export default function PainPointIllustration({
  region = "back",
  label,
  className = "",
}: {
  region?: Region;
  label: string;
  className?: string;
}) {
  const spot = regionCoords[region];
  const gradId = `glow-${region}`;

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0E2038] to-[#1F3F63] ${className}`}
      role="img"
      aria-label={label}
    >
      <svg viewBox="0 0 200 400" className="h-full w-auto max-w-full opacity-95" aria-hidden="true">
        <defs>
          <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff4d3d" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#ff4d3d" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ff4d3d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="bodyFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EAF2FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#EAF2FF" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* head */}
        <ellipse cx="100" cy="42" rx="24" ry="28" fill="url(#bodyFill)" />
        {/* neck */}
        <rect x="90" y="64" width="20" height="18" fill="url(#bodyFill)" />
        {/* torso */}
        <path
          d="M60 92 Q100 78 140 92 L152 210 Q100 232 48 210 Z"
          fill="url(#bodyFill)"
        />
        {/* left arm */}
        <path d="M60 96 Q40 140 44 200 Q46 230 52 256" stroke="url(#bodyFill)" strokeWidth="16" fill="none" strokeLinecap="round" />
        {/* right arm */}
        <path d="M140 96 Q160 140 156 200 Q154 230 156 256" stroke="url(#bodyFill)" strokeWidth="16" fill="none" strokeLinecap="round" />
        {/* hips */}
        <path d="M52 208 Q100 226 148 208 L140 250 Q100 262 60 250 Z" fill="url(#bodyFill)" />
        {/* left leg */}
        <path d="M76 248 Q70 300 74 356" stroke="url(#bodyFill)" strokeWidth="20" fill="none" strokeLinecap="round" />
        {/* right leg */}
        <path d="M124 248 Q130 300 126 356" stroke="url(#bodyFill)" strokeWidth="20" fill="none" strokeLinecap="round" />

        {/* pain glow */}
        <circle cx={spot.cx} cy={spot.cy} r={spot.r} fill={`url(#${gradId})`} />
      </svg>
      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 text-center text-[10px] font-medium tracking-wide text-white/60">
        {label}
      </span>
    </div>
  );
}
