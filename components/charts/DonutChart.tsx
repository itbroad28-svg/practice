"use client";

import { motion } from "framer-motion";

export function DonutChart({
  segments,
  centerLabel,
  centerValue,
  size = 200,
}: {
  segments: Array<{ label: string; value: number; color: string }>;
  centerLabel?: string;
  centerValue?: string;
  size?: number;
}) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const radius = size / 2 - 18;
  const circumference = 2 * Math.PI * radius;

  const withOffsets = segments.reduce<Array<{ seg: (typeof segments)[number]; offsetAcc: number }>>((acc, seg) => {
    const prevOffset = acc.length ? acc[acc.length - 1].offsetAcc + acc[acc.length - 1].seg.value : 0;
    acc.push({ seg, offsetAcc: prevOffset });
    return acc;
  }, []);

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--bg-muted)" strokeWidth={20} />
        {withOffsets.map(({ seg, offsetAcc }, i) => {
          const frac = seg.value / total;
          const dash = frac * circumference;
          const gap = circumference - dash;
          const rotation = (offsetAcc / total) * 360;
          return (
            <motion.circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={20}
              strokeDasharray={`${dash} ${gap}`}
              strokeLinecap="butt"
              style={{ transform: `rotate(${rotation}deg)`, transformOrigin: "50% 50%" }}
              initial={{ strokeDasharray: `0 ${circumference}` }}
              animate={{ strokeDasharray: `${dash} ${gap}` }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: "easeOut" }}
            />
          );
        })}
      </svg>
      {(centerLabel || centerValue) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-[var(--text-primary)]">{centerValue}</span>
          <span className="text-xs text-[var(--text-tertiary)]">{centerLabel}</span>
        </div>
      )}
    </div>
  );
}
