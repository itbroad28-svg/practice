"use client";

import { motion } from "framer-motion";
import { useId } from "react";
import { formatCompactPKR } from "@/lib/utils";

export function LineChart({
  data,
  color = "#7c3aed",
  height = 260,
}: {
  data: Array<{ label: string; value: number }>;
  color?: string;
  height?: number;
}) {
  const gradientId = useId();
  const width = 640;
  const padding = { top: 16, right: 12, bottom: 28, left: 44 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;

  const max = Math.max(...data.map((d) => d.value), 1);
  const niceMax = Math.ceil(max / 4 / 100) * 100 * 4 || max;
  const step = data.length > 1 ? innerW / (data.length - 1) : 0;

  const points = data.map((d, i) => ({
    x: padding.left + i * step,
    y: padding.top + innerH - (d.value / niceMax) * innerH,
    ...d,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${points[points.length - 1]?.x ?? 0},${padding.top + innerH} L${padding.left},${padding.top + innerH} Z`;
  const gridLines = [0, 0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" className="overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      {gridLines.map((g) => {
        const y = padding.top + innerH * g;
        return (
          <g key={g}>
            <line x1={padding.left} x2={width - padding.right} y1={y} y2={y} stroke="var(--border-subtle)" strokeDasharray="4 4" />
            <text x={padding.left - 10} y={y + 4} textAnchor="end" className="fill-[var(--text-tertiary)] text-[10px]">
              {formatCompactPKR(niceMax * (1 - g))}
            </text>
          </g>
        );
      })}

      <motion.path d={areaPath} fill={`url(#${gradientId})`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} />
      <motion.path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />

      {points.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={3.5}
          fill={color}
          stroke="var(--bg-surface)"
          strokeWidth={2}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + i * 0.03 }}
        />
      ))}

      {points.map((p, i) => (
        <text key={i} x={p.x} y={height - 6} textAnchor="middle" className="fill-[var(--text-tertiary)] text-[10px]">
          {p.label}
        </text>
      ))}
    </svg>
  );
}
