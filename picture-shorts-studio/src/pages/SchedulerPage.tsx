import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, Clock } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Tabs } from '@/components/ui/Tabs'
import { Modal } from '@/components/ui/Modal'
import { Badge } from '@/components/ui/Badge'
import { mockSchedules } from '@/data/mockSchedules'
import { mockChannels } from '@/data/mockChannels'
import { mockVideos } from '@/data/mockVideos'
import type { ScheduledItem } from '@/types'
import { useToast } from '@/context/ToastContext'

function toKey(d: Date) {
  return d.toISOString().slice(0, 10)
}

export function SchedulerPage() {
  const [view, setView] = useState<'day' | 'week' | 'month'>('month')
  const [cursor, setCursor] = useState(new Date())
  const [schedules, setSchedules] = useState<ScheduledItem[]>(mockSchedules)
  const [createOpen, setCreateOpen] = useState(false)
  const { showToast } = useToast()

  const [form, setForm] = useState({ video: mockVideos[0]?.name ?? '', channel: mockChannels[0]?.name ?? '', date: toKey(new Date()), time: '12:00', timezone: 'UTC', visibility: 'Public' as ScheduledItem['visibility'] })

  const byDate = useMemo(() => {
    const map = new Map<string, ScheduledItem[]>()
    for (const s of schedules) {
      const arr = map.get(s.date) ?? []
      arr.push(s)
      map.set(s.date, arr)
    }
    return map
  }, [schedules])

  const monthLabel = cursor.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })

  const monthDays = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1)
    const startOffset = first.getDay()
    const daysInMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate()
    const days: (Date | null)[] = Array.from({ length: startOffset }, () => null)
    for (let d = 1; d <= daysInMonth; d++) days.push(new Date(cursor.getFullYear(), cursor.getMonth(), d))
    return days
  }, [cursor])

  const weekDays = useMemo(() => {
    const start = new Date(cursor)
    start.setDate(cursor.getDate() - cursor.getDay())
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      return d
    })
  }, [cursor])

  function shift(amount: number) {
    const next = new Date(cursor)
    if (view === 'month') next.setMonth(cursor.getMonth() + amount)
    else if (view === 'week') next.setDate(cursor.getDate() + amount * 7)
    else next.setDate(cursor.getDate() + amount)
    setCursor(next)
  }

  function handleCreate() {
    const item: ScheduledItem = {
      id: `sch-${Date.now()}`,
      videoId: 'vid-new',
      videoName: form.video,
      channel: form.channel,
      date: form.date,
      time: form.time,
      timezone: form.timezone,
      visibility: form.visibility,
    }
    setSchedules((s) => [item, ...s])
    setCreateOpen(false)
    showToast('Video scheduled.')
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Scheduler"
        description="Plan and manage upcoming YouTube uploads"
        actions={
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" /> Schedule Video
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs active={view} onChange={(v) => setView(v as any)} tabs={[{ key: 'day', label: 'Day' }, { key: 'week', label: 'Week' }, { key: 'month', label: 'Month' }]} />
        <div className="flex items-center gap-2">
          <button onClick={() => shift(-1)} aria-label="Previous" className="rounded-lg border border-base-700 p-1.5 text-base-300 hover:bg-base-800">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[160px] text-center text-sm font-medium text-base-100">
            {view === 'day' ? cursor.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' }) : monthLabel}
          </span>
          <button onClick={() => shift(1)} aria-label="Next" className="rounded-lg border border-base-700 p-1.5 text-base-300 hover:bg-base-800">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {view === 'month' && (
        <div className="card overflow-hidden p-0">
          <div className="grid grid-cols-7 border-b border-base-700/60 text-center text-xs font-medium text-base-400">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="py-2">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {monthDays.map((d, i) => {
              const items = d ? byDate.get(toKey(d)) ?? [] : []
              const isToday = d && toKey(d) === toKey(new Date())
              return (
                <div key={i} className={`min-h-[92px] border-b border-r border-base-800 p-1.5 ${!d ? 'bg-base-900/40' : ''}`}>
                  {d && (
                    <>
                      <span className={`mb-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs ${isToday ? 'bg-brand-600 font-bold text-white' : 'text-base-400'}`}>
                        {d.getDate()}
                      </span>
                      <div className="space-y-1">
                        {items.slice(0, 2).map((it) => (
                          <div key={it.id} className="truncate rounded-md bg-brand-500/15 px-1.5 py-0.5 text-[10px] font-medium text-brand-300">
                            {it.time} {it.videoName}
                          </div>
                        ))}
                        {items.length > 2 && <div className="text-[10px] text-base-500">+{items.length - 2} more</div>}
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {view === 'week' && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-7">
          {weekDays.map((d) => {
            const items = byDate.get(toKey(d)) ?? []
            return (
              <div key={toKey(d)} className="card p-3">
                <p className="mb-2 text-xs font-semibold text-base-300">{d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' })}</p>
                <div className="space-y-1.5">
                  {items.length === 0 && <p className="text-[11px] text-base-600">No videos</p>}
                  {items.map((it) => (
                    <div key={it.id} className="rounded-md bg-brand-500/15 px-2 py-1 text-[11px] font-medium text-brand-300">
                      {it.time} · {it.videoName}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {view === 'day' && (
        <div className="card p-5">
          <div className="space-y-2">
            {(byDate.get(toKey(cursor)) ?? []).length === 0 && <p className="text-sm text-base-500">No videos scheduled for this day.</p>}
            {(byDate.get(toKey(cursor)) ?? []).map((it) => (
              <div key={it.id} className="flex items-center gap-3 rounded-xl border border-base-700 p-3">
                <Clock className="h-4 w-4 text-brand-400" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-base-100">{it.videoName}</p>
                  <p className="text-xs text-base-400">{it.channel} · {it.time} {it.timezone}</p>
                </div>
                <Badge tone="warning">{it.visibility}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Schedule Video"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Schedule</Button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-base-300">Video</label>
            <select className="input" value={form.video} onChange={(e) => setForm((f) => ({ ...f, video: e.target.value }))}>
              {mockVideos.slice(0, 20).map((v) => <option key={v.id}>{v.name}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-base-300">Channel</label>
            <select className="input" value={form.channel} onChange={(e) => setForm((f) => ({ ...f, channel: e.target.value }))}>
              {mockChannels.map((c) => <option key={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-base-300">Date</label>
              <input type="date" className="input" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-base-300">Time</label>
              <input type="time" className="input" value={form.time} onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-base-300">Timezone</label>
              <select className="input" value={form.timezone} onChange={(e) => setForm((f) => ({ ...f, timezone: e.target.value }))}>
                {['UTC', 'America/New_York', 'America/Los_Angeles', 'Europe/London', 'Asia/Karachi'].map((tz) => <option key={tz}>{tz}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-base-300">Visibility</label>
              <select className="input" value={form.visibility} onChange={(e) => setForm((f) => ({ ...f, visibility: e.target.value as ScheduledItem['visibility'] }))}>
                <option>Public</option>
                <option>Unlisted</option>
                <option>Private</option>
              </select>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}
