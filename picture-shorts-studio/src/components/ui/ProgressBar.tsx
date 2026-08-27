export function ProgressBar({ percent, tone = 'brand' }: { percent: number; tone?: 'brand' | 'success' | 'danger' }) {
  const toneClass = { brand: 'bg-brand-500', success: 'bg-success', danger: 'bg-danger' }[tone]
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-base-700" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
      <div className={`h-full rounded-full transition-all duration-300 ${toneClass}`} style={{ width: `${Math.min(100, Math.max(0, percent))}%` }} />
    </div>
  )
}
