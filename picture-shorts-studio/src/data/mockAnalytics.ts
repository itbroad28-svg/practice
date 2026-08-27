import type { AnalyticsPoint } from '@/types'

function series(days: number, base: number, variance: number): AnalyticsPoint[] {
  const out: AnalyticsPoint[] = []
  const now = new Date()
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    out.push({
      label: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      views: Math.round(base + Math.random() * variance),
      subscribers: Math.round(base / 40 + Math.random() * (variance / 40)),
      watchTime: Math.round((base + Math.random() * variance) * 3.1),
    })
  }
  return out
}

export const analyticsRanges: Record<'7d' | '28d' | '90d' | '1y', AnalyticsPoint[]> = {
  '7d': series(7, 4000, 3000),
  '28d': series(28, 3800, 3200),
  '90d': series(90, 3600, 3600),
  '1y': series(12, 90000, 60000),
}

export const analyticsSummary = {
  views: { value: '1.24M', trend: 12.4 },
  watchTime: { value: '82.6K hrs', trend: 8.1 },
  subscribers: { value: '146K', trend: 4.7 },
  videos: { value: '500', trend: 6.2 },
  ctr: { value: '9.8%', trend: -1.3 },
  retention: { value: '64%', trend: 2.9 },
}

export const channelOptions = ['All Channels', 'English Learning Shorts', 'Daily Motivation', 'Travel Bites', 'Urban Explorer']
