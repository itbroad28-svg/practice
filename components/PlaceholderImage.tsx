type Props = {
  label: string;
  className?: string;
  tone?: "navy" | "green" | "mixed";
  ratio?: string;
};

const tones: Record<string, string> = {
  navy: "linear-gradient(135deg, #0E2038 0%, #1F3F63 100%)",
  green: "linear-gradient(135deg, #122C4A 0%, #2E8F41 100%)",
  mixed: "linear-gradient(135deg, #0E2038 0%, #1F3F63 55%, #2E8F41 100%)",
};

export default function PlaceholderImage({ label, className = "", tone = "mixed", ratio }: Props) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: tones[tone], aspectRatio: ratio }}
      role="img"
      aria-label={label}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="absolute h-16 w-16 opacity-25"
        fill="none"
      >
        <rect x="24" y="4" width="16" height="56" rx="4" fill="white" />
        <rect x="4" y="24" width="56" height="16" rx="4" fill="white" />
      </svg>
      <span className="relative px-4 text-center text-xs font-medium tracking-wide text-white/70">
        {label}
      </span>
    </div>
  );
}
