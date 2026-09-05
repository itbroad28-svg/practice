import os from "node:os";
import { Cpu, HardDrive, Clock, Server } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/Card";
import { RefreshButton } from "@/components/admin/system/RefreshButton";
import { getSystemStatus } from "@/lib/system/status";
import { listOrders, listProducts, listVideos } from "@/lib/db/repo";

function formatUptime(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return `${h}h ${m}m`;
}

function formatBytes(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export const dynamic = "force-dynamic";

export default async function SystemMonitorPage() {
  const components = getSystemStatus();
  const mem = process.memoryUsage();
  const loadAvg = os.loadavg();
  const orders = listOrders();
  const products = listProducts();
  const videos = listVideos();

  return (
    <>
      <AdminPageHeader title="System Monitor" subtitle="Live server and pipeline health" />
      <div className="space-y-6 p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Card><CardBody className="flex items-center gap-3"><Clock className="size-5 text-brand-600" /><div><p className="text-xs text-[var(--text-tertiary)]">Process Uptime</p><p className="font-bold">{formatUptime(process.uptime())}</p></div></CardBody></Card>
          <Card><CardBody className="flex items-center gap-3"><Cpu className="size-5 text-blue-600" /><div><p className="text-xs text-[var(--text-tertiary)]">Load Avg (1m)</p><p className="font-bold">{loadAvg[0].toFixed(2)}</p></div></CardBody></Card>
          <Card><CardBody className="flex items-center gap-3"><HardDrive className="size-5 text-emerald-600" /><div><p className="text-xs text-[var(--text-tertiary)]">Heap Used</p><p className="font-bold">{formatBytes(mem.heapUsed)}</p></div></CardBody></Card>
          <Card><CardBody className="flex items-center gap-3"><Server className="size-5 text-amber-600" /><div><p className="text-xs text-[var(--text-tertiary)]">Node.js</p><p className="font-bold">{process.version}</p></div></CardBody></Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Service Status</CardTitle>
            <RefreshButton />
          </CardHeader>
          <CardBody className="space-y-2.5">
            {components.map((c) => (
              <div key={c.key} className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] px-4 py-3">
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">{c.detail}</p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    c.status === "operational"
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : c.status === "degraded"
                        ? "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                        : "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300"
                  }`}
                >
                  {c.status === "operational" ? "Operational" : c.status === "degraded" ? "Degraded" : "Down"}
                </span>
              </div>
            ))}
          </CardBody>
        </Card>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card><CardBody><p className="text-xs text-[var(--text-tertiary)]">Total Orders in Store</p><p className="text-2xl font-bold">{orders.length}</p></CardBody></Card>
          <Card><CardBody><p className="text-xs text-[var(--text-tertiary)]">Total Products</p><p className="text-2xl font-bold">{products.length}</p></CardBody></Card>
          <Card><CardBody><p className="text-xs text-[var(--text-tertiary)]">Video Jobs Processed</p><p className="text-2xl font-bold">{videos.length}</p></CardBody></Card>
        </div>
      </div>
    </>
  );
}
