import { listCustomers, listOrders, listProducts } from "@/lib/db/repo";
import { percentChange } from "@/lib/utils";
import type { Order } from "@/lib/db/types";

function inWindow(orders: Order[], daysAgoStart: number, daysAgoEnd: number) {
  const now = Date.now();
  const start = now - daysAgoStart * 86400000;
  const end = now - daysAgoEnd * 86400000;
  return orders.filter((o) => {
    const t = new Date(o.createdAt).getTime();
    return t >= start && t < end;
  });
}

export function getAnalyticsSummary() {
  const orders = listOrders();
  const products = listProducts();
  const customers = listCustomers();

  const currentWindow = inWindow(orders, 7, 0);
  const previousWindow = inWindow(orders, 14, 7);

  const sum = (list: Order[]) => list.reduce((s, o) => s + o.total, 0);
  const profit = (list: Order[]) =>
    list.reduce((s, o) => {
      const orderProfit = o.items.reduce((itemSum, it) => {
        const product = products.find((p) => p.id === it.productId);
        const margin = product ? (product.price - product.costPrice) * it.qty : 0;
        return itemSum + margin;
      }, 0);
      return s + orderProfit;
    }, 0);

  const totalSales = sum(currentWindow);
  const prevSales = sum(previousWindow);
  const totalProfit = profit(currentWindow);
  const prevProfit = profit(previousWindow);

  const newCustomerIds = new Set(currentWindow.map((o) => o.customerId));
  const prevCustomerIds = new Set(previousWindow.map((o) => o.customerId));

  const dayBuckets = Array.from({ length: 9 }).map((_, i) => {
    const dayIndex = 8 - i;
    const dayStart = new Date();
    dayStart.setDate(dayStart.getDate() - dayIndex);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(dayStart);
    dayEnd.setDate(dayEnd.getDate() + 1);
    const dayOrders = orders.filter((o) => {
      const t = new Date(o.createdAt).getTime();
      return t >= dayStart.getTime() && t < dayEnd.getTime();
    });
    return { label: dayStart.toLocaleDateString("en-US", { month: "short", day: "numeric" }), dayOrders };
  });

  const salesSeries = dayBuckets.map((d) => ({ label: d.label, value: sum(d.dayOrders) }));
  const ordersSeries = dayBuckets.map((d) => d.dayOrders.length);
  const profitSeries = dayBuckets.map((d) => profit(d.dayOrders));
  const customersSeries = dayBuckets.map((d) => new Set(d.dayOrders.map((o) => o.customerId)).size);

  const statusCounts: Record<string, number> = {};
  for (const o of orders) statusCounts[o.status] = (statusCounts[o.status] ?? 0) + 1;

  const topProducts = [...products]
    .sort((a, b) => b.sold * b.price - a.sold * a.price)
    .slice(0, 5)
    .map((p) => ({ id: p.id, name: p.name, sold: p.sold, revenue: p.sold * p.price }));

  return {
    kpis: {
      totalSales,
      totalSalesChange: percentChange(totalSales, prevSales),
      totalOrders: currentWindow.length,
      totalOrdersChange: percentChange(currentWindow.length, previousWindow.length),
      totalCustomers: customers.length,
      totalCustomersChange: percentChange(newCustomerIds.size, prevCustomerIds.size),
      totalProducts: products.length,
      totalProfit,
      totalProfitChange: percentChange(totalProfit, prevProfit),
    },
    salesSeries,
    ordersSeries,
    profitSeries,
    customersSeries,
    ordersByStatus: statusCounts,
    topProducts,
  };
}

export type AnalyticsSummary = ReturnType<typeof getAnalyticsSummary>;
