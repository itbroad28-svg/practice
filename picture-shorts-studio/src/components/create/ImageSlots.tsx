import { ImagePlus, X, RefreshCw, GripVertical } from 'lucide-react'
import { Thumb } from '@/components/ui/Thumb'
import type { VideoImageSlot } from '@/types'

export function ImageSlots({
  slots,
  onRemove,
  onReplace,
  onReorder,
  dragIndex,
  setDragIndex,
}: {
  slots: VideoImageSlot[]
  onRemove: (i: number) => void
  onReplace: (i: number) => void
  onReorder: (from: number, to: number) => void
  dragIndex: number | null
  setDragIndex: (i: number | null) => void
}) {
  return (
    <div className="grid grid-cols-5 gap-3">
      {slots.map((slot, i) => (
        <div
          key={i}
          draggable={!!slot.image}
          onDragStart={() => setDragIndex(i)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => {
            if (dragIndex !== null && dragIndex !== i) onReorder(dragIndex, i)
            setDragIndex(null)
          }}
          onDragEnd={() => setDragIndex(null)}
          className={`group relative aspect-[9/16] rounded-xl border ${
            slot.image ? 'border-base-700' : 'border-dashed border-base-600'
          } ${dragIndex === i ? 'opacity-40' : ''}`}
        >
          {slot.image ? (
            <Thumb gradient={slot.image.color} className="h-full w-full" rounded="rounded-xl">
              <div className="absolute left-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-md bg-black/40 text-[11px] font-bold text-white">
                {i + 1}
              </div>
              <div className="absolute right-1.5 top-1.5 cursor-grab text-white/70 opacity-0 transition group-hover:opacity-100">
                <GripVertical className="h-4 w-4" />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 to-transparent p-1.5 opacity-0 transition group-hover:opacity-100">
                <button
                  onClick={() => onReplace(i)}
                  aria-label={`Replace image ${i + 1}`}
                  className="rounded-md bg-white/15 p-1.5 text-white hover:bg-white/25"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => onRemove(i)}
                  aria-label={`Remove image ${i + 1}`}
                  className="rounded-md bg-white/15 p-1.5 text-white hover:bg-danger/80"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </Thumb>
          ) : (
            <button
              onClick={() => onReplace(i)}
              className="flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-xl text-base-500 transition hover:border-brand-500 hover:text-brand-300"
            >
              <ImagePlus className="h-5 w-5" />
              <span className="text-[11px] font-medium">Slot {i + 1}</span>
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
