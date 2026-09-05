"use client";

import { useState } from "react";
import { Bell, Search, Globe, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

const NOTIFICATIONS = [
  { title: "New order received", detail: "#AC-2026-1291 — PKR 18,900", time: "2m ago" },
  { title: "AI hunt finished", detail: "8 new winning products scored", time: "24m ago" },
  { title: "Video ready to publish", detail: "Smart Watch Series 8 ad", time: "1h ago" },
  { title: "Low stock alert", detail: "USB-C Hub 8-in-1 — 4 left", time: "3h ago" },
];

export function Topbar({ title, subtitle, onMenu }: { title: string; subtitle?: string; onMenu?: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-4 py-4 backdrop-blur sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button onClick={onMenu} className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] lg:hidden">
          <Menu className="size-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold text-[var(--text-primary)] sm:text-2xl">{title}</h1>
          {subtitle && <p className="truncate text-sm text-[var(--text-tertiary)]">{subtitle}</p>}
        </div>
      </div>

      <div className="hidden max-w-md flex-1 md:block">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
          <input
            placeholder="Search anything..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="hidden size-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:flex">
          <Globe className="size-4.5" />
        </button>
        <ThemeToggle />
        <div className="relative">
          <button
            onClick={() => setOpen((v) => !v)}
            className="relative flex size-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Bell className="size-4.5" />
            <span className="absolute -right-1 -top-1 flex size-4.5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {NOTIFICATIONS.length}
            </span>
          </button>
          <AnimatePresence>
            {open && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  className="card-surface absolute right-0 z-50 mt-2 w-80 overflow-hidden"
                >
                  <div className="border-b border-[var(--border-subtle)] px-4 py-3 text-sm font-semibold">Notifications</div>
                  <div className="max-h-80 overflow-y-auto">
                    {NOTIFICATIONS.map((n, i) => (
                      <div key={i} className={cn("px-4 py-3 hover:bg-[var(--bg-muted)]", i !== 0 && "border-t border-[var(--border-subtle)]")}>
                        <p className="text-sm font-medium text-[var(--text-primary)]">{n.title}</p>
                        <p className="text-xs text-[var(--text-secondary)]">{n.detail}</p>
                        <p className="mt-0.5 text-[11px] text-[var(--text-tertiary)]">{n.time}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
        <div className="hidden size-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-brand-600 text-sm font-bold text-white sm:flex">
          A
        </div>
      </div>
    </div>
  );
}
