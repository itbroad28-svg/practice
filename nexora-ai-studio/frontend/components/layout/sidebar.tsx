"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Globe,
  Search,
  Sparkles,
  Video,
  BarChart3,
  FileText,
  Users,
  Settings,
  CreditCard,
  Bell,
  Sparkle,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  /** Phase 1 only implements the Dashboard + My Websites routes; everything else is a placeholder. */
  comingSoon?: boolean;
}

const MAIN_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Websites", href: "/dashboard/websites", icon: Globe },
  { label: "SEO Audits", href: "/dashboard/seo", icon: Search, comingSoon: true },
  { label: "AI Builder", href: "/dashboard/ai-builder", icon: Sparkle, comingSoon: true },
  { label: "Video Studio", href: "/dashboard/video", icon: Video, comingSoon: true },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3, comingSoon: true },
];

const MANAGEMENT_ITEMS: NavItem[] = [
  { label: "Reports", href: "/dashboard/reports", icon: FileText, comingSoon: true },
  { label: "Team", href: "/dashboard/team", icon: Users, comingSoon: true },
  { label: "Billing", href: "/dashboard/billing", icon: CreditCard, comingSoon: true },
];

const SYSTEM_ITEMS: NavItem[] = [
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell, comingSoon: true },
  { label: "Settings", href: "/dashboard/settings", icon: Settings, comingSoon: true },
];

function NavSection({ title, items, pathname }: { title: string; items: NavItem[]; pathname: string }) {
  return (
    <div className="space-y-1">
      <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
        {title}
      </p>
      {items.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.comingSoon ? "#" : item.href}
            aria-disabled={item.comingSoon}
            className={cn(
              "group flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              item.comingSoon && "cursor-default opacity-60 hover:bg-transparent hover:text-muted-foreground"
            )}
          >
            <span className="flex items-center gap-2.5">
              <Icon className="h-4 w-4" />
              {item.label}
            </span>
            {item.comingSoon && (
              <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-secondary-foreground">
                Soon
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card/40 md:flex">
      <div className="flex h-16 items-center gap-2 border-b border-border px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Sparkles className="h-4 w-4" />
        </div>
        <span className="text-base font-semibold tracking-tight">NEXORA</span>
      </div>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-6">
        <NavSection title="Main" items={MAIN_ITEMS} pathname={pathname} />
        <NavSection title="Management" items={MANAGEMENT_ITEMS} pathname={pathname} />
        <NavSection title="System" items={SYSTEM_ITEMS} pathname={pathname} />
      </nav>
    </aside>
  );
}
