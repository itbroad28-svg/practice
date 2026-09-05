"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Sparkline } from "@/components/charts/Sparkline";
import { cn, formatPKR } from "@/lib/utils";

function useCountUp(target: number, duration = 900) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf: number;
    const start = performance.now();
    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

export function StatCard({
  label,
  value,
  format,
  change,
  color,
  icon,
  trend,
}: {
  label: string;
  value: number;
  format?: "currency" | "number";
  change: number;
  color: string;
  icon: ReactNode;
  trend: number[];
}) {
  const animated = useCountUp(value);
  const display = format === "currency" ? formatPKR(animated) : Math.round(animated).toLocaleString();
  const positive = change >= 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="tilt-card card-surface flex flex-col gap-3 p-4 sm:p-5"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl text-white" style={{ background: color }}>
            {icon}
          </div>
          <span className="text-sm font-medium text-[var(--text-secondary)]">{label}</span>
        </div>
      </div>
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="text-2xl font-bold text-[var(--text-primary)] sm:text-[26px]">{display}</p>
          <p className={cn("mt-1 text-xs font-semibold", positive ? "text-emerald-500" : "text-red-500")}>
            {positive ? "↑" : "↓"} {Math.abs(change).toFixed(1)}%{" "}
            <span className="font-normal text-[var(--text-tertiary)]">vs last 7 days</span>
          </p>
        </div>
        <div className="w-24 shrink-0 opacity-90">
          <Sparkline data={trend} color={color} />
        </div>
      </div>
    </motion.div>
  );
}
