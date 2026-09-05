"use client";

import { motion } from "framer-motion";

export function BarChart({
  data,
  color = "#7c3aed",
  height = 220,
}: {
  data: Array<{ label: string; value: number }>;
  color?: string;
  height?: number;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex items-stretch gap-2 sm:gap-3" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex w-full flex-1 items-end">
            <motion.div
              className="w-full rounded-t-lg"
              style={{ background: `linear-gradient(180deg, ${color}, ${color}99)` }}
              initial={{ height: 0 }}
              animate={{ height: `${(d.value / max) * 100}%` }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: "easeOut" }}
            />
          </div>
          <span className="text-[10px] text-[var(--text-tertiary)]">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
