import { useState } from 'react'
import { Eye, Clock, Users, Video, MousePointerClick, Timer, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Tabs } from '@/components/ui/Tabs'
import { LineChart } from '@/components/dashboard/LineChart'
import { analyticsRanges, analyticsSummary, channelOptions } from '@/data/mockAnalytics'

const RANGES = [
  { key: '7d', label: '7 Days' },
  { key: '28d', label: '28 Days' },
  { key: '90d', label: '90 Days' },
  { key: '1y', label: '1 Year' },
]

const SUMMARY = [
  { key: 'views', label: 'Views', icon: Eye },
  { key: 'watchTime', label: 'Watch Time', icon: Clock },
  { key: 'subscribers', label: 'Subscribers', icon: Users },
  { key: 'videos', label: 'Videos', icon: Video },
  { key: 'ctr', label: 'CTR', icon: MousePointerClick },
  { key: 'retention', label: 'Avg. Retention', icon: Timer },
] as const

export function AnalyticsPage() {
  const [range, setRange] = useState<'7d' | '28d' | '90d' | '1y'>('28d')
  const [channel, setChannel] = useState(channelOptions[0])

  const data = analyticsRanges[range]

  return (
    <div className="space-y-5">
      <PageHeader
        title="Analytics"
        description="Performance across all connected channels"
        actions={
          <select value={channel} onChange={(e) => setChannel(e.target.value)} className="input h-10 w-auto min-w-[180px]">
            {channelOptions.map((c) => <option key={c}>{c}</option>)}
          </select>
        }
      />

      <Tabs active={range} onChange={(r) => setRange(r as any)} tabs={RANGES} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {SUMMARY.map((s) => {
          const stat = analyticsSummary[s.key]
          const positive = stat.trend >= 0
          return (
            <div key={s.key} className="card p-4">
              <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                <s.icon className="h-4 w-4" />
              </div>
              <p className="text-lg font-bold text-base-50">{stat.value}</p>
              <div className="mt-1 flex items-center justify-between">
                <p className="text-xs text-base-400">{s.label}</p>
                <span className={`flex items-center text-xs font-medium ${positive ? 'text-green-400' : 'text-red-400'}`}>
                  {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {Math.abs(stat.trend)}%
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="card p-5 xl:col-span-2">
          <h2 className="mb-4 text-sm font-semibold text-base-50">Views over time</h2>
          <div className="h-56">
            <LineChart data={data.map((d) => d.views)} color="#7c4dff" />
          </div>
        </div>
        <div className="card p-5">
          <h2 className="mb-4 text-sm font-semibold text-base-50">Subscribers</h2>
          <div className="h-56">
            <LineChart data={data.map((d) => d.subscribers)} color="#2dd4bf" />
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="mb-4 text-sm font-semibold text-base-50">Watch Time (hrs)</h2>
        <div className="h-48">
          <LineChart data={data.map((d) => d.watchTime)} color="#fb7185" />
        </div>
      </div>
    </div>
  )
}
