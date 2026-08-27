"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Phase 1 has no real crawl/analytics history yet (that lands in Phase 3-4),
// so this chart renders a placeholder growth curve derived from the
// website count so the dashboard shell demonstrates the Recharts
// integration real data will plug into later.
function buildPlaceholderSeries(total: number) {
  const points = 6;
  return Array.from({ length: points }, (_, i) => ({
    label: `W${i + 1}`,
    websites: Math.round((total / points) * (i + 1)),
  }));
}

export function WebsiteGrowthChart({ total }: { total: number }) {
  const data = buildPlaceholderSeries(total);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Website growth</CardTitle>
        <CardDescription>Placeholder trend — real historical data arrives with Phase 3 crawling</CardDescription>
      </CardHeader>
      <CardContent className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="websiteGrowth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(258 90% 66%)" stopOpacity={0.5} />
                <stop offset="95%" stopColor="hsl(258 90% 66%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="label"
              stroke="hsl(240 5% 65%)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis stroke="hsl(240 5% 65%)" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip
              contentStyle={{
                background: "hsl(240 8% 7%)",
                border: "1px solid hsl(240 6% 18%)",
                borderRadius: 8,
                fontSize: 12,
              }}
            />
            <Area
              type="monotone"
              dataKey="websites"
              stroke="hsl(258 90% 66%)"
              fill="url(#websiteGrowth)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
