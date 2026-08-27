"use client";

import Link from "next/link";
import { Globe, Search, Sparkles, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useWebsites } from "@/hooks/useWebsites";
import { Skeleton } from "@/components/ui/skeleton";
import { WebsiteGrowthChart } from "@/components/websites/website-growth-chart";

const STAT_CARDS = [
  { label: "SEO Audits", value: "—", icon: Search, note: "Phase 4" },
  { label: "AI Projects", value: "—", icon: Sparkles, note: "Phase 5" },
  { label: "Avg. Ranking", value: "—", icon: TrendingUp, note: "Phase 3" },
];

export default function DashboardPage() {
  const { data, isLoading } = useWebsites({ page: 1, limit: 5 });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Overview of your websites. SEO, AI and analytics widgets arrive in later phases.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/websites">Manage websites</Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">My Websites</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-semibold">{data?.pagination.total ?? 0}</div>
            )}
            <p className="text-xs text-muted-foreground">Total connected sites</p>
          </CardContent>
        </Card>

        {STAT_CARDS.map((stat) => (
          <Card key={stat.label} className="opacity-70">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">Coming in {stat.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <WebsiteGrowthChart total={data?.pagination.total ?? 0} />

      <Card>
        <CardHeader>
          <CardTitle>Recent websites</CardTitle>
          <CardDescription>Your most recently added sites</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : data && data.items.length > 0 ? (
            <ul className="divide-y divide-border">
              {data.items.map((site) => (
                <li key={site.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium">{site.name}</p>
                    <p className="text-xs text-muted-foreground">{site.domain}</p>
                  </div>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                    {site.status}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-8 text-center">
              <p className="text-sm text-muted-foreground">No websites yet.</p>
              <Button asChild className="mt-3" size="sm">
                <Link href="/dashboard/websites">Add your first website</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
