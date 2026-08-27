import { useEffect, useRef, useState } from 'react'
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { Thumb } from '@/components/ui/Thumb'
import type { VideoImageSlot } from '@/types'
import { Slider } from '@/components/ui/Slider'

const EFFECT_ANIM: Record<string, string> = {
  'Zoom In': 'scale-110',
  'Zoom Out': 'scale-100',
  'Pan Left': '-translate-x-2',
  'Pan Right': 'translate-x-2',
  'Pan Up': '-translate-y-2',
  'Pan Down': 'translate-y-2',
}

export function VideoPreview({ slots, duration = 8, motionEnabled }: { slots: VideoImageSlot[]; duration?: number; motionEnabled: boolean }) {
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(70)
  const raf = useRef<number | null>(null)
  const startRef = useRef<number>(0)

  const segment = duration / 5

  useEffect(() => {
    if (!playing) return
    startRef.current = performance.now() - elapsed * 1000
    const tick = (t: number) => {
      const e = (t - startRef.current) / 1000
      if (e >= duration) {
        setElapsed(0)
        setCurrent(0)
        setPlaying(false)
        return
      }
      setElapsed(e)
      setCurrent(Math.min(4, Math.floor(e / segment)))
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing])

  const activeSlot = slots[current]
  const filled = slots.filter((s) => s.image).length

  return (
    <div className="flex flex-col items-center">
      <div className="relative aspect-[9/16] w-full max-w-[260px] overflow-hidden rounded-[28px] border-4 border-base-700 bg-base-900 shadow-popover">
        {filled === 0 ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-base-500">
            <Play className="h-8 w-8" />
            <p className="px-6 text-center text-xs">Select images to preview your short</p>
          </div>
        ) : (
          <Thumb gradient={activeSlot?.image?.color ?? 'from-base-700 to-base-800'} className="h-full w-full" rounded="rounded-none">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${activeSlot?.image?.color ?? ''} transition-transform duration-[3000ms] ease-linear ${
                motionEnabled && activeSlot ? EFFECT_ANIM[activeSlot.effect] ?? '' : ''
              }`}
            />
            <span className="absolute left-3 top-3 rounded-md bg-black/40 px-2 py-0.5 text-[11px] font-semibold text-white">
              {current + 1} / 5
            </span>
            {motionEnabled && activeSlot?.effect && activeSlot.effect !== 'None' && (
              <span className="absolute right-3 top-3 rounded-md bg-brand-600/80 px-2 py-0.5 text-[10px] font-semibold text-white">
                {activeSlot.effect}
              </span>
            )}
          </Thumb>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
          <div className="mb-2 h-1 w-full overflow-hidden rounded-full bg-white/20">
            <div className="h-full bg-white transition-[width]" style={{ width: `${(elapsed / duration) * 100}%` }} />
          </div>
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <button
                aria-label={playing ? 'Pause' : 'Play'}
                onClick={() => setPlaying((p) => !p)}
                className="rounded-full bg-white/15 p-1.5 hover:bg-white/25"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                aria-label="Restart"
                onClick={() => {
                  setElapsed(0)
                  setCurrent(0)
                  setPlaying(true)
                }}
                className="rounded-full bg-white/15 p-1.5 hover:bg-white/25"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
            <button aria-label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted((m) => !m)} className="rounded-full bg-white/15 p-1.5 hover:bg-white/25">
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 w-full max-w-[260px] space-y-3">
        <div className="flex w-full">
          {slots.map((s, i) => (
            <div key={i} className={`h-1.5 flex-1 mx-0.5 rounded-full ${i === current ? 'bg-brand-500' : s.image ? 'bg-base-600' : 'bg-base-800'}`} />
          ))}
        </div>
        <div className="flex items-center justify-between text-[11px] text-base-500">
          <span>0s</span>
          <span>{duration}s</span>
        </div>
        <Slider value={muted ? 0 : volume} onChange={setVolume} valueLabel={`${muted ? 0 : volume}%`} label="Volume" />
      </div>
    </div>
  )
}
