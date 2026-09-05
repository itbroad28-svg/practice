import { cn } from "@/lib/utils";

const GRADIENTS = [
  "from-violet-500 to-fuchsia-500",
  "from-blue-500 to-cyan-400",
  "from-emerald-500 to-teal-400",
  "from-amber-500 to-orange-500",
  "from-pink-500 to-rose-400",
  "from-indigo-500 to-purple-500",
  "from-slate-700 to-slate-500",
  "from-teal-500 to-emerald-400",
];

function hash(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function seedGradient(seed: string) {
  return GRADIENTS[hash(seed) % GRADIENTS.length];
}

export function ProductImage({
  seed,
  icon,
  className,
  rounded = true,
}: {
  seed: string;
  icon?: string;
  className?: string;
  rounded?: boolean;
}) {
  const gradient = seedGradient(seed);
  const letter = seed.trim().charAt(0).toUpperCase() || "A";
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br",
        gradient,
        rounded && "rounded-xl",
        className
      )}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />
      {icon ? (
        <span className="relative select-none text-[2.4em] leading-none drop-shadow-sm">{icon}</span>
      ) : (
        <span className="relative select-none text-3xl font-bold text-white/90">{letter}</span>
      )}
    </div>
  );
}
