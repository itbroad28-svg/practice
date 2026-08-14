const palette = [
  ["#122C4A", "#1F3F63"],
  ["#2E8F41", "#3DAA4E"],
  ["#0E2038", "#2E8F41"],
  ["#1F3F63", "#7ED88A"],
];

function hashSeed(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h << 5) - h + seed.charCodeAt(i);
  return Math.abs(h);
}

function initials(name: string) {
  return name
    .replace(/^Dr\.\s*/i, "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function StaffAvatar({ seed, className = "" }: { seed: string; className?: string }) {
  const [from, to] = palette[hashSeed(seed) % palette.length];

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      role="img"
      aria-label={`Portrait placeholder for ${seed}`}
    >
      <span className="font-display text-3xl font-bold text-white/90">{initials(seed)}</span>
      <span className="absolute bottom-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-white/90">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#2E8F41" strokeWidth="3">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </span>
    </div>
  );
}
