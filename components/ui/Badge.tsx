import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const colorMap: Record<string, string> = {
  purple: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
  blue: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
  green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  orange: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  teal: "bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300",
  red: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300",
  amber: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  gray: "bg-slate-100 text-slate-600 dark:bg-slate-500/15 dark:text-slate-300",
  pink: "bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-300",
};

export function Badge({ color = "gray", children, className }: { color?: string; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        colorMap[color] ?? colorMap.gray,
        className
      )}
    >
      {children}
    </span>
  );
}
