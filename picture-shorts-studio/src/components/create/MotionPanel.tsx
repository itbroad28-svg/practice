import { Info, ZoomIn, ZoomOut, ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Shuffle, Ban } from 'lucide-react'
import { Toggle } from '@/components/ui/Toggle'
import type { MotionEffect, MotionIntensity, MotionMode, VideoImageSlot } from '@/types'

const MODES: MotionMode[] = ['Manual', 'Random', 'First 2 Images Only', 'All Images']
const EFFECTS: MotionEffect[] = ['Zoom In', 'Zoom Out', 'Pan Left', 'Pan Right', 'Pan Up', 'Pan Down', 'None', 'Random']
const INTENSITIES: MotionIntensity[] = ['Low', 'Medium', 'High']

const EFFECT_ICON: Record<MotionEffect, typeof ZoomIn> = {
  'Zoom In': ZoomIn,
  'Zoom Out': ZoomOut,
  'Pan Left': ArrowLeft,
  'Pan Right': ArrowRight,
  'Pan Up': ArrowUp,
  'Pan Down': ArrowDown,
  None: Ban,
  Random: Shuffle,
}

export function MotionPanel({
  enabled,
  onEnabledChange,
  mode,
  onModeChange,
  intensity,
  onIntensityChange,
  slots,
  onSlotEffectChange,
}: {
  enabled: boolean
  onEnabledChange: (v: boolean) => void
  mode: MotionMode
  onModeChange: (m: MotionMode) => void
  intensity: MotionIntensity
  onIntensityChange: (i: MotionIntensity) => void
  slots: VideoImageSlot[]
  onSlotEffectChange: (index: number, effect: MotionEffect) => void
}) {
  return (
    <div className="card p-5">
      <div className="mb-1 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-base-50">Picture Motion</h3>
        <Toggle checked={enabled} onChange={onEnabledChange} label="Motion effects" />
      </div>
      <p className="mb-4 flex items-start gap-1.5 text-xs text-base-400">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" />
        Motion effects apply only to still pictures — sound and transitions are unaffected.
      </p>

      {enabled && (
        <div className="space-y-4 animate-fade-in">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-base-300">Motion Mode</label>
            <div className="grid grid-cols-2 gap-2">
              {MODES.map((m) => (
                <button
                  key={m}
                  onClick={() => onModeChange(m)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                    mode === m
                      ? 'border-brand-500 bg-brand-500/15 text-brand-300'
                      : 'border-base-700 text-base-300 hover:border-base-600'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-base-300">Motion Intensity</label>
            <div className="grid grid-cols-3 gap-2">
              {INTENSITIES.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => onIntensityChange(lvl)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                    intensity === lvl
                      ? 'border-brand-500 bg-brand-500/15 text-brand-300'
                      : 'border-base-700 text-base-300 hover:border-base-600'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {mode === 'Manual' && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-base-300">Per-Image Effect</label>
              <div className="space-y-2">
                {slots.map((slot, i) => (
                  <div key={i} className="flex items-center gap-2 rounded-lg border border-base-700 bg-base-800/60 p-2">
                    <span className="w-14 shrink-0 text-xs font-medium text-base-400">Image {i + 1}</span>
                    <select
                      value={slot.effect}
                      onChange={(e) => onSlotEffectChange(i, e.target.value as MotionEffect)}
                      aria-label={`Motion effect for image ${i + 1}`}
                      className="input h-8 flex-1 py-1 text-xs"
                    >
                      {EFFECTS.map((eff) => (
                        <option key={eff} value={eff}>
                          {eff}
                        </option>
                      ))}
                    </select>
                    {(() => {
                      const Icon = EFFECT_ICON[slot.effect]
                      return <Icon className="h-4 w-4 shrink-0 text-brand-400" />
                    })()}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
