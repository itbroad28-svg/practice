import { Modal } from '@/components/ui/Modal'
import { Thumb } from '@/components/ui/Thumb'
import { Check, Music2, Play } from 'lucide-react'
import type { ImageAsset, SoundTrack } from '@/types'

export function ImagePickerModal({
  open,
  onClose,
  images,
  onSelect,
}: {
  open: boolean
  onClose: () => void
  images: ImageAsset[]
  onSelect: (img: ImageAsset) => void
}) {
  return (
    <Modal open={open} onClose={onClose} title="Select From Library" description="Choose an image for this slot" size="lg">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
        {images.slice(0, 40).map((img) => (
          <button
            key={img.id}
            onClick={() => {
              onSelect(img)
              onClose()
            }}
            className="group relative aspect-[9/16] overflow-hidden rounded-lg border border-base-700 transition hover:border-brand-500"
          >
            <Thumb gradient={img.color} className="h-full w-full" rounded="rounded-none">
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100">
                <Check className="h-5 w-5 text-white" />
              </div>
            </Thumb>
          </button>
        ))}
      </div>
    </Modal>
  )
}

export function SoundPickerModal({
  open,
  onClose,
  sounds,
  onSelect,
}: {
  open: boolean
  onClose: () => void
  sounds: SoundTrack[]
  onSelect: (s: SoundTrack) => void
}) {
  return (
    <Modal open={open} onClose={onClose} title="Choose Sound" description="Pick a track from your sound library" size="md">
      <div className="space-y-2">
        {sounds.map((s) => (
          <button
            key={s.id}
            onClick={() => {
              onSelect(s)
              onClose()
            }}
            className="flex w-full items-center gap-3 rounded-xl border border-base-700 p-3 text-left transition hover:border-brand-500 hover:bg-base-800"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
              <Music2 className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-base-100">{s.name}</p>
              <p className="text-xs text-base-400">
                {s.source} · {s.duration}s
              </p>
            </div>
            <span className="rounded-full bg-base-700 p-1.5 text-base-300">
              <Play className="h-3.5 w-3.5" />
            </span>
          </button>
        ))}
      </div>
    </Modal>
  )
}
