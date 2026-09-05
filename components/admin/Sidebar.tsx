"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles, Video, Share2, Plus, ShoppingCart } from "lucide-react";
import { ADMIN_NAV } from "@/lib/admin-nav";
import { cn } from "@/lib/utils";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

const QUICK_ACTIONS = [
  { label: "Hunt New Products", href: "/admin/ai-hunting", icon: Sparkles, variant: "primary" as const },
  { label: "Create Video", href: "/admin/video-automation", icon: Video, variant: "teal" as const },
  { label: "Publish to Social", href: "/admin/social-publishing", icon: Share2, variant: "teal" as const },
  { label: "Add Product", href: "/admin/products?new=1", icon: Plus, variant: "dark" as const },
];

const quickVariantClass: Record<string, string> = {
  primary: "bg-brand-600 hover:bg-brand-700 text-white",
  teal: "bg-teal-600 hover:bg-teal-700 text-white",
  dark: "bg-[var(--text-primary)] hover:opacity-90 text-[var(--bg-surface)]",
};

export function Sidebar({ userName, onNavigate }: { userName: string; onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <Link href="/admin" className="flex items-center gap-2.5 px-5 py-5">
        <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[var(--shadow-pop)]">
          <ShoppingCart className="size-5" />
        </div>
        <div className="leading-tight">
          <p className="text-base font-bold text-[var(--text-primary)]">{SITE_NAME}</p>
          <p className="text-[11px] font-medium text-[var(--text-tertiary)]">{SITE_TAGLINE}</p>
        </div>
      </Link>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
        {ADMIN_NAV.map((item) => {
          const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "text-white" : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              )}
            >
              {active && (
                <motion.span
                  layoutId="admin-nav-active"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 shadow-[var(--shadow-pop)]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <Icon className="relative size-4.5 shrink-0" />
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-[var(--border-subtle)] px-3 py-4">
        <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)]">Quick Actions</p>
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              href={action.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-transform active:scale-[0.98]",
                quickVariantClass[action.variant]
              )}
            >
              <Icon className="size-4" />
              {action.label}
            </Link>
          );
        })}
      </div>

      <Link
        href="/admin/settings"
        onClick={onNavigate}
        className="flex items-center gap-3 border-t border-[var(--border-subtle)] px-5 py-4 hover:bg-[var(--bg-muted)]"
      >
        <div className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-brand-600 text-sm font-bold text-white">
          {userName.charAt(0).toUpperCase()}
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-[var(--text-primary)]">{userName}</p>
          <p className="text-xs text-[var(--text-tertiary)]">Super Admin</p>
        </div>
      </Link>
    </div>
  );
}
