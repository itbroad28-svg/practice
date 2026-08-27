import type { LucideIcon } from 'lucide-react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

export function StatCard({
  label,
  value,
  trend,
  trendLabel,
  icon: Icon,
  accent = 'brand',
}: {
  label: string
  value: string
  trend: number
  trendLabel: string
  icon: LucideIcon
  accent?: 'brand' | 'teal' | 'amber' | 'pink' | 'sky'
}) {
  const positive = trend >= 0
  const accentClasses: Record<string, string> = {
    brand: 'bg-brand-500/15 text-brand-300',
    teal: 'bg-accent-teal/15 text-accent-teal',
    amber: 'bg-accent-amber/15 text-accent-amber',
    pink: 'bg-accent-pink/15 text-accent-pink',
    sky: 'bg-accent-sky/15 text-accent-sky',
  }

  return (
    <div className="card group p-5 transition hover:border-base-600">
      <div className="flex items-start justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accentClasses[accent]}`}>
          <Icon className="h-5 w-5" />
        </div>
        <span
          className={`flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium ${
            positive ? 'bg-success/15 text-green-400' : 'bg-danger/15 text-red-400'
          }`}
        >
          {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {Math.abs(trend)}%
        </span>
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight text-base-50">{value}</p>
      <p className="mt-1 text-sm text-base-400">{label}</p>
      <p className="mt-2 text-xs text-base-500">{trendLabel}</p>
    </div>
  )
}
