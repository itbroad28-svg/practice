import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, Library, Sparkles } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Slider } from '@/components/ui/Slider'
import { ImageSlots } from '@/components/create/ImageSlots'
import { MotionPanel } from '@/components/create/MotionPanel'
import { VideoPreview } from '@/components/create/VideoPreview'
import { SoundPanel } from '@/components/create/SoundPanel'
import { GenerationModal } from '@/components/create/GenerationModal'
import { ImagePickerModal, SoundPickerModal } from '@/components/create/PickerModal'
import type { ImageAsset, MotionEffect, MotionIntensity, MotionMode, SoundTrack, TransitionType, VideoImageSlot } from '@/types'
import { imageService } from '@/services/imageService'
import { soundService } from '@/services/soundService'
import { videoService } from '@/services/videoService'
import { useToast } from '@/context/ToastContext'

const TRANSITIONS: TransitionType[] = ['None', 'Fade', 'Crossfade', 'Slide Left', 'Slide Right', 'Smooth']

const emptySlots = (): VideoImageSlot[] => Array.from({ length: 5 }, () => ({ image: null, effect: 'None' }))

export function CreateVideoPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [slots, setSlots] = useState<VideoImageSlot[]>(emptySlots())
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const [activeSlot, setActiveSlot] = useState<number | null>(null)
  const [library, setLibrary] = useState<ImageAsset[]>([])
  const [sounds, setSounds] = useState<SoundTrack[]>([])

  const [motionEnabled, setMotionEnabled] = useState(true)
  const [motionMode, setMotionMode] = useState<MotionMode>('Manual')
  const [intensity, setIntensity] = useState<MotionIntensity>('Medium')

  const [transition, setTransition] = useState<TransitionType>('Crossfade')
  const [transitionDuration, setTransitionDuration] = useState(0.6)

  const [sound, setSound] = useState<SoundTrack | null>(null)
  const [soundVolume, setSoundVolume] = useState(70)

  const [imagePickerOpen, setImagePickerOpen] = useState(false)
  const [soundPickerOpen, setSoundPickerOpen] = useState(false)

  const [genOpen, setGenOpen] = useState(false)
  const [genStep, setGenStep] = useState(0)
  const [genPercent, setGenPercent] = useState(0)
  const [genDone, setGenDone] = useState(false)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    imageService.list().then(setLibrary)
    soundService.list().then(setSounds)
  }, [])

  const filledCount = slots.filter((s) => s.image).length

  function handleReplace(i: number) {
    setActiveSlot(i)
    setImagePickerOpen(true)
  }

  function handleSelectImage(img: ImageAsset) {
    if (activeSlot === null) return
    setSlots((s) => s.map((slot, idx) => (idx === activeSlot ? { ...slot, image: img } : slot)))
  }

  function handleRemove(i: number) {
    setSlots((s) => s.map((slot, idx) => (idx === i ? { ...slot, image: null } : slot)))
  }

  function handleReorder(from: number, to: number) {
    setSlots((s) => {
      const next = [...s]
      const [moved] = next.splice(from, 1)
      next.splice(to, 0, moved)
      return next
    })
  }

  function handleSlotEffectChange(i: number, effect: MotionEffect) {
    setSlots((s) => s.map((slot, idx) => (idx === i ? { ...slot, effect } : slot)))
  }

  async function handleGenerate() {
    if (filledCount < 5) {
      showToast('Please select all 5 images before generating.', 'error')
      return
    }
    setGenOpen(true)
    setGenDone(false)
    setGenerating(true)
    showToast('Video generation started.', 'info')
    await videoService.generate(
      {
        slots,
        motionEnabled,
        motionMode,
        intensity,
        transition,
        transitionDuration,
        soundId: sound?.id ?? null,
        soundVolume,
      },
      (step, percent) => {
        setGenStep(step)
        setGenPercent(percent)
      },
    )
    setGenDone(true)
    setGenerating(false)
    showToast('Video generation completed.', 'success')
  }

  function resetAll() {
    setSlots(emptySlots())
    setSound(null)
    setGenOpen(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Create Video" description="Turn 5 images into a scroll-stopping short" />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_0.8fr_0.9fr]">
        {/* LEFT: Configuration */}
        <div className="space-y-5">
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-base-50">Select 5 Images</h3>
              <span className={`text-xs font-medium ${filledCount === 5 ? 'text-success' : 'text-base-400'}`}>{filledCount} / 5 selected</span>
            </div>
            <ImageSlots
              slots={slots}
              onRemove={handleRemove}
              onReplace={handleReplace}
              onReorder={handleReorder}
              dragIndex={dragIndex}
              setDragIndex={setDragIndex}
            />
            <div className="mt-3 flex gap-2">
              <Button
                size="sm"
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setActiveSlot(slots.findIndex((s) => !s.image) === -1 ? 0 : slots.findIndex((s) => !s.image))
                  setImagePickerOpen(true)
                }}
              >
                <Library className="h-3.5 w-3.5" /> Select From Library
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="flex-1"
                onClick={async () => {
                  const uploaded = await imageService.upload(1)
                  showToast('Image uploaded.')
                  const idx = slots.findIndex((s) => !s.image)
                  if (idx !== -1) handleSelectImage(uploaded[0])
                  setLibrary((l) => [...uploaded, ...l])
                  if (idx !== -1) setActiveSlot(idx)
                }}
              >
                <Upload className="h-3.5 w-3.5" /> Upload Images
              </Button>
            </div>
          </div>

          <MotionPanel
            enabled={motionEnabled}
            onEnabledChange={setMotionEnabled}
            mode={motionMode}
            onModeChange={setMotionMode}
            intensity={intensity}
            onIntensityChange={setIntensity}
            slots={slots}
            onSlotEffectChange={handleSlotEffectChange}
          />

          <div className="card p-5">
            <h3 className="mb-3 text-sm font-semibold text-base-50">Transitions</h3>
            <label className="mb-1.5 block text-xs font-medium text-base-300">Transition</label>
            <div className="mb-4 grid grid-cols-3 gap-2">
              {TRANSITIONS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTransition(t)}
                  className={`rounded-lg border px-2 py-2 text-xs font-medium transition ${
                    transition === t ? 'border-brand-500 bg-brand-500/15 text-brand-300' : 'border-base-700 text-base-300 hover:border-base-600'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <Slider value={transitionDuration} onChange={setTransitionDuration} min={0.1} max={1.5} step={0.1} label="Transition Duration" valueLabel={`${transitionDuration.toFixed(1)}s`} />
          </div>
        </div>

        {/* CENTER: Preview */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="card p-5">
            <h3 className="mb-4 text-center text-sm font-semibold text-base-50">Video Preview</h3>
            <VideoPreview slots={slots} duration={8} motionEnabled={motionEnabled} />
          </div>
        </div>

        {/* RIGHT: Settings */}
        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="mb-3 text-sm font-semibold text-base-50">Video Settings</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                { label: 'Aspect Ratio', value: '9:16' },
                { label: 'Resolution', value: '1080 × 1920' },
                { label: 'Duration', value: '8 seconds' },
                { label: 'Format', value: 'MP4' },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-base-700 bg-base-800/60 p-3">
                  <p className="text-xs text-base-400">{item.label}</p>
                  <p className="mt-0.5 font-semibold text-base-100">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <SoundPanel
            sound={sound}
            volume={soundVolume}
            onVolumeChange={setSoundVolume}
            onChoose={() => setSoundPickerOpen(true)}
            onUpload={async () => {
              const track = await soundService.upload(`My Upload ${sounds.length + 1}`)
              setSounds((s) => [track, ...s])
              setSound(track)
              showToast('Sound uploaded.')
            }}
            onRemove={() => setSound(null)}
          />

          <div className="card p-5">
            <h3 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-base-50">
              <Sparkles className="h-4 w-4 text-brand-400" /> Ready to Generate
            </h3>
            <ul className="mb-4 space-y-1.5 text-xs text-base-300">
              <li>• {filledCount} / 5 Images selected</li>
              <li>• 8 Seconds · 9:16</li>
              <li>• Motion: {motionEnabled ? 'ON' : 'OFF'}</li>
              <li>• Sound: {sound ? sound.name : 'None'}</li>
            </ul>
            <Button className="w-full" size="lg" onClick={handleGenerate} loading={generating}>
              Generate Video
            </Button>
          </div>
        </div>
      </div>

      <ImagePickerModal open={imagePickerOpen} onClose={() => setImagePickerOpen(false)} images={library} onSelect={handleSelectImage} />
      <SoundPickerModal open={soundPickerOpen} onClose={() => setSoundPickerOpen(false)} sounds={sounds} onSelect={setSound} />

      <GenerationModal
        open={genOpen}
        onClose={() => setGenOpen(false)}
        step={genStep}
        percent={genPercent}
        done={genDone}
        onPreview={() => showToast('Opening preview (mock).', 'info')}
        onDownload={() => showToast('Download started (mock).', 'info')}
        onCreateAnother={resetAll}
        onSchedule={() => {
          setGenOpen(false)
          navigate('/scheduler')
        }}
      />
    </div>
  )
}
