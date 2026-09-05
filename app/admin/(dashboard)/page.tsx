import Link from "next/link";
import { ShoppingBag, ClipboardList, Users, Package, Wallet, Trophy, Sparkles } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatCard } from "@/components/admin/StatCard";
import { LineChart } from "@/components/charts/LineChart";
import { DonutChart } from "@/components/charts/DonutChart";
import { BarChart } from "@/components/charts/BarChart";
import { PipelineStepper } from "@/components/admin/PipelineStepper";
import { ProductImage } from "@/components/ui/ProductImage";
import { Badge } from "@/components/ui/Badge";
import { getAnalyticsSummary } from "@/lib/analytics";
import { listAiHuntResults, listOrders, listSocialAccounts, listVideos } from "@/lib/db/repo";
import { getSystemStatus } from "@/lib/system/status";
import { formatPKR, formatCompactPKR } from "@/lib/utils";
import { ORDER_STATUS_COLOR, ORDER_STATUS_LABEL } from "@/lib/constants";
import { TikTokIcon, FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";

const STATUS_COLORS: Record<string, string> = {
  pending: "#64748b",
  confirmed: "#2f6feb",
  processing: "#f59e0b",
  shipped: "#0d9488",
  delivered: "#14b881",
  cancelled: "#ef4444",
};

const PLATFORM_ICON = { tiktok: TikTokIcon, facebook: FacebookIcon, instagram: InstagramIcon };

export default async function AdminDashboardPage() {
  const { kpis, salesSeries, profitSeries, ordersByStatus, topProducts } = getAnalyticsSummary();
  const recentOrders = listOrders().slice(0, 5);
  const huntResults = listAiHuntResults().slice(0, 3);
  const accounts = listSocialAccounts();
  const videos = listVideos();
  const system = getSystemStatus();

  const today = new Date().toDateString();
  const createdToday = videos.filter((v) => new Date(v.createdAt).toDateString() === today).length;
  const rendering = videos.filter((v) => v.stage === "rendering").length;
  const ready = videos.filter((v) => v.stage === "ready").length;
  const published = videos.filter((v) => v.stage === "published").length;

  const donutSegments = Object.entries(ordersByStatus).map(([status, count]) => ({
    label: ORDER_STATUS_LABEL[status] ?? status,
    value: count,
    color: STATUS_COLORS[status] ?? "#94a3b8",
  }));
  const totalOrdersAllTime = Object.values(ordersByStatus).reduce((a, b) => a + b, 0);

  return (
    <>
      <AdminPageHeader title="Dashboard 👋" subtitle="Welcome back, Admin! Here's what's happening with your store today." />
      <div className="space-y-6 p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          <StatCard label="Total Sales" value={kpis.totalSales} format="currency" change={kpis.totalSalesChange} color="var(--accent-purple)" icon={<ShoppingBag className="size-4.5" />} trend={salesSeries.map((d) => d.value)} />
          <StatCard label="Total Orders" value={kpis.totalOrders} change={kpis.totalOrdersChange} color="var(--accent-blue)" icon={<ClipboardList className="size-4.5" />} trend={salesSeries.map((d) => d.value / 130)} />
          <StatCard label="Total Customers" value={kpis.totalCustomers} change={kpis.totalCustomersChange} color="var(--accent-green)" icon={<Users className="size-4.5" />} trend={salesSeries.map((d) => d.value / 900)} />
          <StatCard label="Products" value={kpis.totalProducts} change={5.7} color="var(--accent-orange)" icon={<Package className="size-4.5" />} trend={salesSeries.map(() => kpis.totalProducts)} />
          <StatCard label="Total Profit" value={kpis.totalProfit} format="currency" change={kpis.totalProfitChange} color="var(--accent-pink)" icon={<Wallet className="size-4.5" />} trend={profitSeries} />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr_1fr]">
          <Card>
            <CardHeader>
              <CardTitle>Sales Overview</CardTitle>
              <span className="text-xs font-medium text-[var(--text-tertiary)]">This Week</span>
            </CardHeader>
            <CardBody>
              <LineChart data={salesSeries} />
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Orders by Status</CardTitle>
            </CardHeader>
            <CardBody className="flex flex-col items-center gap-4">
              <DonutChart segments={donutSegments} centerValue={totalOrdersAllTime.toLocaleString()} centerLabel="Total Orders" />
              <div className="grid w-full grid-cols-1 gap-1.5 text-xs">
                {donutSegments.map((s) => (
                  <div key={s.label} className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                      <span className="size-2 rounded-full" style={{ background: s.color }} />
                      {s.label}
                    </span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {s.value} ({Math.round((s.value / totalOrdersAllTime) * 100)}%)
                    </span>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Product Hunting</CardTitle>
              <Link href="/admin/ai-hunting" className="text-xs font-semibold text-brand-600 hover:underline">View All</Link>
            </CardHeader>
            <CardBody className="space-y-4">
              <div className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-brand-600 to-fuchsia-600 p-3.5 text-white">
                <Trophy className="size-8 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-white/80">Winning Score</p>
                  <p className="text-2xl font-bold">{huntResults[0]?.score ?? 0}%</p>
                </div>
                <Sparkles className="size-5 shrink-0" />
              </div>
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[var(--text-tertiary)]">Top 3 Winning Products</p>
                {huntResults.map((r) => (
                  <div key={r.id} className="flex items-center gap-2.5">
                    <ProductImage seed={r.productName} className="size-10 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{r.productName}</p>
                      <p className="text-xs text-[var(--text-tertiary)]">{formatPKR(r.suggestedPrice)}</p>
                    </div>
                    <Badge color="green">Score: {r.score}%</Badge>
                  </div>
                ))}
              </div>
              <Link href="/admin/ai-hunting">
                <button className="w-full rounded-xl bg-brand-600 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">Hunt New Products</button>
              </Link>
            </CardBody>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <Link href="/admin/orders" className="text-xs font-semibold text-brand-600 hover:underline">View All</Link>
            </CardHeader>
            <CardBody className="space-y-3">
              {recentOrders.map((o) => (
                <Link key={o.id} href={`/admin/orders/${o.id}`} className="flex items-center justify-between rounded-lg px-1 py-1.5 hover:bg-[var(--bg-muted)]">
                  <div>
                    <p className="text-sm font-semibold">{o.orderNumber}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{o.customer.fullName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{formatPKR(o.total)}</p>
                    <Badge color={ORDER_STATUS_COLOR[o.status]}>{ORDER_STATUS_LABEL[o.status]}</Badge>
                  </div>
                </Link>
              ))}
            </CardBody>
          </Card>

          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Top Selling Products</CardTitle>
            </CardHeader>
            <CardBody className="space-y-3">
              {topProducts.map((p, i) => (
                <div key={p.id} className="flex items-center gap-3">
                  <span className="w-4 text-sm font-bold text-[var(--text-tertiary)]">{i + 1}</span>
                  <ProductImage seed={p.name} className="size-9 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{p.sold} sold</p>
                  </div>
                  <p className="text-sm font-semibold">{formatCompactPKR(p.revenue)}</p>
                </div>
              ))}
            </CardBody>
          </Card>

          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Social Publishing</CardTitle>
              <Link href="/admin/social-publishing" className="text-xs font-semibold text-brand-600 hover:underline">View All</Link>
            </CardHeader>
            <CardBody className="space-y-3">
              {accounts.map((a) => {
                const Icon = PLATFORM_ICON[a.platform];
                const count = a.platform === "facebook" ? a.stats.posts : a.stats.videos;
                return (
                  <div key={a.id} className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--text-primary)]">
                      <Icon className="size-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium capitalize">{a.platform}</p>
                    </div>
                    <div className="text-right text-xs text-[var(--text-tertiary)]">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{count}</p>
                      {a.platform === "facebook" ? "Posts" : a.platform === "instagram" ? "Reels" : "Videos"}
                    </div>
                    <div className="text-right text-xs text-[var(--text-tertiary)]">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{a.stats.scheduled}</p>
                      Scheduled
                    </div>
                  </div>
                );
              })}
              <Link href="/admin/video-automation">
                <button className="w-full rounded-xl bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700">Create New Video</button>
              </Link>
            </CardBody>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Video Automation Pipeline</CardTitle>
            </CardHeader>
            <CardBody>
              <PipelineStepper stage={rendering > 0 ? "rendering" : ready > 0 ? "ready" : "script"} />
              <div className="mt-5 grid grid-cols-4 gap-2 text-center">
                <div>
                  <p className="text-lg font-bold">{createdToday}</p>
                  <p className="text-[11px] text-[var(--text-tertiary)]">Created Today</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{rendering}</p>
                  <p className="text-[11px] text-[var(--text-tertiary)]">Rendering Now</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{ready}</p>
                  <p className="text-[11px] text-[var(--text-tertiary)]">Ready to Publish</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{published}</p>
                  <p className="text-[11px] text-[var(--text-tertiary)]">Published</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardBody className="space-y-2.5">
              {system.map((s) => (
                <div key={s.key} className="flex items-center justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">{s.name}</span>
                  <span
                    className={
                      s.status === "operational"
                        ? "flex items-center gap-1.5 font-medium text-emerald-600"
                        : s.status === "degraded"
                          ? "flex items-center gap-1.5 font-medium text-amber-600"
                          : "flex items-center gap-1.5 font-medium text-red-600"
                    }
                  >
                    <span className={`size-2 rounded-full ${s.status === "operational" ? "bg-emerald-500" : s.status === "degraded" ? "bg-amber-500" : "bg-red-500"}`} />
                    {s.status === "operational" ? "Operational" : s.status === "degraded" ? "Degraded" : "Down"}
                  </span>
                </div>
              ))}
            </CardBody>
          </Card>

          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Sales Analytics</CardTitle>
              <Link href="/admin/analytics" className="text-xs font-semibold text-brand-600 hover:underline">View Report</Link>
            </CardHeader>
            <CardBody>
              <BarChart data={salesSeries} color="#7c3aed" height={200} />
            </CardBody>
          </Card>
        </div>
      </div>
    </>
  );
}
