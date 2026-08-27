import { CheckCircle2, Download, Eye, Plus, CalendarClock, Loader2 } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { GENERATION_STEPS } from '@/services/videoService'

export function GenerationModal({
  open,
  onClose,
  step,
  percent,
  done,
  onPreview,
  onDownload,
  onCreateAnother,
  onSchedule,
}: {
  open: boolean
  onClose: () => void
  step: number
  percent: number
  done: boolean
  onPreview: () => void
  onDownload: () => void
  onCreateAnother: () => void
  onSchedule: () => void
}) {
  const overall = done ? 100 : Math.round(((step + percent / 100) / GENERATION_STEPS.length) * 100)

  return (
    <Modal open={open} onClose={done ? onClose : () => {}} title={done ? 'Video Ready' : 'Generating Video'} size="sm">
      {!done ? (
        <div className="space-y-5">
          <div className="flex flex-col items-center py-2">
            <Loader2 className="mb-3 h-9 w-9 animate-spin text-brand-400" />
            <p className="text-sm font-medium text-base-100">{GENERATION_STEPS[step]}…</p>
            <p className="text-xs text-base-400">{overall}% complete</p>
          </div>
          <ProgressBar percent={overall} />
          <ul className="space-y-1.5">
            {GENERATION_STEPS.map((s, i) => (
              <li key={s} className={`flex items-center gap-2 text-xs ${i < step ? 'text-base-300' : i === step ? 'text-brand-300' : 'text-base-600'}`}>
                {i < step ? <CheckCircle2 className="h-3.5 w-3.5" /> : <span className="h-3.5 w-3.5 rounded-full border border-current" />}
                {s}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-col items-center py-2">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="text-sm font-semibold text-base-50">Your video is ready!</p>
            <p className="text-xs text-base-400">9:16 · 8 seconds · MP4</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" onClick={onPreview}>
              <Eye className="h-4 w-4" /> Preview
            </Button>
            <Button variant="outline" size="sm" onClick={onDownload}>
              <Download className="h-4 w-4" /> Download
            </Button>
            <Button variant="secondary" size="sm" onClick={onCreateAnother}>
              <Plus className="h-4 w-4" /> Create Another
            </Button>
            <Button size="sm" onClick={onSchedule}>
              <CalendarClock className="h-4 w-4" /> Schedule
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}
