import {
  LayoutDashboard,
  Target,
  Package,
  LayoutGrid,
  ClipboardList,
  Users,
  Wallet,
  Truck,
  Clapperboard,
  Share2,
  Megaphone,
  BarChart3,
  Settings,
  Activity,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const ADMIN_NAV: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "AI Product Hunting", href: "/admin/ai-hunting", icon: Target },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: LayoutGrid },
  { label: "Orders", href: "/admin/orders", icon: ClipboardList },
  { label: "Customers", href: "/admin/customers", icon: Users },
  { label: "Payments", href: "/admin/payments", icon: Wallet },
  { label: "Supplier Logs", href: "/admin/suppliers", icon: Truck },
  { label: "Video Automation", href: "/admin/video-automation", icon: Clapperboard },
  { label: "Social Publishing", href: "/admin/social-publishing", icon: Share2 },
  { label: "Marketing", href: "/admin/marketing", icon: Megaphone },
  { label: "Analytics & Reports", href: "/admin/analytics", icon: BarChart3 },
  { label: "Settings", href: "/admin/settings", icon: Settings },
  { label: "System Monitor", href: "/admin/system-monitor", icon: Activity },
];
