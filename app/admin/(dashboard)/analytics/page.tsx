import { AdminPageHeader } from "@/components/admin/AdminShell";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/Card";
import { LineChart } from "@/components/charts/LineChart";
import { DonutChart } from "@/components/charts/DonutChart";
import { BarChart } from "@/components/charts/BarChart";
import { getAnalyticsSummary } from "@/lib/analytics";
import { ORDER_STATUS_LABEL } from "@/lib/constants";
import { formatCompactPKR, formatPKR } from "@/lib/utils";

const STATUS_COLORS: Record<string, string> = {
  pending: "#64748b",
  confirmed: "#2f6feb",
  processing: "#f59e0b",
  shipped: "#0d9488",
  delivered: "#14b881",
  cancelled: "#ef4444",
};

export default async function AnalyticsPage() {
  const { kpis, salesSeries, profitSeries, ordersByStatus, topProducts } = getAnalyticsSummary();
  const donutSegments = Object.entries(ordersByStatus).map(([status, count]) => ({
    label: ORDER_STATUS_LABEL[status] ?? status,
    value: count,
    color: STATUS_COLORS[status] ?? "#94a3b8",
  }));

  return (
    <>
      <AdminPageHeader title="Analytics & Reports" subtitle="7-day performance overview" />
      <div className="space-y-6 p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Card><CardBody><p className="text-xs text-[var(--text-tertiary)]">Revenue (7d)</p><p className="text-2xl font-bold">{formatPKR(kpis.totalSales)}</p></CardBody></Card>
          <Card><CardBody><p className="text-xs text-[var(--text-tertiary)]">Orders (7d)</p><p className="text-2xl font-bold">{kpis.totalOrders}</p></CardBody></Card>
          <Card><CardBody><p className="text-xs text-[var(--text-tertiary)]">Profit (7d)</p><p className="text-2xl font-bold text-emerald-600">{formatPKR(kpis.totalProfit)}</p></CardBody></Card>
          <Card><CardBody><p className="text-xs text-[var(--text-tertiary)]">Avg. Order Value</p><p className="text-2xl font-bold">{formatPKR(kpis.totalOrders ? kpis.totalSales / kpis.totalOrders : 0)}</p></CardBody></Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Card>
            <CardHeader><CardTitle>Revenue Trend</CardTitle></CardHeader>
            <CardBody><LineChart data={salesSeries} height={300} /></CardBody>
          </Card>
          <Card>
            <CardHeader><CardTitle>Orders by Status</CardTitle></CardHeader>
            <CardBody className="flex flex-col items-center gap-4">
              <DonutChart segments={donutSegments} size={180} />
              <div className="grid w-full gap-1.5 text-xs">
                {donutSegments.map((s) => (
                  <div key={s.label} className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[var(--text-secondary)]"><span className="size-2 rounded-full" style={{ background: s.color }} />{s.label}</span>
                    <span className="font-semibold">{s.value}</span>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Profit Trend</CardTitle></CardHeader>
            <CardBody><BarChart data={profitSeries.map((v, i) => ({ label: salesSeries[i]?.label ?? "", value: v }))} color="#14b881" /></CardBody>
          </Card>
          <Card>
            <CardHeader><CardTitle>Top Products by Revenue</CardTitle></CardHeader>
            <CardBody className="space-y-3">
              {topProducts.map((p) => (
                <div key={p.id} className="flex items-center justify-between text-sm">
                  <span className="truncate">{p.name}</span>
                  <span className="font-semibold">{formatCompactPKR(p.revenue)}</span>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </>
  );
}
