import { Music2, Upload, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Slider } from '@/components/ui/Slider'
import type { SoundTrack } from '@/types'

export function SoundPanel({
  sound,
  volume,
  onVolumeChange,
  onChoose,
  onUpload,
  onRemove,
}: {
  sound: SoundTrack | null
  volume: number
  onVolumeChange: (v: number) => void
  onChoose: () => void
  onUpload: () => void
  onRemove: () => void
}) {
  return (
    <div className="card p-5">
      <h3 className="mb-3 text-sm font-semibold text-base-50">Sound</h3>

      <div className="mb-3 flex items-center gap-3 rounded-xl border border-base-700 bg-base-800/60 p-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
          <Music2 className="h-4.5 w-4.5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-base-100">{sound ? sound.name : 'No sound'}</p>
          <p className="text-xs text-base-400">{sound ? `${sound.source} · ${sound.duration}s` : 'Add background audio to your short'}</p>
        </div>
        {sound && (
          <button onClick={onRemove} aria-label="Remove sound" className="rounded-md p-1.5 text-base-400 hover:bg-base-700 hover:text-red-400">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mb-3 flex gap-2">
        <Button size="sm" variant="outline" className="flex-1" onClick={onChoose}>
          Choose Sound
        </Button>
        <Button size="sm" variant="outline" className="flex-1" onClick={onUpload}>
          <Upload className="h-3.5 w-3.5" /> Upload
        </Button>
      </div>

      {sound && <Slider value={volume} onChange={onVolumeChange} valueLabel={`${volume}%`} label="Sound Volume" />}
    </div>
  )
}
