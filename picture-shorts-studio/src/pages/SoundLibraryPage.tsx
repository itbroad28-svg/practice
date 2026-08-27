import { useEffect, useMemo, useState } from 'react'
import { Upload, Music2, Play, Pause, Star, Trash2 } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Tabs } from '@/components/ui/Tabs'
import { Badge } from '@/components/ui/Badge'
import { LoadingState, EmptyState } from '@/components/ui/States'
import { soundService } from '@/services/soundService'
import type { SoundTrack } from '@/types'
import { useToast } from '@/context/ToastContext'

export function SoundLibraryPage() {
  const [sounds, setSounds] = useState<SoundTrack[] | null>(null)
  const [filter, setFilter] = useState('all')
  const [playingId, setPlayingId] = useState<string | null>(null)
  const { showToast } = useToast()

  useEffect(() => {
    soundService.list().then(setSounds)
  }, [])

  const filtered = useMemo(() => {
    if (!sounds) return []
    return sounds.filter((s) => {
      if (filter === 'uploaded' && s.source !== 'Uploaded') return false
      if (filter === 'licensed' && s.source !== 'Licensed') return false
      if (filter === 'favorites' && !s.favorite) return false
      return true
    })
  }, [sounds, filter])

  return (
    <div className="space-y-5">
      <PageHeader
        title="Sound Library"
        description="Background tracks available for your videos"
        actions={
          <Button
            onClick={async () => {
              const track = await soundService.upload(`My Upload ${(sounds?.length ?? 0) + 1}`)
              setSounds((s) => (s ? [track, ...s] : s))
              showToast('Sound uploaded.')
            }}
          >
            <Upload className="h-4 w-4" /> Upload Sound
          </Button>
        }
      />

      <Tabs
        active={filter}
        onChange={setFilter}
        tabs={[
          { key: 'all', label: 'All', count: sounds?.length ?? 0 },
          { key: 'uploaded', label: 'Uploaded', count: sounds?.filter((s) => s.source === 'Uploaded').length ?? 0 },
          { key: 'licensed', label: 'Licensed', count: sounds?.filter((s) => s.source === 'Licensed').length ?? 0 },
          { key: 'favorites', label: 'Favorites', count: sounds?.filter((s) => s.favorite).length ?? 0 },
        ]}
      />

      {sounds === null && <LoadingState rows={6} />}

      {sounds !== null && filtered.length === 0 && (
        <EmptyState title="No sounds available." description="Upload a track or check back once licensed sounds sync." />
      )}

      {sounds !== null && filtered.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((s) => (
            <div key={s.id} className="card p-4">
              <div className="flex items-start gap-3">
                <button
                  onClick={() => setPlayingId((p) => (p === s.id ? null : s.id))}
                  aria-label={playingId === s.id ? `Pause ${s.name}` : `Preview ${s.name}`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300 transition hover:bg-brand-500 hover:text-white"
                >
                  {playingId === s.id ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-semibold text-base-50">{s.name}</p>
                    {s.favorite && <Star className="h-3.5 w-3.5 shrink-0 fill-current text-accent-amber" />}
                  </div>
                  <p className="text-xs text-base-400">
                    {s.duration}s · {s.license}
                  </p>
                </div>
                <Badge tone={s.source === 'Uploaded' ? 'brand' : 'info'}>{s.source}</Badge>
              </div>

              <div className="my-3 flex h-9 items-end gap-[2px]">
                {s.waveform.map((h, i) => (
                  <div
                    key={i}
                    className={`w-1 flex-1 rounded-full ${playingId === s.id && i < s.waveform.length * 0.4 ? 'bg-brand-400' : 'bg-base-700'}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1" onClick={() => showToast(`"${s.name}" set as active sound.`)}>
                  <Music2 className="h-3.5 w-3.5" /> Use
                </Button>
                {s.source === 'Uploaded' && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={async () => {
                      await soundService.remove(s.id)
                      setSounds((all) => (all ? all.filter((x) => x.id !== s.id) : all))
                      showToast('Sound deleted.', 'error')
                    }}
                    aria-label={`Delete ${s.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
