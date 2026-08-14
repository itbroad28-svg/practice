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
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute h-12 w-12 opacity-25" fill="none">
        <rect x="3" y="8" width="42" height="32" rx="4" stroke="white" strokeWidth="2.5" />
        <circle cx="16" cy="20" r="4" stroke="white" strokeWidth="2.5" />
        <path d="M3 34 L17 22 L27 30 L34 22 L45 32" stroke="white" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
      </svg>
      <span className="absolute bottom-3 left-1/2 w-full -translate-x-1/2 px-4 text-center text-[11px] font-medium tracking-wide text-white/60">
        {label}
      </span>
    </div>
  );
}
