import type { ReactNode } from 'react'
import type { VideoStatus } from '@/types'

type Tone = 'brand' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'

const toneClasses: Record<Tone, string> = {
  brand: 'bg-brand-500/15 text-brand-300 ring-1 ring-inset ring-brand-500/30',
  success: 'bg-success/15 text-green-400 ring-1 ring-inset ring-success/30',
  warning: 'bg-warning/15 text-amber-400 ring-1 ring-inset ring-warning/30',
  danger: 'bg-danger/15 text-red-400 ring-1 ring-inset ring-danger/30',
  info: 'bg-info/15 text-sky-400 ring-1 ring-inset ring-info/30',
  neutral: 'bg-base-700/60 text-base-200 ring-1 ring-inset ring-base-600/60',
}

export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${toneClasses[tone]}`}>
      {children}
    </span>
  )
}

const statusTone: Record<VideoStatus, Tone> = {
  Draft: 'neutral',
  Rendering: 'info',
  Ready: 'brand',
  Scheduled: 'warning',
  Published: 'success',
  Failed: 'danger',
}

export function StatusBadge({ status }: { status: VideoStatus }) {
  return (
    <Badge tone={statusTone[status]}>
      <span className={`h-1.5 w-1.5 rounded-full ${status === 'Rendering' ? 'animate-pulse' : ''} bg-current`} />
      {status}
    </Badge>
  )
}
